import { strict as assert } from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import { auditItem, COMPENDIUM_ID, configuredEffects, resourceCostLabel } from "./mechanics.mjs";

const data = new URL("../data/", import.meta.url);
const mta = JSON.parse(readFileSync(new URL("../../../systems/mta/template.json", import.meta.url), "utf8"));
const actorSchemas = [...Object.values(mta.Actor.templates), mta.Actor.ephemeral];
const entries = new Map();
const counts = { roll: {}, cost: {}, bonus: {} };
const rows = [];

for (const file of readdirSync(data).filter(name => name.endsWith(".json"))) {
  for (const raw of JSON.parse(readFileSync(new URL(file, data), "utf8"))) {
    const entry = auditItem(structuredClone(raw));
    const { key, mechanics, sourceBook, sourcePage } = entry.flags[COMPENDIUM_ID];
    assert(key && !entries.has(key), `Identifiant manquant ou double : ${file} / ${key}`);
    entries.set(key, entry);
    assert.equal(entry.system.description, raw.system.description, key);
    assert(mta.Item.types.includes(entry.type), key);
    const { roll, cost, bonus } = mechanics;
    for (const path of roll.paths ?? []) {
      const [group, field] = path.split(".");
      assert(actorSchemas.some(schema => schema[group] && Object.hasOwn(schema[group], field)), `${key} / ${path}`);
    }
    if (cost.kind === "fixed") {
      assert(resourceCostLabel(cost), key);
      for (const amount of Object.values(cost.resources)) assert(Number.isInteger(amount) && amount >= 0, key);
    }
    for (const option of cost.options ?? []) {
      assert(option.id && option.label && resourceCostLabel({ kind: "fixed", resources: option.resources }), key);
      assert(Object.values(option.resources).every(amount => Number.isInteger(amount) && amount > 0), key);
    }
    for (const effect of entry.system.effects ?? []) assert(Number.isFinite(effect.value) && effect.name, key);
    assert.deepEqual(auditItem(structuredClone(entry)), entry, key);
    for (const name of Object.keys(counts)) {
      const kind = mechanics[name].kind;
      counts[name][kind] = (counts[name][kind] ?? 0) + 1;
    }
    const data = entry.system;
    if (entry.type === "armor") assert([data.rating, data.ballistic, data.defenseMod, data.speedMod].every(Number.isFinite), key);
    if (["firearm", "melee"].includes(entry.type)) assert([data.damage, data.initiativeMod, data.penetration].every(Number.isFinite), key);
    rows.push([file, key, entry.name, entry.type, sourceBook ?? "", sourcePage ?? "", roll.kind, roll.paths?.join(" + ") ?? "",
      roll.threshold ?? "", cost.kind, resourceCostLabel(cost), bonus.kind]);
  }
}

function rule(key) {
  assert(entries.has(key), key);
  return entries.get(key).flags[COMPENDIUM_ID].mechanics;
}

assert.deepEqual(rule("cofd-numen-regenerate").cost.resources, { essence: 1 });
assert.equal(rule("wtf-numen-regenerate").roll.kind, "none");
assert.deepEqual(rule("cofd-manifest-materialize").cost.resources, { essence: 3 });
assert.equal(rule("cofd-numen-omen-trance").cost.kind, "variable");
assert.equal(rule("dtd-exploit-cerberes").cost.kind, "variable");
assert.equal(rule("cofd-merit-medium").cost.kind, "variable");
assert.equal(rule("vtr-discipline-majeste-confident").roll.paths.at(-1), "disciplines_unique.majesty");
assert.equal(rule("vtr-blood-sorcery-rigor-mortis").roll.threshold, 5);
assert.equal(rule("vtr-blood-sorcery-rigor-mortis").roll.against, "Calme");
assert.equal(rule("dtd-form-lecture-de-pensees").roll.against, "Résolution + Primum");
assert.equal(rule("wtf-facet-warriors-hide").roll.kind, "none");
assert.equal(configuredEffects(entries.get("vtr-discipline-resilience-resilience"), { disciplines_common: { resilience: { value: 3 } } })[0].value, 3);

if (process.argv.includes("--tsv")) {
  console.log(["Fichier", "Identifiant", "Nom", "Type", "Livre", "Page", "Jet", "Traits", "Succès requis", "Coût", "Débit fixe", "Bonus"].join("\t"));
  for (const row of rows) console.log(row.map(cell => String(cell).replace(/[\r\n\t]/g, " ")).join("\t"));
} else {
  console.log(JSON.stringify({ entrées: entries.size, ...counts }, null, 2));
}
