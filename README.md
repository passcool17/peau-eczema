# Peau & Eczéma · soins doux

**Lien : https://passcool17.github.io/peau-eczema/**

Application web mobile (PWA) éducative en français, pour les ados : comprendre l’eczéma (dermatite atopique) et le soulager avec des soins doux et naturels. Même style et même avatar que [Ma peau et son pH](https://passcool17.github.io/peau-ph-ado/), avec des liens entre les deux applis. Pensée pour le Samsung Galaxy S20 FE (412×915), installable, fonctionne hors ligne après la première visite. **Pas un avis médical** : l’avertissement est sur l’accueil et sur chaque grande page.

## État

Version **1.2.4** (1er janv. 2027). HTML, CSS et JavaScript simples, sans étape de build, sans dépendance externe ni CDN. Aucun compte, aucun suivi, aucune voix. Routine, journal, compteur anti-grattage et scores restent dans le navigateur (`localStorage`, clé `eczema.v1`).

## Fonctions

- **Accueil** : présentation, avertissement médical visible, routine du jour, état du suivi, record du quiz, accès aux activités, lien vers Ma peau et son pH.
- **Ça pique ?** : bouton visible sur l’accueil et dans Soulager. Six gestes guidés avec minuteur pour remplacer le grattage : serrer les poings 30 secondes, tapoter ou pincer doucement autour, compresse fraîche, hydrater, occuper les mains, respirer. « J’ai résisté » ajoute une petite victoire (aujourd’hui et au total), avec annulation possible. Le compteur du jour repart à minuit.
- **J’ai une poussée** : bouton sur l’accueil et dans Mon suivi. Plan en 7 étapes : rester calme, compresse fraîche, hydrater, ne pas gratter, vêtements doux, journal, puis signes urgents.
- **Comprendre** : barrière de la peau abîmée, cycle démangeaison-grattage, poussées, déclencheurs courants (savons et parfums, eau chaude, air sec et hiver, laine et synthétiques, transpiration, stress, allergènes), lien vers le pH de la peau. Mots à connaître en feuille du bas. Encadré « Quand consulter ».
- **Soulager** : trempe et scelle (hydrater dans les 3 minutes), bains et douches courts à l’eau tiède, huile de coco vierge (étude chez les enfants), compresses fraîches, pansements humides version simple, vêtements de coton et ongles courts, hiver et humidificateur, lessive, stress et exercice de respiration, sommeil. « Naturel ne veut pas dire doux » (huiles essentielles, vinaigre, citron, bicarbonate, eau chaude, gommages, produits naturels parfumés, régimes sans médecin, savons antibactériens, huile d’olive sur la peau, huile de nigelle, remplacement du traitement prescrit). Test sur l’avant-bras.
- **Traitements naturels : ce que dit la science** (`#/science`, accessible depuis Soulager et Explorer sur l’accueil) : trois onglets, avec 5 soins qui ont des preuves, 11 produits dans « Pas prouvé » et 6 mythes. Chaque fiche a ses sources. Petite activité facultative « Prouvé ? » de 3 fiches, sans enregistrement.
- **Bain d’avoine** : 4 étapes à cocher et minuteur de 10 ou 15 minutes.
- **Mon suivi** : journal quotidien (démangeaisons, rougeurs, sécheresse, sommeil dérangé), déclencheurs possibles, ce que j’ai fait, graphique 14 ou 30 jours avec tableau, pistes formulées avec « semble », export JSON et effacement avec confirmation, compteur anti-grattage compris. Tout reste sur le téléphone.
- **Ma routine du jour** : matin, soir et après le bain ; remise à zéro chaque jour, même si l’appli reste ouverte à minuit.
- **Quiz** : 16 questions avec explication et sources, record gardé. L’ancien record sur 13 questions reste affiché comme tel jusqu’à la fin d’un nouveau quiz, puis il reste indiqué comme ancien record.
- **Quand consulter** : signes à montrer à un médecin et signes urgents (cloques douloureuses, croûtes jaunes, infection possible, eczéma herpétique) ; parler à un adulte de confiance, Info-Santé 811 au Québec, 911 en cas d’urgence, par exemple en cas de difficulté à respirer ou d’enflure du visage ou des lèvres. Les soins doux complètent le traitement d’un médecin, sans le remplacer.
- **Sources** et **À propos** (confidentialité, installation, effacement des données).
- PWA : manifeste, icônes 180, 192, 512 et maskable, service worker manuel versionné (cache `peau-eczema-1.2.4`), mise à jour dès le premier rechargement.
- Balises Open Graph et Twitter Card (`summary_large_image`) avec `og-card.png` 1200×630.

Navigation : les boutons de retour de la page Traitements naturels et de la page Sources suivent l’historique de la navigation. Depuis Sources, le retour ramène à la page et à la fiche consultées.

## Sources

65 sources, toutes vérifiées en ligne (HTTP 200, sans redirection) : American Academy of Dermatology, National Eczema Association, NHS, Association canadienne de dermatologie, Eczema Society of Canada, FDA (eCFR, avoine colloïdale), études PubMed, Medical News Today, NCCIH, PubChem, DermNet, Eczema UK, NICE, Québec.ca. Aucune source Cochrane. Le tableau complet est dans l’appli (#/sources).

## Tests

- `node tests/check.mjs` : contenu, quiz, sources, précache, manifeste, balises de partage, aucun prénom, aucune ressource externe.
- `node tests/e2e.mjs [URL]` : toutes les vues à 412×915, lien d’évitement, journal, routine, minuteur, quiz, respiration, cibles, texte à 200 %, paysage, bureau, hors ligne, axe, console.
- `node tests/midnight.mjs [URL]` : passage de minuit sans recharger.
- `node tests/v110.mjs [URL]` : anti-grattage, compteur, minuit, export et effacement, plan de poussée, signes urgents, sources directes, texte à 200 % par carte, liens autonomes ≥ 44 px, accord du journal.
- `node tests/v120.mjs [URL]` : nouvelle page sur la science, sources de chaque fiche, onglets, activité « Prouvé ? », exemple du 911, cohérence, quiz et anciens records, absence de Cochrane et de prénom, texte à 200 %, cibles, axe, hors ligne.
- Dans `tests/check.mjs` et `tests/v120.mjs` : huile de ricin dans « Pas prouvé », précautions, mythe et liens vers ses sources (ces contrôles échouent sur la 1.2.1, de0ded4).
- `node tests/v121.mjs [URL]` : aucun conseil de frotter, origine de la page Traitements naturels après un détour, retour depuis Sources vers la page consultée, version et cache.
- `node tests/update.mjs [dossier ancienne version]` : mise à jour depuis la 1.2.3 (par défaut) en un rechargement manuel, données conservées.
- `node tests/v123.mjs [URL]` : quercétine dans « Pas prouvé », verdict et deux sources ; onglet « Pas prouvé » ambre, avec icône et nombre de fiches, à 412, 384 et 360 px (ces contrôles échouent sur la 1.2.2, 40dad49).
- `node tests/v124.mjs [URL]` : noms accessibles des onglets conformes au texte visible, axe label-content-name-mismatch, version et cache (ces contrôles échouent sur la 1.2.3, 75dc21b).
- `node tests/sources.mjs` : chaque source répond 200 sans redirection.

## Historique des versions

- **1.2.4** (1er janv. 2027) : nom accessible de l’onglet « Pas prouvé » corrigé pour suivre le texte visible (« 11 Pas prouvé »).
- **1.2.3** (1er janv. 2027) : quercétine ajoutée dans « Pas prouvé », avec deux nouvelles sources ; onglet « Pas prouvé » plus visible, ambre, avec une icône et le nombre de fiches.
- **1.2.2** (1er janv. 2027) : huile de ricin ajoutée dans « Pas prouvé », avec ses risques d’allergie et ses précautions ; mythe sur l’huile de ricin comme remède contre l’eczéma ; deux nouvelles sources.
- **1.2.1** (1er janv. 2027) : conseil de tapoter sans frotter et boutons de retour vers la page d’origine.
- **1.2.0** (1er janv. 2027) : page Traitements naturels, mythes et exemple du 911.

## Prochaines étapes

- Test de la 1.2.4 par le Testeur QA.
- Questionnaire POEM : non inclus, en attente de la réponse de l’Université de Nottingham (Centre of Evidence Based Dermatology).
- Essai sur un vrai S20 FE (installation, vibration).
