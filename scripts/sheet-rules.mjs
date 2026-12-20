import { COMPENDIUM_ID, configuredEffects, resourceCostLabel } from "./mechanics.mjs";

const pendingCosts = new Set();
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

function resolvedEffects(item, changes = {}) {
  const source = item.toObject();
  const rating = changes.system?.rating ?? changes["system.rating"];
  if (rating !== undefined) source.system.rating = rating;
  return configuredEffects(source, item.actor?.system);
}

export function registerRuleHooks() {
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
