# Peau & Eczéma · soins doux

**Lien : https://passcool17.github.io/peau-eczema/**

Application web mobile (PWA) éducative en français, pour les ados : comprendre l’eczéma (dermatite atopique) et le soulager avec des soins doux et naturels. Même style et même avatar que [Ma peau et son pH](https://passcool17.github.io/peau-ph-ado/), avec des liens entre les deux applis. Pensée pour le Samsung Galaxy S20 FE (412×915), installable, fonctionne hors ligne après la première visite. **Pas un avis médical** : l’avertissement est sur l’accueil et sur chaque grande page.

## État

Version **1.0.0** (31 déc. 2026). HTML, CSS et JavaScript simples, sans étape de build, sans dépendance externe ni CDN. Aucun compte, aucun suivi, aucune voix. Routine, journal et scores restent dans le navigateur (`localStorage`, clé `eczema.v1`).

## Fonctions

- **Accueil** : présentation, avertissement médical visible, routine du jour, état du suivi, record du quiz, accès aux activités, lien vers Ma peau et son pH.
- **Comprendre** : barrière de la peau abîmée, cycle démangeaison-grattage, poussées, déclencheurs courants (savons et parfums, eau chaude, air sec et hiver, laine et synthétiques, transpiration, stress, allergènes), lien vers le pH de la peau. Mots à connaître en feuille du bas. Encadré « Quand consulter ».
- **Soulager** : trempe et scelle (hydrater dans les 3 minutes), bains et douches courts à l’eau tiède, huile de coco vierge (étude chez les enfants), compresses fraîches, pansements humides version simple, vêtements de coton et ongles courts, hiver et humidificateur, lessive, stress et exercice de respiration, sommeil. « Naturel ne veut pas dire doux » (huiles essentielles, vinaigre, citron, bicarbonate, eau chaude, gommages, produits naturels parfumés, régimes sans médecin, savons antibactériens). Test sur l’avant-bras.
- **Bain d’avoine** : 4 étapes à cocher et minuteur de 10 ou 15 minutes.
- **Mon suivi** : journal quotidien (démangeaisons, rougeurs, sécheresse, sommeil dérangé), déclencheurs possibles, ce que j’ai fait, graphique 14 ou 30 jours avec tableau, pistes formulées avec « semble », export JSON et effacement avec confirmation. Tout reste sur le téléphone.
- **Ma routine du jour** : matin, soir et après le bain ; remise à zéro chaque jour, même si l’appli reste ouverte à minuit.
- **Quiz** : 13 questions avec explication et sources, record gardé.
- **Quand consulter** : signes à montrer à un médecin et signes urgents (infection possible, eczéma herpétique). Les soins doux complètent le traitement d’un médecin, sans le remplacer.
- **Sources** et **À propos** (confidentialité, installation, effacement des données).
- PWA : manifeste, icônes 180, 192, 512 et maskable, service worker manuel versionné (cache `peau-eczema-1.0.0`), mise à jour dès le premier rechargement.
- Balises Open Graph et Twitter Card (`summary_large_image`) avec `og-card.png` 1200×630.

## Sources

31 sources, toutes vérifiées en ligne (HTTP 200, sans redirection) : American Academy of Dermatology (12), National Eczema Association (3), NHS, Association canadienne de dermatologie, Eczema Society of Canada (3), FDA (eCFR, avoine colloïdale), études PubMed (huile de coco vierge Evangelista 2014, avoine colloïdale, vinaigre de cidre), NCCIH (arbre à thé), PubChem (bicarbonate), DermNet. Aucune source Cochrane. Le tableau complet est dans l’appli (#/sources).

## Tests

- `node tests/check.mjs` : contenu, quiz, sources, précache, manifeste, balises de partage, aucun prénom, aucune ressource externe.
- `node tests/e2e.mjs [URL]` : toutes les vues à 412×915, lien d’évitement, journal, routine, minuteur, quiz, respiration, cibles, texte à 200 %, paysage, bureau, hors ligne, axe, console.
- `node tests/midnight.mjs [URL]` : passage de minuit sans recharger.
- `node tests/sources.mjs` : chaque source répond 200 sans redirection.

## Prochaines étapes

- Test complet par le Testeur QA.
- Essai sur un vrai S20 FE (installation, vibration).
