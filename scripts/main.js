import { auditItem, configuredEffects } from "./mechanics.mjs";
import { registerRuleHooks, spendItemCost } from "./sheet-rules.mjs";

const MODULE_ID = "cofd-wtf-fr-compendia";
const CONTENT_VERSION = "0.13.0";
let synchronization = Promise.resolve();

// Cette version ne supprime aucun Item des six compendiums par livre :
// elle crée/met à jour les Items du module et déplace les documents existants
// vers une arborescence explicite. Seuls les anciens dossiers gérés par le
// module qui deviennent réellement vides sont supprimés.
const PACKS = [
  {
    name: "cofd-book",
    label: "Chronicles of Darkness",
    sources: [
      {path: "data/cofd-merits.json", section: "Atouts", isMerit: true, discardLocalFolder: true},
      {path: "data/cofd-conditions.json", section: "Conditions", discardLocalFolder: true},
      {path: "data/tilts.json", section: "Tilts", discardLocalFolder: true},
      {
        path: "data/equipment.json",
        section: "Équipement",
        discardLocalFolder: true,
        typeFolders: {
          equipment: "Équipement général",
          firearm: "Armes à feu",
          melee: "Armes de mêlée",
          armor: "Armures"
        }
      },
      {path: "data/cofd-manifestations.json", section: "Manifestations", discardLocalFolder: true},
      {path: "data/cofd-numina.json", section: "Numina", discardLocalFolder: true},
      {path: "data/cofd-dread-powers.json", section: "Pouvoirs d’effroi", discardLocalFolder: true}
    ]
  },
  {
    name: "wtf-book",
    label: "Werewolf : The Forsaken 2e",
    dedupeMeritsAgainstCofd: true,
    sources: [
      {path: "data/wtf-merits.json", section: "Atouts", isMerit: true, discardLocalFolder: true},
      {path: "data/wtf-wolfblooded-merits.json", section: "Atouts", isMerit: true, meritGroup: "Sang-de-Loup", discardLocalFolder: true},
      {path: "data/wtf-conditions.json", section: "Conditions", discardLocalFolder: true},
      {path: "data/wtf-manifestations.json", section: "Manifestations", discardLocalFolder: true},
      {path: "data/wtf-numina.json", section: "Numina", discardLocalFolder: true},
      {path: "data/wtf-dread-powers.json", section: "Pouvoirs d’effroi", discardLocalFolder: true},
      {path: "data/wtf-influences.json", section: "Influences", discardLocalFolder: true},
      {path: "data/wtf-tells.json", section: "Tells", discardLocalFolder: true},
      {path: "data/wtf-rites.json", section: "Rites", discardLocalFolder: true},
      {path: "data/wtf-moon-facets.json", section: "Dons & Facettes/Dons de Lune", giftFolders: true},
      {path: "data/wtf-shadow-facets.json", section: "Dons & Facettes/Dons d’Ombre", giftFolders: true},
      {path: "data/wtf-wolf-facets.json", section: "Dons & Facettes/Dons du Loup", giftFolders: true},
      {path: "data/wtf-fetishes.json", section: "Objets spirituels", kindFolders: {Fetish: "Fétiches", Talen: "Talens"}, discardLocalFolder: true},
      {path: "data/wtf-idigam.json", section: "Pouvoirs d’effroi/Idigam"},
      {path: "data/wtf-pregnancy.json", section: "Conditions"},
      {path: "data/shunned-facets.json", section: "Shunned by the Moon/Dons des Purs"},
      {path: "data/shunned-rites.json", section: "Shunned by the Moon/Rites"},
      {path: "data/shunned-merits.json", section: "Shunned by the Moon/Atouts"},
      {path: "data/shunned-numina.json", section: "Shunned by the Moon/Numina sombres"},
      {path: "data/shunned-dread.json", section: "Shunned by the Moon/Pouvoirs d’effroi"},
      {path: "data/shunned-conditions.json", section: "Shunned by the Moon/Conditions"},
      {path: "data/pack-merits.json", section: "The Pack/Atouts"},
      {path: "data/pack-tactics.json", section: "The Pack/Tactiques"},
      {path: "data/pack-conditions.json", section: "The Pack/Conditions"},
      {path: "data/pack-tools-merits.json", section: "The Pack/Atouts"},
      {path: "data/pack-tools-rites.json", section: "The Pack/Rites"},
      {path: "data/pack-tools-fetishes.json", section: "The Pack/Fétiches"},
      {path: "data/pack-rules.json", section: "The Pack"},
      {path: "data/pack-tilts.json", section: "The Pack/Tilts"},
      {path: "data/shadow-bestiary-fetishes.json", section: "Shadow Bestiary/Fétiches"},
      {path: "data/shadow-bestiary-numina.json", section: "Shadow Bestiary/Numina"}
    ]
  },
  {
    name: "hurt-locker-book",
    label: "Hurt Locker",
    dedupeMeritsAgainstCofd: true,
    sources: [
      {
        path: "data/hurt-locker-merits.json",
        section: "Atouts",
        isMerit: true,
        folderReplacements: {
          "Mérites généraux": "",
          "Mérites de combat individuels": "Combat individuel",
          "Mérites surnaturels": "",
          "Styles divers": ""
        }
      },
      {path: "data/hurt-locker-conditions.json", section: "Conditions", folderReplacements: {"Conditions générales": "Générales"}},
      {path: "data/hurt-locker-tilts.json", section: "Tilts", discardLocalFolder: true},
      {path: "data/hurt-locker-equipment.json", section: "Équipement"}
    ]
  },
  {
    name: "vtr-book",
    label: "Vampire : le Requiem 2e",
    dedupeMeritsAgainstCofd: true,
    sources: [
      {path: "data/vtr-merits.json", section: "Atouts", isMerit: true, folderReplacements: {"Atouts généraux": ""}},
      {path: "data/vtr-conditions.json", section: "Conditions", discardLocalFolder: true},
      {path: "data/vtr-disciplines.json", section: "Disciplines"},
      {path: "data/vtr-devotions.json", section: "Dévotions"},
      {path: "data/vtr-blood-sorcery.json", section: "Sorcellerie sanguine"},
      {path: "data/vtr-dragon.json", section: "Mystères du Dragon"},
      {path: "data/vtr-strix.json", section: "Stryges"},
      {path: "data/vtr-distracted.json", section: "Conditions"},
      {path: "data/vtr-rules.json", section: "Règles"},
      {path: "data/vtr-services.json", section: "Services"},
      {path: "data/vtr-equipment.json", section: "Équipement"}
    ]
  },
  {
    name: "mta-book",
    label: "Mage : The Awakening 2e",
    dedupeMeritsAgainstCofd: true,
    sources: [
      {
        path: "data/mta-merits.json",
        section: "Atouts",
        isMerit: true,
        folderReplacements: {
          "Atouts des Éveillés": "Éveillés",
          "Atouts des Dormeurs": "Dormeurs",
          "Atouts des Somnambules": "Somnambules"
        }
      },
      {
        path: "data/mta-conditions.json",
        section: "Conditions",
        folderReplacements: {
          "États de Mage": "Mage",
          "États liés à l’âme": "Liés à l’âme",
          "États de Paradoxe": "Paradoxe",
          "États généraux présents dans Mage": "Généraux",
          "États des Prophètes du Trône": "Prophètes du Trône",
          "États des Dormeurs": "Dormeurs",
          "États de Manifestation — Mage": "Manifestation"
        }
      },
      {path: "data/mage-tilts.json", section: "Tilts"},
      {path: "data/mage-rules.json", section: "Règles"},
      // Structure demandée : Sorts > Arcane > points.
      {path: "data/mta-spells.json", section: "Sorts"},
      {
        path: "data/mta-attainments.json",
        section: "Accomplissements",
        stripRatingLeaf: true,
        folderReplacements: {"Héritages/L’Onzième Question": "Héritages/L’Onzième Question"}
      }
    ]
  },
  {
    name: "dtd-book",
    label: "Demon : La Damnation",
    dedupeMeritsAgainstCofd: true,
    sources: [
      {path: "data/dtd-rules.json", section: "Règles"},
      {path: "data/dtd-merits.json", section: "Atouts", isMerit: true, discardLocalFolder: true},
      {
        path: "data/dtd-conditions.json",
        section: "Conditions",
        folderReplacements: {
          "États de Couverture": "Couverture",
          "États démoniaques": "Démoniaques",
          "Nouveaux États": "Autres"
        }
      },
      {
        path: "data/dtd-embeds.json",
        section: "Encodages",
        folderReplacements: {
          "Encodages Cacophoniques": "Cacophoniques",
          "Encodages Instrumentaux": "Instrumentaux",
          "Encodages Terrestres": "Terrestres",
          "Encodages Vocaux": "Vocaux"
        }
      },
      {path: "data/dtd-exploits.json", section: "Exploits", discardLocalFolder: true},
      {path: "data/dtd-form-abilities.json", section: "Forme démoniaque"},
      {
        path: "data/dtd-gadgets.json",
        section: "Gadgets",
        folderReplacements: {
          "Gadgets — règles de création": "Règles de création",
          "Exemples — Gadgets encodés": "Encodés",
          "Exemples — Gadgets exploités": "Exploités"
        }
      }
    ]
  },
  {
    name: "conquering-heroes-book",
    label: "Night Horrors: Conquering Heroes",
    sources: [
      {path: "data/heroes-powers.json", section: "Pouvoirs"},
      {path: "data/heroes-conditions.json", section: "Conditions"}
    ]
  },
  {
    name: "dark-eras-companion-book",
    label: "Dark Eras Companion",
    sources: [
      {path: "data/dark-merits.json", section: "Atouts"},
      {path: "data/dark-rules.json", section: "Règles"},
      {path: "data/dark-rites.json", section: "Rites"},
      {path: "data/dark-relics.json", section: "Reliques"},
      {path: "data/dark-conditions.json", section: "Conditions"},
      {path: "data/dark-disciplines.json", section: "Disciplines"}
    ]
  }
];

// Compendiums générés par les versions plus anciennes, avant le passage à un
// compendium par livre. Ils ne font pas partie de la nouvelle arborescence.
const LEGACY_PACKS = [
  "cofd-fr-merits", "cofd-fr-conditions", "cofd-fr-equipment", "cofd-fr-powers",
  "wtf-fr-merits", "wtf-fr-wolfblooded-merits", "cofd-fr-tilts",
  "wtf-fr-conditions", "cofd-fr-manifestations", "wtf-fr-manifestations",
  "cofd-fr-numina", "wtf-fr-numina", "cofd-fr-dread-powers", "wtf-fr-dread-powers",
  "wtf-fr-influences", "wtf-fr-tells", "wtf-fr-rites", "wtf-fr-moon-facets",
  "wtf-fr-shadow-facets", "wtf-fr-wolf-facets", "wtf-fr-fetishes",
  "hl-fr-merits", "hl-fr-conditions", "hl-fr-tilts", "hl-fr-equipment",
  "vtr-fr-disciplines", "vtr-fr-merits", "vtr-fr-conditions",
  "mta-fr-spells", "mta-fr-merits", "mta-fr-attainments", "mta-fr-conditions",
  "dtd-fr-merits", "dtd-fr-embeds", "dtd-fr-exploits", "dtd-fr-form-abilities",
  "dtd-fr-conditions", "dtd-fr-gadgets"
];

Hooks.once("init", () => {
  registerRuleHooks();
  game.modules.get(MODULE_ID).api = {
    auditItem, configuredEffects, spendItemCost, whenReady: () => synchronization,
    synchronize: () => {
      if (!game.user.isGM) throw new Error("Seul le MJ peut synchroniser les compendiums.");
      synchronization = synchronization.catch(() => {}).then(synchronizePacks);
      return synchronization;
    }
  };
  game.settings.register(MODULE_ID, "autoSync", {
    name: "Synchroniser automatiquement les compendiums",
    hint: "Le MJ crée ou met à jour les compendiums de ce module au chargement du monde.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });

  game.settings.register(MODULE_ID, "contentVersion", {
    scope: "world",
    config: false,
    type: String,
    default: ""
  });
});

Hooks.once("ready", async () => {
  if (!game.user?.isActiveGM || !game.settings.get(MODULE_ID, "autoSync")) return;

  const installed = game.settings.get(MODULE_ID, "contentVersion");
  if (installed === CONTENT_VERSION) return;

  try {
    await game.modules.get(MODULE_ID).api.synchronize();
  } catch (err) {
    console.error(`${MODULE_ID} | Erreur de synchronisation`, err);
    ui.notifications?.error(
      "Compendiums CofD : erreur pendant la synchronisation. Voir la console (F12).",
      {permanent: true}
    );
  }
});

async function synchronizePacks() {
  ui.notifications?.info("Compendiums CofD : mise à jour en cours…");
  let total = 0;
  for (const spec of PACKS) total += await syncBookPack(spec);
  await syncExistingActorFacetAutomation();
  await game.settings.set(MODULE_ID, "contentVersion", CONTENT_VERSION);
  console.log(`${MODULE_ID} | Synchronisation terminée : ${total} entrées synchronisées.`);
  ui.notifications?.info(`${total} entrées synchronisées dans les compendiums.`);
  return total;
}

async function loadJson(path) {
  const response = await fetch(`modules/${MODULE_ID}/${path}`);
  if (!response.ok) throw new Error(`Impossible de charger ${path}: HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error(`${path} ne contient pas un tableau JSON valide.`);
  return data;
}

async function getOrCreatePack(name, label) {
  const key = `world.${name}`;
  let pack = game.packs.get(key);
  if (pack) {
    if (pack.title !== label) await pack.configure({label});
    return pack;
  }

  const metadata = {
    name,
    label,
    type: "Item",
    package: "world",
    system: game.system.id,
    ownership: {
      PLAYER: "OBSERVER",
      TRUSTED: "OBSERVER",
      ASSISTANT: "OWNER"
    }
  };
  return foundry.documents.collections.CompendiumCollection.createCompendium(metadata);
}

function joinPath(...parts) {
  return parts
    .flatMap(p => String(p ?? "").split("/"))
    .map(p => p.trim())
    .filter(Boolean)
    .join("/");
}

function getEntryFolderPath(entry) {
  return foundry.utils.getProperty(entry, `flags.${MODULE_ID}.folderPath`) ?? "";
}

function getGiftName(entry) {
  return foundry.utils.getProperty(entry, `flags.${MODULE_ID}.gift`) ?? entry.system?.gift ?? "";
}

function getMeritCategory(entry) {
  return foundry.utils.getProperty(entry, `flags.${MODULE_ID}.meritCategory`) ?? "Surnaturels";
}

function normalizeIdentity(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function meritIdentityValues(entry) {
  const original = foundry.utils.getProperty(entry, `flags.${MODULE_ID}.originalName`);
  const values = [entry.name];
  if (original && String(original).toLowerCase() !== "none") values.push(original);
  return values.map(normalizeIdentity).filter(Boolean);
}

let cofdMeritIdentityCache = null;
async function getCofdMeritIdentities() {
  if (cofdMeritIdentityCache) return cofdMeritIdentityCache;
  const cofd = await loadJson("data/cofd-merits.json");
  const identities = new Set();
  for (const entry of cofd) {
    for (const value of meritIdentityValues(entry)) identities.add(value);
  }
  cofdMeritIdentityCache = identities;
  return identities;
}

async function filterSourceEntries(bookSpec, source, loaded) {
  // Comportement conservé depuis la version fournie : les Atouts déjà présents
  // dans Chronicles of Darkness ne sont pas recréés dans les autres livres.
  if (!bookSpec.dedupeMeritsAgainstCofd || !source.isMerit) return loaded;
  const cofdMerits = await getCofdMeritIdentities();
  return loaded.filter(entry => !meritIdentityValues(entry).some(value => cofdMerits.has(value)));
}

function isRatingFolder(value) {
  return /^•+$/.test(String(value ?? "").trim());
}

function transformLocalFolder(source, entry) {
  let local = getEntryFolderPath(entry);

  if (source.folderReplacements && Object.prototype.hasOwnProperty.call(source.folderReplacements, local)) {
    local = source.folderReplacements[local];
  }

  if (source.stripFolderPrefix && local.startsWith(source.stripFolderPrefix)) {
    local = local.slice(source.stripFolderPrefix.length);
  }

  if (source.stripRatingLeaf && local) {
    const parts = local.split("/").map(x => x.trim()).filter(Boolean);
    if (parts.length && isRatingFolder(parts.at(-1))) parts.pop();
    local = parts.join("/");
  }

  if (source.discardLocalFolder) local = "";
  return local;
}

function buildBookFolderPath(source, entry) {
  const local = transformLocalFolder(source, entry);
  const typeFolder = source.typeFolders?.[entry.type] ?? "";

  // Tous les Atouts sont d'abord rangés dans l'une des quatre catégories de
  // base demandées : Mentaux, Physiques, Sociaux ou Surnaturels.
  const category = source.isMerit ? getMeritCategory(entry) : "";
  const meritGroup = source.isMerit ? (source.meritGroup ?? "") : "";
  const base = source.isMerit
    ? joinPath(source.section, category, meritGroup)
    : joinPath(source.section, typeFolder);

  // Les cinq Aspects du Chasseur forment une seule catégorie utile.
  const kind = foundry.utils.getProperty(entry, `flags.${MODULE_ID}.kind`);
  if (kind === "hunter-aspect") return joinPath(source.section, category, "Aspects du Chasseur");

  // Fétiches et Talens sont distingués par leur nature de jeu.
  const kindFolder = source.kindFolders?.[kind];
  if (kindFolder) return joinPath(base, kindFolder);

  // Chaque Don possède cinq Facettes : conserver un dossier par Don.
  if (source.giftFolders) return joinPath(base, getGiftName(entry));

  return joinPath(base, local);
}

function compactSingletonMeritFolders(entries) {
  // Un sous-dossier d’Atouts qui ne contiendrait qu’un seul Item est inutile.
  // On conserve toujours les quatre catégories de base, mais on remonte un
  // éventuel sous-groupe unitaire dans sa catégorie (par ex. Sang-de-Loup ou
  // Goules et mortels lorsqu’il ne reste qu’un seul Atout de cette catégorie).
  let changed = true;
  while (changed) {
    changed = false;
    const direct = new Map();
    const children = new Set();

    for (const entry of entries) {
      if (entry.type !== "merit") continue;
      const path = foundry.utils.getProperty(entry, `flags.${MODULE_ID}.bookFolderPath`) ?? "";
      if (!path.startsWith("Atouts/")) continue;
      direct.set(path, (direct.get(path) ?? 0) + 1);
      const parts = path.split("/").filter(Boolean);
      for (let i = 1; i < parts.length; i++) children.add(parts.slice(0, i).join("/"));
    }

    for (const entry of entries) {
      if (entry.type !== "merit") continue;
      const path = foundry.utils.getProperty(entry, `flags.${MODULE_ID}.bookFolderPath`) ?? "";
      const parts = path.split("/").filter(Boolean);
      // Atouts/Catégorie est le niveau minimal à préserver.
      if (parts.length <= 2) continue;
      if ((direct.get(path) ?? 0) !== 1 || children.has(path)) continue;
      const parent = parts.slice(0, -1).join("/");
      foundry.utils.setProperty(entry, `flags.${MODULE_ID}.bookFolderPath`, parent);
      changed = true;
    }
  }
}

function folderPathCompare(a, b) {
  const ap = a.split("/");
  const bp = b.split("/");
  const parentA = ap.slice(0, -1).join("/");
  const parentB = bp.slice(0, -1).join("/");
  if (parentA === parentB && isRatingFolder(ap.at(-1)) && isRatingFolder(bp.at(-1))) {
    return ap.at(-1).length - bp.at(-1).length;
  }
  return a.localeCompare(b, "fr", {numeric: true, sensitivity: "base"});
}

async function ensureFolderPaths(pack, paths) {
  const wanted = [...new Set(paths.filter(Boolean))];
  const result = new Map();
  if (!wanted.length) return result;

  const folders = () => [...(pack.folders ?? [])];
  const getKey = folder => folder.getFlag?.(MODULE_ID, "key")
    ?? foundry.utils.getProperty(folder, `flags.${MODULE_ID}.key`);
  const parentId = folder => folder.folder?.id ?? folder.folder ?? null;

  for (const path of wanted.sort((a, b) => a.split("/").length - b.split("/").length || folderPathCompare(a, b))) {
    const parts = path.split("/").map(x => x.trim()).filter(Boolean);
    let parent = null;
    const built = [];

    for (const part of parts) {
      built.push(part);
      const full = built.join("/");
      if (result.has(full)) {
        parent = result.get(full);
        continue;
      }

      const wantedKey = `folder:${full}`;
      let folder = folders().find(f => getKey(f) === wantedKey);
      if (!folder) folder = folders().find(f => f.name === part && parentId(f) === parent);

      if (!folder) {
        [folder] = await Folder.implementation.createDocuments([{
          name: part,
          type: "Item",
          folder: parent,
          sorting: "a",
          flags: {
            [MODULE_ID]: {
              key: wantedKey,
              kind: "content-folder",
              folderPath: full,
              contentVersion: CONTENT_VERSION
            }
          }
        }], {pack: pack.collection});
      } else {
        await Folder.implementation.updateDocuments([{
          _id: folder.id,
          name: part,
          folder: parent,
          [`flags.${MODULE_ID}.key`]: wantedKey,
          [`flags.${MODULE_ID}.kind`]: "content-folder",
          [`flags.${MODULE_ID}.folderPath`]: full,
          [`flags.${MODULE_ID}.contentVersion`]: CONTENT_VERSION
        }], {pack: pack.collection});
      }

      parent = folder.id;
      result.set(full, folder.id);
    }
  }

  return result;
}

function wantedFolderKeys(paths) {
  const keys = new Set();
  for (const path of paths) {
    const parts = String(path ?? "").split("/").map(x => x.trim()).filter(Boolean);
    for (let i = 1; i <= parts.length; i++) keys.add(`folder:${parts.slice(0, i).join("/")}`);
  }
  return keys;
}

async function removeObsoleteEmptyManagedFolders(pack, wantedPaths) {
  const wantedKeys = wantedFolderKeys(wantedPaths);

  // Supprimer uniquement des dossiers gérés par le module, réellement vides,
  // et qui ne servent plus à la nouvelle arborescence. Aucun Item n'est supprimé.
  for (let pass = 0; pass < 20; pass++) {
    const freshIndex = await pack.getIndex({fields: ["folder"]});
    const usedFolderIds = new Set([...freshIndex].map(row => row.folder?.id ?? row.folder).filter(Boolean));
    const folders = [...(pack.folders ?? [])];
    const childParentIds = new Set(folders.map(f => f.folder?.id ?? f.folder).filter(Boolean));

    const staleLeaves = folders.filter(folder => {
      const key = folder.getFlag?.(MODULE_ID, "key")
        ?? foundry.utils.getProperty(folder, `flags.${MODULE_ID}.key`);
      if (!key || wantedKeys.has(key)) return false;
      if (usedFolderIds.has(folder.id)) return false;
      if (childParentIds.has(folder.id)) return false;
      return true;
    });

    if (!staleLeaves.length) break;
    await Folder.implementation.deleteDocuments(staleLeaves.map(f => f.id), {pack: pack.collection});
  }
}

function adaptVampirePower(entry) {
  const key = foundry.utils.getProperty(entry, `flags.${MODULE_ID}.key`);
  if (entry.type !== "discipline_power" || !key?.match(/^vtr-(devotions|blood-sorcery|dragon)-/)) return;

  const field = CONFIG.Item.dataModels?.discipline_power?.schema?.fields?.discipline;
  const failure = field?.validate?.(entry.system.discipline);
  if (!failure || failure === true) return;

  // Certain versions of the discipline model restrict the discipline names.
  // Keep these rules accessible as powers if the model rejects their category.
  entry.type = "dreadPower";
  entry.system = {
    description: entry.system.description,
    rating: entry.system.level,
    dicePool: entry.system.dicePool,
    effects: [],
    effectsActive: false,
    specialEffects: []
  };
}

async function syncBookPack(spec) {
  const entries = [];

  for (const source of spec.sources) {
    let loaded = await loadJson(source.path);
    loaded = await filterSourceEntries(spec, source, loaded);
    for (const raw of loaded) {
      const entry = foundry.utils.deepClone(raw);
      auditItem(entry);
      adaptVampirePower(entry);
      const folderPath = buildBookFolderPath(source, entry);
      foundry.utils.setProperty(entry, `flags.${MODULE_ID}.bookCompendium`, spec.label);
      foundry.utils.setProperty(entry, `flags.${MODULE_ID}.bookFolderPath`, folderPath);
      foundry.utils.setProperty(entry, `flags.${MODULE_ID}.contentVersion`, CONTENT_VERSION);
      entries.push(entry);
    }
  }

  compactSingletonMeritFolders(entries);

  const pack = await getOrCreatePack(spec.name, spec.label);
  const wasLocked = pack.locked;

  try {
    if (wasLocked) await pack.configure({locked: false});

    const wantedPaths = new Set(entries.map(e => foundry.utils.getProperty(e, `flags.${MODULE_ID}.bookFolderPath`)).filter(Boolean));
    const folderIds = await ensureFolderPaths(pack, [...wantedPaths]);
    for (const entry of entries) {
      const path = foundry.utils.getProperty(entry, `flags.${MODULE_ID}.bookFolderPath`);
      entry.folder = path ? folderIds.get(path) ?? null : null;
    }

    const index = await pack.getIndex({fields: [
      `flags.${MODULE_ID}.key`,
      `flags.cofd-vtr-fr-extension.key`,
      "folder"
    ]});
    const existing = new Map();
    for (const row of index) {
      const key = foundry.utils.getProperty(row, `flags.${MODULE_ID}.key`)
        ?? foundry.utils.getProperty(row, `flags.cofd-vtr-fr-extension.key`);
      if (key && !existing.has(key)) existing.set(key, row._id);
    }

    const creates = [];
    const updates = [];
    for (const entry of entries) {
      const key = foundry.utils.getProperty(entry, `flags.${MODULE_ID}.key`);
      const id = key ? existing.get(key) : null;
      if (id) updates.push({...entry, _id: id});
      else creates.push(entry);
    }

    // Important : aucune suppression d'Item ici. Cette migration ne fait que
    // créer les manquants et déplacer/mettre à jour les Items déjà présents.
    if (updates.length) await Item.implementation.updateDocuments(updates, {pack: pack.collection});
    if (creates.length) await Item.implementation.createDocuments(creates, {pack: pack.collection});

    await removeObsoleteEmptyManagedFolders(pack, wantedPaths);
    console.log(`${MODULE_ID} | ${spec.label} : ${entries.length} entrées synchronisées et rangées.`);
    return entries.length;
  } finally {
    if (wasLocked && !pack.locked) await pack.configure({locked: true});
  }
}

// Les fonctions de suppression des anciens compendiums ont volontairement été
// retirées en v0.9.1 : aucune suppression de document n'est effectuée par la
// migration de classement.

// ---------------------------------------------------------------------------
// Facettes Werewolf : réserves de dés et effets dynamiques
// ---------------------------------------------------------------------------
function getModuleFacetKey(item) {
  return foundry.utils.getProperty(item, `flags.${MODULE_ID}.key`);
}

function getActorTraitValue(actor, path) {
  const trait = foundry.utils.getProperty(actor.system, path);
  if (trait == null) return 0;
  if (typeof trait === "number") return Number(trait) || 0;
  return Number(trait.final ?? trait.value ?? 0) || 0;
}

function resolveFacetDynamicEffects(item, actor) {
  const defs = foundry.utils.getProperty(item, `flags.${MODULE_ID}.dynamicEffects`);
  if (!Array.isArray(defs) || !actor) return null;
  return defs.map(def => ({
    name: def.name,
    value: getActorTraitValue(actor, def.source),
    overFive: def.overFive !== false
  }));
}

// When a Facette from the compendium is dragged to a character, resolve
// Renown-based effects immediately from that character's current traits.
Hooks.on("preCreateItem", (item, data, options, userId) => {
  if (item.type !== "facet" || item.parent?.documentName !== "Actor") return;
  const effects = resolveFacetDynamicEffects(item, item.parent);
  if (effects) item.updateSource({"system.effects": effects});
});

// Keep the few safe Renown-based native effects synchronized if Renown changes.
Hooks.on("updateActor", async (actor, changes, options, userId) => {
  if (game.user?.id !== userId || actor.type !== "character") return;
  if (foundry.utils.getProperty(changes, "system.werewolf_renown") === undefined) return;
  const updates = [];
  for (const item of actor.items) {
    if (item.type !== "facet") continue;
    if (item.getFlag(MODULE_ID, "mechanics")) continue;
    const effects = resolveFacetDynamicEffects(item, actor);
    if (effects) updates.push({_id: item.id, "system.effects": effects});
  }
  if (updates.length) await actor.updateEmbeddedDocuments("Item", updates);
});

// Warrior's Hide changes Health itself. Recalculate Health boxes when this
// particular native effect is added, removed, or toggled.
async function refreshFacetHealth(item) {
  if (!item?.parent || item.parent.documentName !== "Actor") return;
  if (item.getFlag(MODULE_ID, "mechanics")) return;
  if (getModuleFacetKey(item) !== "wtf-facet-warriors-hide") return;
  if (typeof item.parent.calculateAndSetMaxHealth === "function") {
    await item.parent.calculateAndSetMaxHealth();
  }
}
Hooks.on("createItem", refreshFacetHealth);
Hooks.on("updateItem", refreshFacetHealth);
Hooks.on("deleteItem", refreshFacetHealth);

async function syncExistingActorFacetAutomation() {
  if (!game.user?.isGM) return;
  const files = ["data/wtf-moon-facets.json", "data/wtf-shadow-facets.json", "data/wtf-wolf-facets.json"];
  const sourceByKey = new Map();
  for (const path of files) {
    const entries = (await loadJson(path)).map(auditItem);
    for (const entry of entries) {
      const key = foundry.utils.getProperty(entry, `flags.${MODULE_ID}.key`);
      if (key) sourceByKey.set(key, entry);
    }
  }

  for (const actor of game.actors) {
    const updates = [];
    for (const item of actor.items) {
      if (item.type !== "facet") continue;
      const key = getModuleFacetKey(item);
      const src = sourceByKey.get(key);
      if (!src) continue;
      const update = {
        _id: item.id,
        "system.dicePool": foundry.utils.deepClone(src.system.dicePool),
        "system.cost": foundry.utils.deepClone(src.system.cost),
        [`flags.${MODULE_ID}.dynamicEffects`]: foundry.utils.deepClone(foundry.utils.getProperty(src, `flags.${MODULE_ID}.dynamicEffects`) ?? null),
        [`flags.${MODULE_ID}.automationNote`]: foundry.utils.getProperty(src, `flags.${MODULE_ID}.automationNote`) ?? null,
        [`flags.${MODULE_ID}.mechanics`]: src.flags[MODULE_ID].mechanics,
        [`flags.${MODULE_ID}.contentVersion`]: CONTENT_VERSION
      };
      if (Array.isArray(src.system.effects) && src.system.effects.length) {
        update["system.effects"] = foundry.utils.deepClone(src.system.effects);
        update["system.effectsActive"] = src.system.effectsActive;
        // Resolve any dynamic values against the owning actor.
        const fake = foundry.utils.deepClone(src);
        const dyn = foundry.utils.getProperty(fake, `flags.${MODULE_ID}.dynamicEffects`);
        if (Array.isArray(dyn)) {
          update["system.effects"] = dyn.map(def => ({
            name: def.name,
            value: getActorTraitValue(actor, def.source),
            overFive: def.overFive !== false
          }));
        }
      }
      updates.push(update);
    }
    if (updates.length) {
      await actor.updateEmbeddedDocuments("Item", updates);
      const hide = actor.items.find(i => getModuleFacetKey(i) === "wtf-facet-warriors-hide");
      if (hide && typeof actor.calculateAndSetMaxHealth === "function") await actor.calculateAndSetMaxHealth();
    }
  }
}

