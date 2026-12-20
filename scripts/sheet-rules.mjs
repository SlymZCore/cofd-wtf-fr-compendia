import { COMPENDIUM_ID, configuredEffects, resourceCostLabel } from "./mechanics.mjs";

const pendingCosts = new Set();
const notes = {
  extended: "Jet étendu", opposed: "Jet contesté", resisted: "Jet résisté", fixed: "Réserve prête",
  configured: "Réserve native", spell: "Sort géré par mta", native: "Jet géré par mta",
  contextual: "Jet à adapter", none: "Aucun jet"
};
const resourceKeys = new Set(["essence", "aether", "vitae", "mana", "willpower", "essence_dark", "glamour", "plasm"]);

export async function spendItemCost(item, optionId) {
  const actor = item.actor;
  const cost = item.getFlag(COMPENDIUM_ID, "mechanics")?.cost;
  const option = optionId ? cost?.options?.find(choice => choice.id === optionId) : null;
  const amounts = option?.resources ?? (!optionId && cost?.kind === "fixed" ? cost.resources : null);
  if (!actor?.isOwner || !item.isOwner || !amounts) throw new Error("Coût indisponible sur cet acteur.");
  if (pendingCosts.has(actor.uuid)) return false;
  pendingCosts.add(actor.uuid);
  try {
    const update = {};
    for (const [key, amount] of Object.entries(amounts)) {
      if (!resourceKeys.has(key) || !Number.isInteger(amount) || amount < 0) throw new Error("Coût invalide.");
      const current = actor.system[key]?.value;
      if (!Number.isInteger(current) || current < amount) throw new Error(`${actor.name} ne dispose pas de ${resourceCostLabel({kind: "fixed", resources: {[key]: amount}})}.`);
      update[`system.${key}.value`] = current - amount;
    }
    if (!Object.keys(update).length) return false;
    await actor.update(update);
    return true;
  } finally {
    pendingCosts.delete(actor.uuid);
  }
}

function description(parent, label, content) {
  if (!content) return;
  const line = document.createElement("p");
  const title = document.createElement("strong");
  title.textContent = label;
  line.append(title, document.createTextNode(` · ${content}`));
  parent.append(line);
}

function renderRules(app, html) {
  const item = app.item;
  const rules = item?.getFlag?.(COMPENDIUM_ID, "mechanics");
  if (!rules) return;
  const root = html.querySelector ? html : html[0];
  if (!root || root.querySelector(".cofd-mechanics-summary")) return;
  const { roll, cost, bonus } = rules;
  if (!roll.text && !cost.text && !bonus.note && bonus.kind === "unlisted") return;
  const summary = document.createElement("details");
  summary.className = "cofd-mechanics-summary";
  const heading = document.createElement("summary");
  heading.textContent = "Jet, coût et bonus";
  summary.append(heading);
  description(summary, notes[roll.kind] ?? "Jet", roll.text);
  description(summary, "Opposition ou résistance", roll.against);
  description(summary, "Succès requis", roll.threshold);
  description(summary, "Action", rules.action);
  description(summary, "Durée", rules.duration);
  description(summary, "Coût", resourceCostLabel(cost) || cost.text);
  description(summary, "Conditions du coût", cost.note);
  description(summary, "Bonus", bonus.note ?? ({
    permanent: "Effet permanent de la fiche.", activation: "Effet appliqué seulement lorsque l’objet est activé.",
    configured: "Effets natifs déjà configurés.", native: "Caractéristiques de l’équipement utilisées par mta."
  })[bonus.kind]);
  if (bonus.kind === "contextual") {
    for (const { value, scope } of bonus.examples ?? []) {
      description(summary, "Modificateur à situer", `${value > 0 ? "+" : ""}${value} · ${scope}`);
    }
  }
  const choices = cost.kind === "fixed" ? [cost] : cost.options ?? [];
  for (const choice of item.actor?.isOwner && item.isOwner ? choices : []) {
    const label = resourceCostLabel({kind: "fixed", resources: choice.resources});
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = [choice.label, `Débiter ${label}`].filter(Boolean).join(" · ");
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        const prompt = document.createElement("p");
        prompt.textContent = `${item.name} · ${item.actor.name} · ${button.textContent}`;
        const confirmed = await foundry.applications.api.DialogV2.confirm({
          window: { title: "Confirmer la dépense" }, content: prompt.outerHTML, rejectClose: false
        });
        if (confirmed && await spendItemCost(item, choice.id)) ui.notifications.info(`${label} débité.`);
      } catch (error) {
        ui.notifications.error(error.message);
      } finally {
        button.disabled = false;
      }
    });
    summary.append(button);
  }
  const header = root.querySelector(".sheet-header");
  if (header) header.after(summary);
  else root.prepend(summary);
}

function resolvedEffects(item, changes = {}) {
  const source = item.toObject();
  const rating = changes.system?.rating ?? changes["system.rating"];
  if (rating !== undefined) source.system.rating = rating;
  return configuredEffects(source, item.actor?.system);
}

export function registerRuleHooks() {
  Hooks.on("renderItemSheet", renderRules);
  Hooks.on("preCreateItem", item => {
    if (!item.actor) return;
    const effects = resolvedEffects(item);
    if (effects) item.updateSource({ "system.effects": effects });
  });
  Hooks.on("preUpdateItem", (item, changes) => {
    if (changes.system?.rating === undefined && changes["system.rating"] === undefined) return;
    const effects = item.actor ? resolvedEffects(item, changes) : null;
    if (effects) (changes.system ??= {}).effects = effects;
  });
  Hooks.on("updateActor", async (actor, changes, options, userId) => {
    if (game.user.id !== userId || !changes.system || !actor.isOwner) return;
    const updated = [];
    for (const item of actor.items) {
      const rule = item.getFlag(COMPENDIUM_ID, "mechanics")?.bonus;
      if (!rule?.effects?.some(([,source]) => typeof source === "string" && source.includes("."))) continue;
      const effects = resolvedEffects(item);
      if (effects && JSON.stringify(effects) !== JSON.stringify(item.system.effects)) updated.push({ _id: item.id, "system.effects": effects });
    }
    if (updated.length) await actor.updateEmbeddedDocuments("Item", updated);
  });
  const refreshHealth = (item, ...args) => {
    const rule = item.getFlag(COMPENDIUM_ID, "mechanics")?.bonus;
    if (game.user.id !== args.at(-1) || !item.actor?.isOwner || !rule?.effects?.some(([trait]) =>
      ["derivedTraits.health", "derivedTraits.size", "attributes_physical.stamina"].includes(trait))) return;
    item.actor.calculateAndSetMaxHealth?.();
  };
  Hooks.on("createItem", refreshHealth);
  Hooks.on("updateItem", refreshHealth);
  Hooks.on("deleteItem", refreshHealth);
}
