# CofD / Werewolf FR — Compendiums

Module WIP pour Foundry VTT 13 et le système `mta` 0.18.0.

## Installation (Foundry VTT)

Dans Foundry VTT, allez dans **Modules complémentaires → Installer un module**, puis collez cette URL de manifest :

```
https://github.com/SlymZCore/cofd-wtf-fr-compendia/releases/latest/download/module.json
```

## v0.5.0 — intégration Hurt Locker

Cette version ajoute quatre compendiums dédiés à *Chronicles of Darkness: Hurt Locker* :

- **FR — Mérites (Hurt Locker)** : 137 entrées, incluant les Mérites généraux, Mérites/Styles de combat, Mérites surnaturels et les micro-gabarits Atariya, Dreamers, Infectés, Plain, Lost Boys et Vampires psychiques.
- **FR — Conditions (Hurt Locker)** : 17 Conditions, comprenant les traumatismes durables, les Conditions des Dreamers/Infectés et les Conditions de l’annexe.
- **FR — Tilts (Hurt Locker)** : 4 Tilts disposant d’un texte complet dans le PDF : Saignement, En feu, Armure percée et Cloué.
- **FR — Équipement (Hurt Locker)** : 117 entrées couvrant armes à distance, armes de mêlée, explosifs, lance-grenades, lance-flammes, armures, accessoires, surveillance, survie, aides/prothèses et Sérum du Delta Protocol.

Les entrées sont organisées dans des dossiers internes aux compendiums et conservent le livre, la page et le nom anglais d’origine dans leurs métadonnées.

### Note sur Hail of Gunfire
Le PDF fourni mentionne **Hail of Gunfire** comme Tilt environnemental dans l’introduction des nouveaux Tilts, mais ne fournit aucun bloc de règles pour ce Tilt dans la section correspondante. Le module ne lui invente donc pas de règles.

### Note sur les revolvers
Les deux lignes de revolvers du tableau des armes à distance du PDF fourni présentent un décalage typographique manifeste. Leur description dans le compendium le signale explicitement au lieu de masquer l’ambiguïté.


## v0.6.0 WIP — fusion Vampire : le Requiem 2e

Le contenu de l’ancienne extension `cofd-vtr-fr-extension` est maintenant intégré directement à ce module principal.

- **FR — Disciplines (Vampire)** : 38 pouvoirs, avec un dossier par Discipline.
- **FR — Atouts (Vampire)** : 64 Atouts, classés par catégorie.
- **FR — États (Vampire)** : 29 États nouveaux après déduplication avec les Conditions déjà présentes dans le module principal.
- États Vampire non réimportés car déjà présents dans Hurt Locker : Distrait, Léthargique, Soumis, Ébranlé.
- Le formatage v0.1.2 des Disciplines, y compris les listes à puces, est conservé.
- Les anciens compendiums `vtr-fr-*` créés par l’extension autonome sont repris et migrés grâce à leurs anciennes clés, afin d’éviter les doublons d’Items.

Après installation de cette version, désactivez l’ancien module `cofd-vtr-fr-extension` s’il est encore installé.


## v0.7.0 WIP — Mage: The Awakening 2e + Demon : La Damnation

- **FR — Sorts (Mage)** : 296 sorts d’exemple, classés par Arcane puis niveau, avec Pratique, Facteur principal, Résistance et Compétences de Rote.
- **FR — Atouts (Mage)** : 43 Atouts propres aux Éveillés, Dormeurs et Somnambules après déduplication des Atouts génériques déjà présents.
- **FR — Accomplissements (Mage)** : 47 Accomplissements, incluant les dix Contresorts, les Utilités mineures, les dix Armures du Mage, Invocation ciblée, les Utilités majeures, Créer une Rote et les cinq Accomplissements complets de l’Héritage L’Onzième Question.
- **FR — États (Mage)** : États propres à Mage, États de Paradoxe et État Familier, sans recopier les États CofD/Vampire déjà présents.
- **FR — Atouts (Demon)** : 7 Atouts spécifiquement démoniaques. Le formatage de Cachette a été reconstruit avec de vraies listes.
- **FR — Encodages (Demon)** : 80 Encodages, classés par catégorie.
- **FR — Exploits (Demon)** : 40 Exploits avec coût d’Éther, action, réserve et résultats de jets.
- **FR — Forme démoniaque (Demon)** : 55 capacités, classées en Modifications, Technologies, Propulsions et Processeurs.
- **FR — États (Demon)** : États démoniaques et États de Couverture, dont Branché, Exposé, Marqué, Pourchassé, Surveillé et Trahi.
- **FR — Gadgets (Demon)** : règles de création des Gadgets encodés/exploités et les sept exemples explicitement fournis par le livre.
- Les équipements ordinaires de Mage et les Atouts génériques réimprimés dans Demon ne sont pas dupliqués lorsqu’ils sont déjà présents dans les compendiums CofD/Hurt Locker.


## v0.8.0 WIP — regroupement des compendiums
- Réduction des compendiums générés à **4 grands compendiums** : **Atouts**, **États/Conditions & Tilts**, **Équipement & Objets**, **Pouvoirs & Capacités**.
- Dans chaque compendium, le premier niveau de dossiers sépare les sources : **Chronicles of Darkness**, **Werewolf**, **Hurt Locker**, **Vampire**, **Mage** et **Demon** selon le contenu disponible.
- Les sous-dossiers existants sont conservés : Disciplines par Discipline, sorts par Arcane/niveau, Accomplissements, Encodages, Forme démoniaque, catégories Hurt Locker, etc.
- Les Dons/Facettes Werewolf conservent un dossier par Don sous leur famille (Lune, Ombre, Loup).
- Les anciens compendiums générés par le module sont supprimés après migration lorsqu'ils ne contiennent aucune entrée étrangère au module, afin de réellement alléger la liste Foundry.
- Si un ancien compendium contient une entrée non gérée par le module, il est conservé par sécurité.


## v0.9.0 WIP — organisation par livre
- Remplacement du regroupement par type de la v0.8 par **un compendium par livre**.
- Compendiums : **Chronicles of Darkness**, **Werewolf : The Forsaken 2e**, **Hurt Locker**, **Vampire : le Requiem 2e**, **Mage : The Awakening 2e**, **Demon : La Damnation**.
- Suppression du préfixe **FR —** dans les noms des compendiums.
- À l’intérieur de chaque compendium : dossiers par type de contenu (Atouts, États & Conditions, Tilts, Équipement, Pouvoirs), avec conservation des sous-catégories propres à chaque livre.
- Les Atouts présents dans le livre de base Chronicles of Darkness sont automatiquement exclus des autres compendiums pour éviter les doublons. Dans les données actuelles, **Lutte (Grappling)** et **Arts martiaux (Martial Arts)** de Hurt Locker sont ainsi omis car déjà présents dans Chronicles of Darkness.
- Migration automatique depuis les anciens compendiums v0.8 et antérieurs ; les compendiums contenant des entrées personnelles non gérées sont conservés par sécurité.


## v0.9.1 WIP — réorganisation depuis la v0.9.0 fournie
- Aucun Item des six compendiums par livre n'est supprimé par la synchronisation : les Items existants sont déplacés/mis à jour et les manquants sont créés.
- Les anciens dossiers gérés par le module ne sont supprimés que lorsqu'ils sont réellement vides.
- Chaque famille de contenu possède son dossier propre : Atouts, Conditions, Tilts, Disciplines, Manifestations, Numina, Rites, Tells, Influences, Encodages, Exploits, Gadgets, etc.
- Mage : `Sorts > Arcane > • / •• / ••• / •••• / •••••`.
- Les Accomplissements de Mage sont rangés par Arcane ou Héritage sans créer de dossier de niveau contenant un seul Item.
- Werewolf : les cinq Aspects du Chasseur sont réunis dans `Atouts > Aspects du Chasseur`; les Dons conservent un dossier par Don contenant ses cinq Facettes; Fétiches et Talens sont séparés.


## v0.9.2 — catégories de base des Atouts
- Tous les Atouts sont désormais rangés sous `Atouts > Mentaux`, `Atouts > Physiques`, `Atouts > Sociaux` ou `Atouts > Surnaturels`.
- Les Atouts de combat de Chronicles of Darkness sont rangés dans **Physiques**, puisqu’on conserve uniquement les quatre catégories demandées.
- Les sous-catégories utiles sont conservées (Styles de combat, micro-gabarits, Éveillés/Dormeurs/Somnambules, Loi carthienne, Serments, etc.).
- Les sous-dossiers qui ne contiendraient qu’un seul Atout après classement sont automatiquement supprimés et l’Atout est remonté dans sa catégorie de base.
- Aucun Item n’est supprimé : seuls les chemins de dossiers changent.

## v0.10.0

Mise à jour pour Foundry VTT 13 et Chronicles of Darkness 2e (`mta`) 0.18.0.

- Vampire : 28 Dévotions, 10 rites de Crúac, 9 miracles thébains, 15 degrés d’Anneaux, 10 Écailles, 36 pouvoirs et Incarnations des Stryges, l’État Distrait du Requiem, des règles de référence, les services et l’équipement. Les pouvoirs vampiriques à catégorie personnalisée apparaissent comme pouvoirs d’effroi si le modèle de Discipline refuse leur catégorie.
- Werewolf : Dons des Purs, rites, Atouts, Numina sombres et Conditions de Shunned by the Moon. The Pack apporte des Atouts et tactiques de meute, cinq Conditions, des rites et fétiches de loge et des notices sur les loges et les totems. Le livre de base apporte également des pouvoirs d’Idigam et les Conditions de grossesse.
- Démon : fiches sur l’Énigme, les Imbrications, les glitchs et les pactes.
- Mage : Tilt environnemental Faible éclairage et fiches de référence.
- Deux compendiums supplémentaires pour Conquering Heroes et Dark Eras Companion avec une sélection des règles de ces suppléments.

La version ajoute 373 fiches, pour 2 046 entrées synchronisées sur un monde neuf. Les fiches de référence sont des Items de consultation. Plusieurs entrées tirées des livres anglais conservent le texte de leur source. Les coûts, jets opposés, actions étendues et effets décrits dans les nouvelles fiches sont à appliquer manuellement lorsqu’ils ne sont pas pris en charge par le système.

Pour mettre à jour une version précédente, remplacez le dossier `cofd-wtf-fr-compendia` sous `Data/modules`, puis ouvrez le monde comme MJ avec la synchronisation automatique activée. L’identifiant du module reste identique.
# Audit des mécaniques — révision 0.10.0-audit.1

La synchronisation ajoute à chaque entrée livrée un relevé de sa réserve, de son coût et de ses effets. Les données sources et les descriptions sont conservées. Les enrichissements sont appliqués à l’import dans les compendiums du monde.

- Les réserves explicites et les règles de famille vérifiables sont configurées dans les champs natifs de `mta`. L’encart **Jet, coût et bonus** affiche les oppositions, les résistances et les seuils trouvés.
- Les coûts fixes structurés sont débitables, avec confirmation, depuis une fiche d’objet possédée. Par exemple, la Matérialisation coûte 3 Essence. La Transe augurale propose le choix entre 1 et 3 Essence. Un coût variable, conditionnel ou accompagné d’une offrande est détaillé dans l’encart. Les sorts utilisent le lanceur natif de `mta`.
- Les bonus chiffrés applicables directement à la fiche utilisent les effets natifs. Par exemple, Réflexes rapides modifie l’Initiative selon son niveau, Résilience modifie la Vigueur selon la Discipline et Peau du guerrier ajuste la Santé selon la Pureté. Les modificateurs qui dépendent d’une cible, d’un type de jet ou d’une phase de jeu apparaissent comme contextuels.
- Une entrée sans donnée explicite pour un champ peut rester classée `unlisted`. L’audit distingue les fiches documentaires, les données déjà prises en charge par `mta` et les cas qui demandent un arbitrage. Les 2 048 entrées des fichiers sources sont contrôlées par le script ci-dessous, avant l’élimination des doublons d’Atouts à l’import.

Avec la synchronisation automatique désactivée, le MJ peut lancer cette macro JavaScript pour actualiser les compendiums du monde.

```js
await game.modules.get("cofd-wtf-fr-compendia").api.synchronize();
```

Le fichier `AUDIT.tsv` reprend le résultat par entrée, avec la page de source lorsqu’elle est renseignée. Il peut être reproduit depuis le dossier Foundry.

```powershell
node Data/modules/cofd-wtf-fr-compendia/scripts/audit-catalog.mjs
node Data/modules/cofd-wtf-fr-compendia/scripts/audit-catalog.mjs --tsv
```

## v0.11.0 — compléments d’audit CofD 2e

Ajout de **80 entrées** manquantes identifiées lors de l’audit complet des PDF *Chronicles of Darkness 2e* (hors *Agazine* HS 0/1 et livres nWoD 1e), pour un total de **2 128 entrées** dans les fichiers sources :

- **Shadow Bestiary** : 20 Fétiches (`data/shadow-bestiary-fetishes.json`) et 1 Numen (`Pollute Essence`, `data/shadow-bestiary-numina.json`).
- **Dark Eras Companion** : 2 Atouts (`Ritual Sorcerer`, `Sorcerous Knowledge`), 5 rites fermés *Parangelía Seth* + le rite de meute `Shackled Lightning` (`data/dark-rites.json`), 9 reliques/*Bane Relics*/*Seba* dont `Celestial Assembly` (`data/dark-relics.json`), la variante Pure de `Siskur-Dah` (`data/dark-conditions.json`) et les 5 pouvoirs de la Discipline `Cachexy` (`data/dark-disciplines.json`).
- **The Pack** : 5 Atouts de Loge (`Lodge Armory`, `Lodge Connections`, `Lodge Lorehouse`, `Lodge Sorcery`, `Lodge Stronghold`), le Fétiche `Predator’s Doom` et le Tilt `Essence Bleed` (`data/pack-tilts.json`).
- **Night Horrors: Shunned by the Moon** : 2 Atouts (`Shadow Occultism`, `Shadow Perception`) et 6 pouvoirs *Bale Hound* (`Channel Darkness`, `Pack Blindness`, `Subvert Power`, `Thy Master’s Pleasure`, `Living Wound`, `Waystone`).
- **Hurt Locker** : 3 Atouts autonomes en français (`Taille d’organisation`, `Discipline de tir`, `Armé jusqu’aux dents`).
- **Chronicles of Darkness Core** : 5 Conditions (`Fragile`, `Instable`, `Ancre`, `Infrastructure`, `Porte de l’Outre-Monde`) et 10 profils de véhicules d’exemple.
- **Vampire : le Requiem 2e** : 3 États de Santé optionnels (`Meurtri`, `Invalide`, `Mourant`).

## v0.12.0 — traduction française intégrale et alignement terminologique

- Traduction française complète des **188 entrées** encore en anglais (réparties sur 24 fichiers : *Shadow Bestiary*, *Dark Eras Companion*, *The Pack*, *Night Horrors: Conquering Heroes*, *Night Horrors: Shunned by the Moon*, pouvoirs d’Idigam et Conditions de grossesse), avec conservation des `originalName`, `key`, sources et métadonnées.
- Nettoyage des paragraphes de lore parasites hérités de l’extraction initiale sur `Roadkiller`, `Glorious Lyre`, `Banshee Howl` et `Uma Suguthkuth`, complétion de la Condition `Encerclé` (*Surrounded*) et correction du nom de dossier `Don de du Sang` → `Don du Sang`.
- Harmonisation de la terminologie officielle française (*Chronicles of Darkness 2e* / Agate RPG) sur l’ensemble des **74 fichiers JSON** (**2 128 entrées**) : `Calme` (au lieu de `Sang-froid`), `Sports` (au lieu de `Athlétisme`), `Animaux` (au lieu de `Dressage`), `Furtivité` (au lieu de `Discrétion` en Compétence) et `Atout`/`Atouts` (au lieu de `Mérite`/`Mérites`).
- Traduction des libellés de dossiers racines dans `scripts/main.js` (`Encodages`, `Exploits`, `Forme démoniaque`).

## v0.13.0 — suppression de l’encart « Jet, coût et bonus » et remplissage natif des Traits

- Retrait complet de l’encart injecté **« Jet, coût et bonus »** sur les fiches d’Item (`scripts/sheet-rules.mjs`). Les hooks de synchronisation automatique des effets natifs sur les acteurs et l’API `spendItemCost` sont conservés.
- Amélioration de `scripts/mechanics.mjs` (`MECHANICS_VERSION = 2`) pour remplir directement les champs natifs de l’onglet **Traits** de `mta` :
  - `system.dicePool` (`attributes`, `value`, `extended` et `comment` incluant les traits personnalisés comme `+ Cachexie`, les oppositions/résistances et les succès requis) ;
  - `system.cost` (coûts fixes, gratuits et variables pour les Disciplines, Facettes et Exploits) ;
  - `system.action`, `system.duration` et `system.withstand` lorsqu’ils sont pris en charge par le type d’Item.

