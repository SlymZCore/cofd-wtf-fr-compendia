export const COMPENDIUM_ID = "cofd-wtf-fr-compendia";
export const MECHANICS_VERSION = 2;

const groups = {
  attributes_physical: { strength: "Force", dexterity: "Dextérité", stamina: "Vigueur|Endurance" },
  attributes_mental: { intelligence: "Intelligence", wits: "Astuce", resolve: "Résolution" },
  attributes_social: { presence: "Présence", manipulation: "Manipulation", composure: "Calme|Sang-froid|Sang froid" },
  skills_physical: {
    athletics: "Athlétisme|Sports|Sport", brawl: "Bagarre|Combat à mains nues", drive: "Conduite",
    firearms: "Armes à feu|Firearm|Tir", larceny: "Larcin|Larcins", stealth: "Furtivité",
    survival: "Survie", weaponry: "Armes blanches"
  },
  skills_mental: {
    academics: "Érudition|Savoir", computer: "Informatique|Computers", crafts: "Artisanat", investigation: "Investigation|Enquête",
    medicine: "Médecine", occult: "Occultisme", politics: "Politique", science: "Sciences"
  },
  skills_social: {
    animalKen: "Animaux|Connaissance des animaux|Animal Ken", empathy: "Empathie", expression: "Expression",
    intimidation: "Intimidation", persuasion: "Persuasion", socialize: "Entregent|Socialisation|Sociabilité",
    streetwise: "Expérience de la rue|Connaissance de la rue", subterfuge: "Subterfuge"
  },
  werewolf_renown: { purity: "Pureté", glory: "Gloire", honor: "Honneur", wisdom: "Sagesse", cunning: "Ruse" },
  werewolf_traits: { primalUrge: "Instinct primal|Instinct primordial|Primal Urge" },
  vampire_traits: { bloodPotency: "Puissance de sang|Puissance du sang|Blood Potency" },
  mage_traits: { gnosis: "Gnose" },
  demon_traits: { primum: "Primum" },
  disciplines_common: {
    vigor: "Vigor", celerity: "Célérité", resilience: "Résilience", cruac: "Crúac",
    obfuscate: "Occultation", animalism: "Animalisme"
  },
  disciplines_unique: { auspex: "Auspex", dominate: "Domination", majesty: "Majesté", nightmare: "Cauchemar",
    protean: "Protéisme|Protéen", thebanSorcery: "Sorcellerie thébaine" },
  eph_physical: { power: "Pouvoir|Puissance" },
  eph_social: { finesse: "Finesse" },
  eph_mental: { resistance: "Résistance" },
  eph_general: { rank: "Rang" }
};

const resources = {
  essence: ["essence", "Essence"], aether: ["ether|aether", "Éther"], vitae: ["vitae", "Vitae"],
  mana: ["mana", "Mana"], willpower: ["volonte|willpower", "Volonté"],
  essence_dark: ["essence sombre|dark essence", "Essence sombre"],
  glamour: ["glamour", "Glamour"], plasm: ["plasme|plasm", "Plasme"]
};

const arcana = {
  death: ["mort", "subtle"], fate: ["destin", "subtle"], forces: ["forces", "gross"], life: ["vie", "gross"],
  matter: ["matiere", "gross"], mind: ["esprit", "subtle"], prime: ["prime", "subtle"],
  space: ["espace", "gross"], spirit: ["spiritisme", "subtle"], time: ["temps", "gross"]
};

const entityTypes = ["numen", "manifestation", "influence"];
const intrinsicTypes = ["numen", "manifestation", "influence", "facet", "embed", "exploit", "werewolf_rite", "discipline_power", "formAbility", "dreadPower", "spell"];
const bonuses = {
  "cofd-merit-fast-reflexes": { permanent: true, effects: [["derivedTraits.initiativeMod", "rating"]] },
  "cofd-merit-fleet-of-foot": { permanent: true, effects: [["derivedTraits.speed", "rating"]] },
  "cofd-merit-giant": { permanent: true, effects: [["derivedTraits.size", 1]], note: "La Taille ajoute déjà sa valeur à la Santé." },
  "cofd-merit-iron-stamina": { permanent: true, special: ["reducedWoundPenalty"], note: "Les pénalités de fatigue restent contextuelles." },
  "hl-merit-augmented-speed": { permanent: true, effects: [["derivedTraits.speed", "rating"], ["derivedTraits.initiativeMod", "rating"]], note: "Le bonus supplémentaire du Privé dépend du personnage." },
  "hl-merit-augmented-resilience": { permanent: true, effects: [["attributes_physical.stamina", "rating"]], note: "L’armure supplémentaire du Privé dépend du personnage." },
  "hl-merit-strength-augmentation": { permanent: true, effects: [["attributes_physical.strength", "rating"]],
    note: "L’augmentation supplémentaire liée à Privé se résout à l’usage." },
  "hl-merit-sub-dermal-armor": { permanent: true, effects: [["derivedTraits.armor", "half-rating"], ["derivedTraits.ballistic", "half-rating"]],
    note: "L’armure supplémentaire liée à Privé s’applique pendant cette condition." },
  "vtr-discipline-celerite-celerite": { permanent: true, effects: [["derivedTraits.defense", "disciplines_common.celerity"]],
    note: "Le malus aux armes à feu et les effets actifs demandent la situation de combat." },
  "vtr-discipline-puissance-puissance": { permanent: true, effects: [["attributes_physical.strength", "disciplines_common.vigor"]],
    note: "Saut et effets actifs à appliquer quand ils sont utilisés." },
  "vtr-discipline-resilience-resilience": { permanent: true, effects: [["attributes_physical.stamina", "disciplines_common.resilience"]],
    note: "Le déclassement des dégâts et les effets actifs dépendent de leur source." },
  "wtf-facet-warriors-hide": { permanent: true, effects: [["derivedTraits.health", "werewolf_renown.purity"]] },
  "dtd-form-attaque-rapide": { effects: [["derivedTraits.initiativeMod", 2]], note: "Le changement d’ordre d’initiative contre une cible est contextuel." },
  "dtd-form-armure-de-plates": { effects: [["derivedTraits.armor", 3], ["derivedTraits.ballistic", 2], ["derivedTraits.defense", -1], ["derivedTraits.speed", -1]],
    note: "Armure 3/2 couvrant tout le corps lorsque cette capacité de forme est active." },
  "dtd-form-taille-immense": { effects: [["derivedTraits.size", 4]], note: "La Taille modifie déjà la Santé." },
  "dtd-form-longs-membres": { effects: [["derivedTraits.speed", 5]], note: "Le +2 aux Sports ne modifie pas la Défense et reste un modificateur de jet." },
  "dtd-form-protocole-d-egide": { effects: [["derivedTraits.defense", 2]], note: "Activer uniquement lorsque le bouclier est déployé." },
  "dtd-form-lame-de-main": { weapon: { damage: 4, initiativeMod: -3, applyDefense: true, damageType: "lethal" },
    effects: [["derivedTraits.initiativeMod", -3]], note: "Activer la capacité uniquement lorsque la lame est en main." },
  "dtd-form-crocs-et-griffes": { weapon: { damage: 2, initiativeMod: 0, applyDefense: true, damageType: "lethal" },
    note: "Uniquement en forme démoniaque." }
};

export function normalize(value) {
  return String(value ?? "").normalize("NFKD").replace(/\p{M}/gu, "").replace(/[’‘]/g, "'").toLowerCase().trim();
}

function plainLines(html) {
  return String(html ?? "").replace(/<p\b[^>]*class=["'][^"']*cofd-fr-source[^"']*["'][^>]*>[\s\S]*?<\/p>/gi, "")
    .replace(/<(?:br\b[^>]*|\/(?:p|li|h[1-6]|tr|div))\s*>/gi, "\n")
    .replace(/<[^>]*>/g, " ").replace(/&(?:nbsp|#160);/gi, " ")
    .replace(/&amp;/gi, "&").replace(/&(?:apos|#39);/gi, "'").replace(/&(?:minus|#8722);/gi, "−")
    .split(/\n+/).map(line => line.replace(/\s+/gu, " ").trim()).filter(Boolean);
}

function header(lines, label) {
  const pattern = new RegExp(`^(?:${label})\\s*:\\s*(.+)$`, "i");
  return lines.flatMap(line => {
    const match = pattern.exec(line);
    return match ? [match[1]] : [];
  });
}

function aliasIndex(entity, discipline) {
  const result = new Map();
  for (const [group, entries] of Object.entries(groups)) {
    if (!entity && group.startsWith("eph_")) continue;
    for (const [key, aliases] of Object.entries(entries)) {
      for (const alias of [key, ...aliases.split("|")]) {
        const path = `${group}.${key}`;
        result.set(normalize(alias), path);
      }
    }
  }
  if (discipline === "Vigor") result.set("puissance", "disciplines_common.vigor");
  const common = { "puissance de l'ombre": undefined, "puissance d'ombre": undefined, "tolérance surnaturelle": undefined };
  for (const [alias, path] of Object.entries(common)) result.set(normalize(alias), path);
  return result;
}

function parsePool(text, aliases) {
  const normalized = normalize(text).replace(/[–−—]/g, "-").replace(/^[\s(]+|[\s.)]+$/g, "");
  if (/^(?:aucun(?:e)?(?: jet)?|none|no roll(?: required)?|sans jet)$/i.test(normalized)) return { kind: "none", text };
  if (/\b(?:ou|or)\b|\/|\[|\]|\bau choix\b/i.test(normalized)) return { kind: "contextual", text };
  const [rawMain, ...rawOpposition] = text.split(/\s+(?:contre|versus|vs\.?|moins|withstand|[–−—-])\s+/i);
  const [main, ...opposition] = normalized.split(/\s+(?:contre|versus|vs\.?|moins|withstand|-)\s*/i);
  const fixed = /^(\d+)\s+(?:des|dice)$/.exec(main.trim());
  const rawPieces = rawMain.split(/\s*\+\s*/).map(part => part.trim()).filter(Boolean);
  const pieces = main.split(/\s*\+\s*/);
  const mapped = [];
  const extra = [];
  if (!fixed) {
    for (let i = 0; i < pieces.length; i++) {
      const part = pieces[i].trim();
      const path = aliases.get(part);
      if (path) {
        if (!mapped.includes(path)) mapped.push(path);
      } else if (rawPieces[i]) {
        extra.push(rawPieces[i]);
      }
    }
  }
  const against = (rawOpposition.length ? rawOpposition.join(" - ") : opposition.join(" ")).trim();
  if (!fixed && !mapped.length) return { kind: "contextual", text, ...(against ? { against } : {}) };
  if (!fixed && extra.length) {
    return { kind: "contextual", paths: mapped, extra, modifier: 0, text, ...(against ? { against } : {}) };
  }
  const kind = !against ? "fixed" : /\b(?:moins|withstand)\b|\s-\s/.test(normalized) ? "resisted" : "opposed";
  return { kind, paths: mapped, modifier: fixed ? Number(fixed[1]) : 0, text, ...(against ? { against } : {}) };
}

const activationLabels = "Réserve(?: de dés)?|Groupement(?: de dés)?|Jet d.activation|Dice Pool|Activation Roll";
const noRoll = /(?:aucun jet|pas (?:de|besoin de) jet|ne nécessite aucun jet|ne requiert (?:aucun|pas de) jet|does not require a roll|no roll (?:is )?required|requires no roll)/i;
const entityDice = ["eph_physical.power", "eph_social.finesse"];
const manifestationCosts = {
  "twilight-form": 0, discorporate: 0, reaching: 1, "gauntlet-breach": 3, "avernian-gateway": 3,
  image: 1, materialize: 3, fetter: 2, unfetter: 1, possess: 3, claim: 5
};
const manifestationThresholds = {
  reaching: "Force locale du Voile",
  "gauntlet-breach": "Force locale du Voile",
  "shadow-gateway": "Force locale du Voile"
};
const manifestationOpposition = new Set(["fetter", "possess", "claim"]);
const manifestKey = key => key.replace(/^(?:cofd|wtf)-manifest-/, "");
const ritualDice = {
  Cruac: ["attributes_social.manipulation", "skills_mental.occult", "disciplines_common.cruac"],
  "Theban Sorcery": ["attributes_mental.intelligence", "skills_mental.academics", "disciplines_unique.thebanSorcery"]
};

function configureRoll(entry, key, lines, aliases) {
  const { type, system } = entry;
  const text = lines.join(" ");
  const options = [...new Set(header(lines, activationLabels))];
  if (type === "spell") {
    const part = arcana[system.arcanum];
    return part ? { kind: "spell", text: "Gnose + Arcane, avec facteurs de sort et Yantras gérés par mta.",
      paths: ["mage_traits.gnosis", `arcana_${part[1]}.${system.arcanum}`] } : { kind: "review", text: "Arcane inconnu." };
  }
  if (key.startsWith("vtr-blood-sorcery-") && Object.hasOwn(ritualDice, system.discipline)) {
    const opposition = header(lines, "Opposition|Résistance")
      .map(value => value.split(/\s+(?=(?:la|le|les|ce|cette|si|l[ae])\s)/i)[0].trim()).join(" / ");
    const threshold = /^(?:nombre de )?succ[eè]s requis\s*:\s*(\d+)/im.exec(lines.join("\n"));
    return { kind: "extended", paths: ritualDice[system.discipline], modifier: 0,
      ...(threshold ? { threshold: Number(threshold[1]) } : {}), ...(opposition ? { against: opposition } : {}),
      text: "Rituel de sorcellerie sanguine. Appliquer l’opposition et les composantes précisées." };
  }
  if (key.startsWith("mta-attainment-")) {
    const arcanum = Object.entries(arcana).find(([name, [fr]]) => key.endsWith(`-${name}`) || normalize(entry.name).endsWith(`— ${fr}`));
    if (arcanum && /(?:contre[- ]?sort|counterspell)/i.test(entry.name)) return {
      kind: "opposed", paths: ["mage_traits.gnosis", `arcana_${arcanum[1][1]}.${arcanum[0]}`], modifier: 0,
      text: "Confrontation de volontés, Gnose + Arcane approprié de chaque côté." };
  }
  if (key === "dtd-form-lecture-de-pensees") return { kind: "opposed", modifier: 0,
    paths: ["attributes_mental.wits", "skills_social.persuasion", "demon_traits.primum"], against: "Résolution + Primum",
    text: "Astuce + Persuasion + Primum contre Résolution + Primum." };
  if (key === "cofd-merit-medium") return { kind: "fixed", modifier: 0,
    paths: ["attributes_mental.wits", "skills_mental.occult"], text: "Médiumnité, Astuce + Occultisme." };
  if (key === "wtf-facet-warriors-hide") return { kind: "none", text: "Effet permanent du Renom de Pureté." };
  if (bonuses[key]?.weapon) return { kind: "fixed", modifier: 0,
    paths: ["attributes_physical.strength", bonuses[key].weapon.damage === 4 ? "skills_physical.weaponry" : "skills_physical.brawl"],
    text: "Réserve d’attaque de l’arme de forme." };
  if (key === "shunned-numina-babel") return { kind: "resisted", modifier: 0, paths: entityDice,
    text: "Pouvoir + Finesse − Résolution", against: "Résolution" };
  if (key === "shunned-numina-glimpse-of-hell") return { kind: "contextual", text: "Le mortel exposé lance Astuce + Sang-froid − Rang de l’esprit." };
  if (options.length > 1) return { kind: "contextual", text: options.join(" / ") };
  if (options.length) {
    const explicit = parsePool(options[0], aliases);
    if (explicit.kind !== "contextual" || !system.dicePool?.attributes?.length) return explicit;
  }
  if (system.dicePool?.attributes?.length || system.dicePool?.value) {
    return { kind: "configured", paths: [...(system.dicePool.attributes ?? [])], modifier: system.dicePool.value ?? 0,
      text: options[0] ?? system.dicePool.comment ?? "" };
  }
  if (type === "werewolf_rite") {
    const example = lines.find(line => /^(?:exemple de rite|sample rite)\s*:/i.test(line));
    const expression = example?.match(/\(([^()]+\+[^()]+)\)[. ]*$/)?.[1]
      ?? example?.match(/[.!?;]\s*([^.!?;]+\+[^.!?;]+)[.!? ]*$/)?.[1];
    const candidate = expression ? parsePool(expression, aliases) : null;
    const step = header(lines, "Action").join(" ");
    const threshold = /\b(\d+)\s+(?:succ[eè]s|successes)\b(?!\s+(?:par|per))/i.exec(step);
    return { kind: candidate?.paths ? "extended" : "contextual",
      ...(candidate?.paths ? { paths: candidate.paths, modifier: candidate.modifier } : {}),
      ...(threshold ? { threshold: Number(threshold[1]) } : {}),
      text: [expression ? `Exemple de rite : ${expression}` : "Attribut et compétence selon la méthode du rite", step].filter(Boolean).join(" · ") };
  }
  if (type === "numen") {
    if (noRoll.test(text)) return { kind: "none", text: "Aucun jet selon la description." };
    if (/^(?:cofd|wtf)-numen-/.test(key)) {
      const path = /-seek$/.test(key) ? ["eph_social.finesse"] : entityDice;
      const oppose = /(?:est contest[ée]+(?: individuellement)? par|oppos[ée]+ (?:à|par)|contested by)\s+([^.;]+)/i.exec(text)?.[1];
      return { kind: /action étendue|action de type étendu|extended action/i.test(text) || /-omen-trance$/.test(key) ? "extended" : oppose ? "opposed" : "fixed",
        paths: path, modifier: 0, ...(oppose ? { against: oppose.trim() } : {}),
        text: path.length === 1 ? "Jet de Finesse." : "Réserve standard de Numen, Pouvoir + Finesse." };
    }
  }
  if (type === "influence") return { kind: "resisted", modifier: 0, paths: entityDice,
    text: "Pouvoir + Finesse. L’opposition et le coût dépendent du sujet et de l’effet." };
  if (type === "manifestation") {
    const mode = manifestKey(key);
    if (mode === "twilight-form") return { kind: "none", text: "Forme de départ dans le Crépuscule." };
    const opposed = manifestationOpposition.has(mode);
    const modifier = manifestationThresholds[mode];
    const against = opposed ? /contestent (?:le jet )?avec\s+([^.;]+)/i.exec(text)?.[1]?.trim() : modifier;
    return { kind: opposed ? "opposed" : modifier ? "resisted" : "fixed", modifier: 0, paths: entityDice,
      ...(against ? { against } : {}), text: "Pouvoir + Finesse. Vérifier les Conditions de manifestation." };
  }
  if (["firearm", "melee"].includes(type)) return { kind: "native", text: "Le système choisit la réserve selon le type d’arme." };
  if (type === "armor") return { kind: "none", text: "Protection appliquée quand l’armure est portée." };
  if (noRoll.test(text)) return { kind: "none", text: "Aucun jet d’activation." };
  if (/\b(?:effectue[rz]?|lance[rz]?|jet d.activation|succès requis|dice pool|confrontation de volontés)\b/i.test(text)) {
    return { kind: "contextual", text: "Jet décrit sans formule unique vérifiable pour le porteur." };
  }
  if (intrinsicTypes.includes(type) && type !== "spell") return { kind: "contextual",
    text: "La description peut indiquer un effet passif, une action sans jet ou une réserve qui dépend du contexte." };
  return { kind: "unlisted", text: "" };
}

const numberWords = { un: 1, une: 1, one: 1, deux: 2, two: 2, trois: 3, three: 3, quatre: 4, four: 4, cinq: 5, five: 5 };
const resourcePattern = Object.values(resources).map(([pattern]) => pattern).join("|");
const amountPattern = `\\d+|${Object.keys(numberWords).join("|")}`;

function parseCost(text) {
  const normalized = normalize(text).replace(/[.!]+$/g, "").trim();
  if (/^(aucun(?:e)?(?: cout)?|none|no cost|zero|0)$/.test(normalized)) return { kind: "free", text, resources: {} };
  const parts = normalized.split(/\s+(?:et|and)\s+|\s*\+\s*/);
  const pattern = new RegExp(`^(${amountPattern})\\s*(?:(?:points?|dots?)\\s+)?(?:(?:d['’]|de|of)\\s*)?(${resourcePattern})$`, "i");
  const result = {};
  const extra = [];
  for (const part of parts) {
    const match = pattern.exec(part.trim());
    if (!match) {
      extra.push(part.trim());
      continue;
    }
    const key = Object.keys(resources).find(key => new RegExp(`^(?:${resources[key][0]})$`).test(match[2]));
    const amount = numberWords[match[1]] ?? Number(match[1]);
    result[key] = (result[key] ?? 0) + amount;
  }
  if (extra.length) return { kind: "variable", text,
    ...(Object.keys(result).length ? { components: result } : {}) };
  return Object.values(result).some(Boolean) ? { kind: "fixed", text, resources: result } : { kind: "free", text, resources: {} };
}

function configureCost(entry, key, lines) {
  const { system, type } = entry;
  const explicit = [...new Set(header(lines, "Coût(?: d.activation)?|Cost"))];
  const text = lines.join(" ");
  if (type === "spell") return { kind: "native", text: "Mana et Allonge calculés à l’incantation par mta.",
    ...(explicit.length ? { note: explicit.join(" / ") } : {}) };
  if (type === "manifestation" && Object.hasOwn(manifestationCosts, manifestKey(key))) {
    const amount = manifestationCosts[manifestKey(key)];
    return { ...parseCost(amount ? `${amount} Essence` : "Aucun"),
      note: "Vérifier les Conditions exigées avant d’utiliser l’effet." };
  }
  if (/-manifest-shadow-gateway$/.test(key)) return { kind: "variable", text: "Essence égale à la Force du Voile." };
  if (/-numen-regenerate$/.test(key)) return parseCost("1 Essence");
  if (/-numen-blast$/.test(key)) return { kind: "variable", text: "Décharge de base gratuite. Dépenser 2 Essence par +1L additionnel, jusqu’au Rang." };
  if (/-numen-seek$/.test(key)) return { kind: "variable", text: "Recherche de base gratuite. 1 Essence pour augmenter la portée.",
    options: [{ id: "range", label: "Augmenter la portée", resources: { essence: 1 } }] };
  if (/-numen-omen-trance$/.test(key)) return { kind: "variable", text: "1 Essence pour soi, 3 Essence pour un autre sujet.",
    options: [{ id: "self", label: "Pour soi", resources: { essence: 1 } },
      { id: "other", label: "Pour un autre sujet", resources: { essence: 3 } }] };
  if (/^vtr-discipline-(?:celerite-celerite|puissance-puissance|resilience-resilience)$/.test(key)) {
    return { kind: "variable", text: "Effets permanents gratuits. Un point de Vitae par effet actif choisi.",
      options: [{ id: "active", label: "Un effet actif", resources: { vitae: 1 } }] };
  }
  if (key === "shunned-numina-babel") return parseCost("1 Essence");
  if (key === "cofd-merit-medium") return { kind: "variable", text: "Le jet de médiumnité n’est pas débité. La dépense de 1 Volonté sert à réduire ou terminer l’effet." };
  if (key === "wtf-facet-warriors-hide") return parseCost("Aucun");
  if (explicit.length === 1) return parseCost(explicit[0]);
  if (explicit.length > 1) return { kind: "variable", text: explicit.join(" / ") };
  if (typeof system.cost === "string" && system.cost.trim()) return parseCost(system.cost);
  if (type === "facet" && system.cost?.misc) return { kind: "variable", text: [system.cost.value ? `${system.cost.value} Essence` : "", system.cost.misc].filter(Boolean).join(" · ") };
  if (type === "facet" && Number.isInteger(system.cost?.value) && system.cost.value > 0) return parseCost(`${system.cost.value} Essence`);
  if (type === "exploit" && system.cost > 0) return parseCost(`${system.cost} Éther`);
  if (type === "embed") return { kind: "free", text: "Aucun coût d’Éther de base.", resources: {} };
  const evidence = new RegExp(`(?:coûte(?:nt)?|costs?|dépens(?:e|ez|er|ant|é)|spend(?:s|ing)?|spent)\\s+(?:de\\s+l['’])?((?:${amountPattern})\\s+(?:(?:points?|dots?)\\s+)?(?:(?:d['’]|de|of)\\s*)?(?:${resourcePattern})\\b)`, "gi");
  const matches = [...text.matchAll(evidence)];
  if (intrinsicTypes.includes(type) && matches.length) {
    const matched = matches[0];
    const tail = text.slice(matched.index + matched[0].length).split(/[.!?]/)[0];
    const clean = matches.length === 1 && /coûte|costs/i.test(matched[0]) &&
      !/(?:\bsi\b|\bif\b|\bou\b|\bor\b|chaque|(?:per|par)\s+(?:tour|point|dot|turn|scene|scène|heures?|hours?|succès|success)|supplément|addition|selon)/i.test(tail);
    return clean ? parseCost(matched[1]) : { kind: "variable", text: [...new Set(matches.map(match => match[1]))].join(" / "), note: "Dépenses conditionnelles décrites dans le texte." };
  }
  if (type === "influence") return { kind: "variable", text: "Essence selon le niveau et la durée de l’Influence." };
  return { kind: "unlisted", text: "", ...(matches.length ? { note: "La dépense est circonstancielle ou appartient à un autre personnage." } : {}) };
}

function configureBonus(entry, key, lines) {
  const rule = bonuses[key];
  const system = entry.system;
  const examples = lines.flatMap(line => [...line.matchAll(/(?:\b(?:bonus|malus|modificateur|pénalité|penalty)\s+(?:de\s+|of\s+)?|(?:^|\s))([+−-]\s*\d+)\s*(?:(?:dés?|dice)\s*)?(?:au|aux|à|pour|to|on|against)\s+([^.;:]{3,110})/gi)]
    .map(match => ({ value: Number(match[1].replace(/[−\s]/g, c => c === "−" ? "-" : "")), scope: match[2].trim() })));
  const details = examples.length ? { examples: examples.slice(0, 6) } : {};
  if (rule) return { kind: rule.permanent ? "permanent" : "activation", ...rule, ...details };
  if (system.effects?.length || system.specialEffects?.length) return { kind: "configured" };
  if (["firearm", "melee", "armor"].includes(entry.type) || (entry.type === "equipment" && system.diceBonus)) return { kind: "native" };
  if (/\b(?:bonus|malus|modificateur|pénalité|penalty|modified|gagne|ajoute|adds|gain|augmente|increases|diminue|réduit|reduces|ignores)\b|(?:^|\s)[+−-]\s*\d/i.test(lines.join(" "))) {
    return { kind: "contextual", note: "Appliquer au jet ou à la cible indiquée dans la description.", ...details };
  }
  return { kind: "unlisted" };
}

export function configuredEffects(entry, actorSystem = null) {
  const rule = entry.flags?.[COMPENDIUM_ID]?.mechanics?.bonus;
  if (!rule?.effects?.length) return null;
  return rule.effects.map(([name, source]) => {
    const trait = typeof source === "string" && source !== "rating" && actorSystem ?
      source.split(".").reduce((data, key) => data?.[key], actorSystem) : null;
    const value = typeof source === "number" ? source : source === "rating" ? Number(entry.system.rating) || 0
      : source === "half-rating" ? Math.floor((Number(entry.system.rating) || 0) / 2)
        : Number(trait?.final ?? trait?.value ?? trait) || 0;
    return { name, value, overFive: true };
  });
}

export function auditItem(entry) {
  const flags = (entry.flags ??= {})[COMPENDIUM_ID] ??= {};
  if (flags.mechanics?.version === MECHANICS_VERSION) return entry;
  const key = flags.key ?? "";
  const system = entry.system ??= {};
  const lines = plainLines(system.description);
  const aliases = aliasIndex(entityTypes.includes(entry.type) || key.startsWith("vtr-strix-"), system.discipline);
  const roll = configureRoll(entry, key, lines, aliases);
  const cost = configureCost(entry, key, lines);
  const bonus = configureBonus(entry, key, lines);
  const action = header(lines, "Action").join(" / ");
  const duration = header(lines, "Durée|Duration").join(" / ");
  flags.mechanics = { version: MECHANICS_VERSION, roll, cost, bonus,
    ...(action ? { action } : {}), ...(duration ? { duration } : {}) };
  if (roll.kind !== "spell" && (system.dicePool || intrinsicTypes.includes(entry.type))) {
    const dp = { value: 0, attributes: [], macro: "", comment: "", ignoreUnskilled: false, ...system.dicePool };
    if (roll.paths?.length || roll.modifier) {
      dp.attributes = roll.paths ?? [];
      dp.value = roll.modifier ?? 0;
    }
    if (roll.kind === "extended") dp.extended = true;
    const isGenericFallback = /^(?:Jet décrit sans formule|La description peut indiquer|Attribut et compétence selon la méthode|Réserve standard de Numen|Jet de Finesse|Pouvoir \+ Finesse\. L’opposition|Pouvoir \+ Finesse\. Vérifier les Conditions|Forme de départ dans le Crépuscule|Aucun jet|Protection appliquée|Le système choisit la réserve)/i.test(roll.text ?? "");
    const commentParts = [];
    if (roll.extra?.length) commentParts.push(roll.extra.map(t => `+ ${t}`).join(" "));
    if (roll.against) commentParts.push(`Opposition / résistance : ${roll.against}`);
    if (roll.threshold) commentParts.push(`Succès requis : ${roll.threshold}`);
    if (!roll.paths?.length && !roll.modifier && roll.kind === "contextual" && roll.text && !isGenericFallback) {
      commentParts.push(roll.text);
    }
    if (!dp.comment && commentParts.length) dp.comment = commentParts.join(" | ");
    system.dicePool = dp;
  }
  if (roll.kind === "none" && system.dicePool?.attributes?.length) {
    system.dicePool = { ...system.dicePool, attributes: [], value: 0 };
  }
  if (action && !system.action && ["discipline_power", "facet", "werewolf_rite", "embed", "exploit"].includes(entry.type)) {
    system.action = action;
  }
  if (duration && !system.duration && ["discipline_power", "facet"].includes(entry.type)) {
    system.duration = duration;
  }
  if (roll.against && !system.withstand && entry.type === "embed") {
    system.withstand = roll.against;
  }
  if (bonus.weapon) Object.assign(system, bonus.weapon, { isWeapon: true });
  if (bonus.effects) system.effects = configuredEffects(entry);
  if (bonus.special) system.specialEffects = [...new Set([...(system.specialEffects ?? []), ...bonus.special])];
  if (bonus.permanent) system.effectsActive = true;
  if (cost.kind === "fixed") {
    if (entry.type === "facet" && Object.keys(cost.resources).every(key => key === "essence")) {
      system.cost = { value: cost.resources.essence ?? 0, misc: "" };
    }
    if (entry.type === "exploit" && Object.keys(cost.resources).every(key => key === "aether")) system.cost = cost.resources.aether;
    if (entry.type === "discipline_power" && !system.cost) system.cost = resourceCostLabel(cost) || cost.text;
  } else if (cost.kind === "free") {
    if (entry.type === "facet" && (!system.cost || (!system.cost.value && !system.cost.misc))) {
      system.cost = { value: 0, misc: "Aucun" };
    }
    if (entry.type === "discipline_power" && !system.cost) system.cost = "Aucun";
  } else if (cost.kind === "variable") {
    if (entry.type === "facet" && (!system.cost || (!system.cost.value && !system.cost.misc))) {
      system.cost = { value: 0, misc: cost.text };
    }
    if (entry.type === "discipline_power" && !system.cost) system.cost = cost.text;
  }
  return entry;
}

export function resourceCostLabel(cost) {
  return cost?.kind === "fixed" ? Object.entries(cost.resources).map(([key, amount]) => `${amount} ${resources[key][1]}`).join(" et ") : "";
}
