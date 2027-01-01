// Contenu de « Peau & Eczéma · soins doux ». Chaque bloc renvoie à ses sources (ids de SOURCES).
export const VERSION = '1.1.0';
export const OTHER_APP = 'https://passcool17.github.io/peau-ph-ado/';

const pm = (id) => 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=' + id + '&rettype=abstract&retmode=text';
const AAD = 'American Academy of Dermatology';
const NEA = 'National Eczema Association';
const ESC = 'Eczema Society of Canada (Société canadienne de l’eczéma)';

export const SOURCES = [
  { id: 'aad-adtx', title: 'Eczema types: Atopic dermatitis diagnosis and treatment', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/types/atopic-dermatitis/treatment' },
  { id: 'aad-home', title: 'Home remedies: What can relieve itchy eczema?', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/itch-relief/home-remedies' },
  { id: 'aad-winter', title: 'In winter, will my child need different eczema skin care?', org: AAD + ' (contenu contrôlé par la National Eczema Association)', year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/itch-relief/winter-care' },
  { id: 'aad-derms', title: 'How do dermatologists control eczema?', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/treating/derms-control' },
  { id: 'aad-moist', title: 'How to reduce eczema flares with moisturizer', org: AAD, year: '2022', url: 'https://www.aad.org/public/diseases/eczema/insider/moisturizer-reduce-flares' },
  { id: 'aad-body', title: 'How can I find eczema triggers on my child’s body?', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/triggers/body' },
  { id: 'aad-prod', title: 'How can I find eczema friendly products?', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/triggers/friendly-products' },
  { id: 'aad-indoor', title: 'How can I find indoor eczema triggers?', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/triggers/indoor' },
  { id: 'aad-stress', title: 'Stress: Is it a common eczema trigger?', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/triggers/stress' },
  { id: 'aad-sports', title: 'Eczema triggers: How to avoid them while playing sports', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/triggers/sports' },
  { id: 'aad-food', title: 'Can food fix eczema?', org: AAD, year: 's. d.', url: 'https://www.aad.org/public/diseases/eczema/childhood/treating/food-fix' },
  { id: 'aad-weep', title: 'How to manage wet or weeping eczema', org: AAD, year: '2025', url: 'https://www.aad.org/public/diseases/eczema/insider/weeping-eczema' },
  { id: 'nea-wet', title: 'Wet Wrap Therapy for Eczema', org: NEA, year: 's. d.', url: 'https://nationaleczema.org/treatments/wet-wrap-therapy/' },
  { id: 'nea-winter', title: 'Eczema Winter Wellness Guide', org: NEA, year: 's. d.', url: 'https://nationaleczema.org/eczema-winter-wellness-guide/' },
  { id: 'nea-ecz', title: 'Eczema: Symptoms, causes, types & treatment', org: NEA, year: 's. d.', url: 'https://nationaleczema.org/eczema/' },
  { id: 'nhs', title: 'Atopic eczema', org: 'NHS (Royaume-Uni)', year: 's. d.', url: 'https://www.nhs.uk/conditions/atopic-eczema/' },
  { id: 'cda', title: 'Eczema', org: 'Association canadienne de dermatologie', year: 's. d.', url: 'https://dermatology.ca/public-patients/diseases-conditions/skin-conditions/eczema/' },
  { id: 'esc-about', title: 'About Eczema', org: ESC, year: '2025', url: 'https://eczemahelp.ca/about-eczema/' },
  { id: 'esc-treat', title: 'Treating Atopic Dermatitis', org: ESC, year: 's. d.', url: 'https://eczemahelp.ca/about-eczema/treating-atopic-dermatitis/' },
  { id: 'esc-cope', title: 'Coping With Eczema', org: ESC, year: 's. d.', url: 'https://eczemahelp.ca/eczema-resources/coping-and-management/' },
  { id: 'vco', title: 'The effect of topical virgin coconut oil on SCORAD index, transepidermal water loss, and skin capacitance in mild to moderate pediatric atopic dermatitis (Evangelista et coll.)', org: 'International Journal of Dermatology', year: '2014', url: pm(24320105), note: 'Résumé PubMed (PMID 24320105)' },
  { id: 'fda-oat', title: '21 CFR 347.10 : Skin protectant active ingredients (colloidal oatmeal)', org: 'Food and Drug Administration (États-Unis), eCFR', year: 's. d.', url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-D/part-347/subpart-B/section-347.10' },
  { id: 'oat-jdd', title: 'Colloidal Oatmeal (Avena Sativa) Improves Skin Barrier Through Multi-Therapy Activity (Ilnytska et coll.)', org: 'Journal of Drugs in Dermatology', year: '2016', url: pm(27272074), note: 'Résumé PubMed (PMID 27272074)' },
  { id: 'aad-infect', title: '4 infection fighters to avoid if your child has eczema', org: AAD, year: '2021', url: 'https://www.aad.org/public/diseases/eczema/childhood/treating/infection-fighters' },
  { id: 'aad-test', title: 'How to test skin care products', org: AAD, year: '2021', url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products' },
  { id: 'teatree', title: 'Tea Tree Oil: Usefulness and Safety', org: 'NCCIH, National Institutes of Health (États-Unis)', year: '2025', url: 'https://www.nccih.nih.gov/health/tea-tree-oil' },
  { id: 'acv', title: 'Chemical burn from topical apple cider vinegar (Bunick et coll.)', org: 'Journal of the American Academy of Dermatology', year: '2012', url: pm(22980269), note: 'Résumé PubMed (PMID 22980269)' },
  { id: 'acv2', title: 'Apple cider vinegar soaks [0.5%] as a treatment for atopic dermatitis do not improve skin barrier integrity (Luu et coll.)', org: 'Pediatric Dermatology', year: '2019', url: pm(31328306), note: 'Résumé PubMed (PMID 31328306)' },
  { id: 'bicarb', title: 'Sodium Bicarbonate (CID 516892)', org: 'PubChem, National Library of Medicine (États-Unis)', year: 's. d.', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/516892' },
  { id: 'photo', title: 'Phytophotodermatitis', org: 'DermNet', year: '2023', url: 'https://dermnetnz.org/topics/phytophotodermatitis' },
  { id: 'fragrance', title: 'Fragrance allergy', org: 'DermNet', year: '2023', url: 'https://dermnetnz.org/topics/fragrance-allergy' },
  { id: 'nea-itch', title: 'Ways to Relieve Itch from Eczema', org: NEA, year: 's. d.', url: 'https://nationaleczema.org/eczema-management/itchy-skin/' },
  { id: 'nea-hands', title: '5 Kid-Approved Tips to Avoid Scratching Eczema in Class', org: NEA, year: '2022', url: 'https://nationaleczema.org/blog/kids-scratching-school/' },
  { id: 'uk-itch', title: 'Itching and scratching: How to control eczema-related itching', org: 'Eczema UK (Royaume-Uni)', year: '2025', url: 'https://www.eczema.org.uk/assets/booklets/eczema_itch%26scrach-january2025-(1).pdf', note: 'PDF' },
  { id: 'nhs-breath', title: 'Breathing exercises for stress', org: 'NHS (Royaume-Uni)', year: '2026', url: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/' },
  { id: 'derm-herp', title: 'Eczema herpeticum', org: 'DermNet', year: '2026', url: 'https://dermnetnz.org/topics/eczema-herpeticum' },
  { id: 'qc-811', title: 'Info-Santé 811', org: 'Gouvernement du Québec (Québec.ca)', year: 's. d.', url: 'https://www.quebec.ca/sante/trouver-une-ressource/info-sante-811' },
];

// ---------- Comprendre ----------
export const UNDERSTAND = [
  { id: 'barriere', icon: 'shield', title: 'Une barrière de peau abîmée', blocks: [
    { type: 'p', text: 'La peau a une barrière naturelle qui garde l’eau à l’intérieur et bloque ce qui irrite. Avec l’eczéma (le plus souvent la dermatite atopique), cette barrière ne fonctionne pas bien : la peau perd son eau, devient sèche, rugueuse et sensible aux irritants.' },
    { type: 'p', text: 'L’eczéma crée de petites fissures dans la peau, qui perd alors son eau rapidement. C’est pour ça qu’une peau avec de l’eczéma est si sèche.' },
    { type: 'callout', text: 'Boire beaucoup d’eau n’hydrate pas la peau : c’est un mythe. Ce qui aide, c’est d’appliquer souvent une crème hydratante.' },
    { type: 'p', text: 'L’eczéma n’est pas contagieux : on ne peut pas l’attraper ni le donner. Il ne se guérit pas, mais on peut le contrôler.' },
  ], src: ['esc-treat', 'aad-moist', 'nhs', 'cda'] },
  { id: 'cycle', icon: 'rotate', title: 'Le cycle démangeaison-grattage', blocks: [
    { type: 'steps', items: ['Quelque chose irrite la peau.', 'La peau pique : ça démange.', 'On se gratte, parfois sans s’en rendre compte.', 'Le grattage abîme la peau, qui devient plus rouge et plus enflammée.', 'Ça démange encore plus… et le cycle recommence.'] },
    { type: 'p', text: 'Se gratter peut aggraver l’eczéma. Si ça pique, essaie plutôt de frotter doucement la zone avec ton doigt, ou pose une compresse fraîche.' },
    { type: 'p', text: 'Dire à quelqu’un « arrête de te gratter » marche rarement : l’eczéma démange vraiment beaucoup. Une distraction (une activité, un jeu) aide souvent mieux.' },
    { type: 'p', text: 'Pour les ados : tu peux tapoter doucement la peau juste à côté de la zone qui pique. Ça semble bizarre, mais ça peut calmer la démangeaison.' },
  ], src: ['esc-about', 'nhs', 'aad-home'] },
  { id: 'poussees', icon: 'flame', title: 'Les poussées', blocks: [
    { type: 'p', text: 'L’eczéma va et vient. Une poussée, c’est une période où les symptômes s’aggravent. Elle peut durer plusieurs jours ou même plusieurs semaines.' },
    { type: 'p', text: 'Parfois, une poussée arrive sans déclencheur visible, même quand on évite ses déclencheurs et qu’on prend bien soin de sa peau. Ce n’est pas ta faute.' },
    { type: 'p', text: 'L’eczéma peut apparaître à différents endroits. Il est souvent dans le pli des coudes, derrière les genoux, sur les mains, le cou et le visage.' },
  ], src: ['nea-ecz', 'esc-about', 'cda', 'nhs'] },
  { id: 'declencheurs', icon: 'search', title: 'Les déclencheurs courants', blocks: [
    { type: 'p', text: 'Un déclencheur, c’est tout ce qui provoque une poussée ou l’aggrave. Chaque personne a ses propres déclencheurs, et certaines n’en trouvent pas de précis.' },
    { type: 'list', items: [
      ['Savons et parfums', 'Les savons en barre peuvent assécher et irriter. Les parfums, y compris les parfums naturels et les huiles essentielles, font partie des déclencheurs courants.'],
      ['Eau chaude', 'L’eau très chaude (ou très froide) est à éviter. Choisis une eau tiède.'],
      ['Air sec et hiver', 'L’air sec, le froid et le chauffage assèchent la peau. En hiver, beaucoup de personnes ont plus de démangeaisons et de poussées.', ['aad-winter', 'nea-winter']],
      ['Laine et tissus synthétiques', 'La laine et les fibres synthétiques comme le polyester ou l’acrylique peuvent irriter. Le coton est plus doux.'],
      ['Transpiration et chaleur', 'La sueur et le fait d’avoir trop chaud sont des déclencheurs courants.'],
      ['Stress', 'Le stress devient souvent un déclencheur vers la préadolescence et l’adolescence.'],
      ['Allergènes', 'La poussière, les acariens, les poils d’animaux, la fumée ou le pollen peuvent aggraver l’eczéma.'],
    ] },
    { type: 'p', text: 'Pour trouver tes déclencheurs, observe et note : ton eczéma empire-t-il avec tel chandail, en hiver, les jours de ménage, avec un parfum ? Le journal de Mon suivi peut t’aider.' },
  ], src: ['aad-adtx', 'aad-prod', 'cda', 'nea-winter', 'aad-winter', 'aad-body', 'aad-stress', 'nhs', 'esc-about'] },
  { id: 'ph', icon: 'droplet', title: 'Et le pH de la peau ?', blocks: [
    { type: 'p', text: 'La surface de la peau est légèrement acide. Les savons classiques sont plutôt basiques et peuvent perturber cet équilibre. Pour l’eczéma, les dermatologues conseillent un nettoyant doux, sans parfum.' },
    { type: 'link', href: OTHER_APP + '#/apprendre/ph', text: 'Découvrir le pH de la peau dans « Ma peau et son pH »' },
  ], src: ['aad-prod'] },
];

export const WORDS = {
  barriere: ['Barrière de la peau', 'La couche extérieure de la peau qui garde l’eau et protège contre ce qui irrite.'],
  poussee: ['Poussée', 'Une période où l’eczéma s’aggrave.'],
  declencheur: ['Déclencheur', 'Ce qui provoque une poussée ou l’aggrave, comme un savon, le froid ou le stress.'],
  emollient: ['Émollient', 'Un produit hydratant (crème, lotion, onguent) qu’on applique sur la peau.'],
  onguent: ['Onguent', 'Un hydratant très épais et gras, qui retient mieux l’eau dans la peau qu’une crème ou une lotion.'],
  colloidal: ['Avoine colloïdale', 'De l’avoine moulue très finement, utilisée dans le bain pour calmer la peau sèche et qui démange.'],
  'sans-parfum': ['Sans parfum', '« Sans parfum » veut dire qu’il n’y a aucun parfum. « Non parfumé » peut vouloir dire qu’un parfum a été masqué.'],
};
export const WORD_SRC = {
  barriere: { src: ['esc-treat', 'cda'], href: '#/comprendre/barriere', section: 'Une barrière de peau abîmée' },
  poussee: { src: ['nea-ecz', 'esc-about'], href: '#/comprendre/poussees', section: 'Les poussées' },
  declencheur: { src: ['aad-adtx', 'esc-about'], href: '#/comprendre/declencheurs', section: 'Les déclencheurs courants' },
  emollient: { src: ['nhs'], href: '#/soulager/trempe', section: 'Hydrater : « trempe et scelle »' },
  onguent: { src: ['aad-winter', 'aad-home'], href: '#/soulager/trempe', section: 'Hydrater : « trempe et scelle »' },
  colloidal: { src: ['aad-home', 'oat-jdd'], href: '#/avoine', section: 'Bain d’avoine' },
  'sans-parfum': { src: ['aad-prod'], href: '#/soulager/eviter', section: 'Naturel ne veut pas dire doux' },
};

// ---------- Soulager ----------
export const SOOTHE = [
  { id: 'trempe', icon: 'droplets', title: 'Hydrater : « trempe et scelle »', blocks: [
    { type: 'p', text: 'Garder la peau hydratée est la première défense contre l’eczéma. Un hydratant doux, sans parfum, appliqué tout de suite après le bain, fait partie des meilleurs soins pour une peau sèche qui démange.' },
    { type: 'steps', items: [
      'Prends un bain ou une douche courte, de 5 à 10 minutes, à l’eau tiède (pas chaude).',
      'Utilise un nettoyant doux, sans parfum, si tu en as besoin. Pas de savon en barre ni de bain moussant.',
      'Tamponne doucement avec une serviette. Laisse la peau un peu humide.',
      'Mets ton traitement prescrit sur les zones d’eczéma, si un médecin t’en a donné un.',
      'Dans les 3 minutes, applique une bonne couche d’hydratant sur le reste de la peau.',
    ] },
    { type: 'p', text: 'Choisis une crème épaisse ou un onguent, sans parfum. Un onguent retient mieux l’eau dans la peau. La gelée de pétrole (vaseline) est un bon choix pour les zones très sèches ou qui démangent beaucoup.' },
    { type: 'p', text: 'Hydrate souvent, au moins 2 fois par jour, et continue même quand ta peau va mieux. Hydrate aussi après t’être lavé les mains, et avant de dormir.' },
    { type: 'callout', text: 'Ne mets pas tes doigts dans un pot d’hydratant : utilise une spatule propre ou une pompe, pour ne pas contaminer le pot.' },
  ], src: ['esc-treat', 'nea-wet', 'aad-home', 'aad-winter', 'aad-moist', 'nea-winter', 'nhs', 'aad-prod'] },
  { id: 'bain', icon: 'wash', title: 'Bains et douches courts, à l’eau tiède', blocks: [
    { type: 'p', text: 'Un bain ou une douche par jour, c’est raisonnable. Il faut qu’il soit court (5 à 10 minutes), à l’eau tiède, sans rien ajouter comme du savon ou du bain moussant.' },
    { type: 'p', text: 'L’hiver, une douche chaude peut faire du bien sur le coup, mais l’eau chaude assèche la peau et peut aggraver l’eczéma.' },
    { type: 'p', text: 'Après le sport, une douche rapide à l’eau tiède enlève la sueur. Tamponne ensuite la peau et mets ton hydratant.' },
  ], src: ['esc-treat', 'nea-winter', 'aad-sports', 'aad-prod'] },
  { id: 'coco', icon: 'leaf', title: 'Huile de coco vierge', blocks: [
    { type: 'p', text: 'Dans une étude menée auprès de 117 enfants ayant un eczéma léger à modéré, l’huile de coco vierge appliquée sur la peau pendant 8 semaines a donné de meilleurs résultats que l’huile minérale : le score de gravité a baissé de 68 % en moyenne, contre 38 %.' },
    { type: 'p', text: 'C’est une seule étude, chez des enfants. L’huile de coco peut donc être une option, mais elle ne remplace pas l’hydratant ni le traitement conseillés par un médecin.' },
    { type: 'callout', text: 'Fais d’abord le test sur l’avant-bras (voir plus bas). Arrête si ta peau devient rouge, pique ou démange.' },
  ], src: ['vco', 'aad-test'] },
  { id: 'compresses', icon: 'towel', title: 'Compresses fraîches', blocks: [
    { type: 'steps', items: [
      'Trempe une serviette ou une débarbouillette propre dans de l’eau fraîche.',
      'Tords-la pour qu’elle reste humide.',
      'Pose-la sur la peau qui démange.',
      'Quand tu l’enlèves, mets ton hydratant sur la zone.',
    ] },
    { type: 'p', text: 'Une compresse fraîche, ou un bain ou une douche frais, peut aider à calmer la démangeaison.' },
  ], src: ['aad-home', 'esc-cope'] },
  { id: 'wetwrap', icon: 'layers', title: 'Les pansements humides (wet wraps), version simple', blocks: [
    { type: 'p', text: 'Les pansements humides servent surtout pendant les poussées fortes, quand la douleur ou la démangeaison est intense. Demande d’abord à ton médecin si c’est une bonne idée pour toi.' },
    { type: 'steps', items: [
      'Fais d’abord « trempe et scelle » : bain tiède, puis hydratant (et ton traitement, s’il y en a un).',
      'Mouille un vêtement ou un linge de coton propre, puis essore-le pour qu’il soit juste humide.',
      'Pose cette couche humide sur la zone d’eczéma.',
      'Mets une couche sèche par-dessus, puis un pyjama ample.',
      'Laisse en place quelques heures ou la nuit, puis enlève tout et remets de l’hydratant.',
    ] },
    { type: 'callout', text: 'Trop de pansements humides peut irriter les pores de la peau (folliculite : des petits boutons). Si ça arrive, arrête et parles-en à ton médecin.' },
  ], src: ['nea-wet', 'aad-adtx', 'aad-weep'] },
  { id: 'vetements', icon: 'shirt', title: 'Vêtements doux et ongles courts', blocks: [
    { type: 'p', text: 'Porte des vêtements amples en coton. Évite la laine et les fibres synthétiques comme le polyester directement sur la peau. Coupe les étiquettes.' },
    { type: 'p', text: 'Garde tes ongles courts et lisses pour moins abîmer ta peau quand tu te grattes. La nuit, des gants de coton peuvent aider.' },
    { type: 'p', text: 'Quand la peau est couverte, on a tendance à moins se gratter. Des manches longues en coton peuvent donc aider.' },
    { type: 'p', text: 'Évite d’avoir trop chaud : habille-toi en couches que tu peux enlever.' },
  ], src: ['aad-body', 'aad-winter', 'nhs', 'esc-cope', 'aad-home', 'aad-weep', 'cda'] },
  { id: 'hiver', icon: 'snow', title: 'L’hiver et l’humidificateur', blocks: [
    { type: 'p', text: 'En hiver, l’air sec, le froid et le chauffage peuvent irriter la peau. Hydrate plus souvent.' },
    { type: 'p', text: 'Si l’air de la maison semble sec, un humidificateur peut aider. Garde une température confortable et reste loin des calorifères et des bouches de chauffage.' },
    { type: 'p', text: 'Dehors, couvre ta peau et porte des mitaines ou des gants, idéalement en coton ou avec une doublure de coton. En rentrant, enlève tout de suite les vêtements mouillés.' },
  ], src: ['aad-winter', 'aad-indoor', 'nea-winter'] },
  { id: 'lessive', icon: 'wash', title: 'La lessive', blocks: [
    { type: 'p', text: 'Lave tes vêtements et tes draps avec un détergent doux, sans parfum, sans javellisant ni assouplissant.' },
    { type: 'p', text: 'Fais un double rinçage pour enlever les restes de détergent. Choisis du coton pour les draps et les serviettes.' },
  ], src: ['cda', 'aad-prod', 'aad-body'] },
  { id: 'stress', icon: 'wind', title: 'Le stress et la respiration', blocks: [
    { type: 'p', text: 'Le stress peut déclencher des poussées et rendre la peau plus sensible aux démangeaisons. Apprendre à gérer son stress peut aider à avoir moins de poussées.' },
    { type: 'p', text: 'Essaie des activités qui te détendent : marcher, méditer, cuisiner, faire de l’exercice. Parler à quelqu’un en qui tu as confiance aide aussi.' },
    { type: 'breath', text: 'Petit exercice pour te détendre : inspire doucement par le nez en comptant jusqu’à 5, puis expire doucement par la bouche en comptant jusqu’à 5, sans forcer. Ce guide t’accompagne pendant 5 respirations.' },
  ], src: ['aad-stress', 'aad-home', 'esc-cope', 'cda', 'nhs-breath'] },
  { id: 'sommeil', icon: 'moon', title: 'Le sommeil', blocks: [
    { type: 'p', text: 'Les démangeaisons peuvent nuire au sommeil. Le soir : hydrate ta peau avant de dormir, garde tes ongles courts, et pense aux gants de coton si tu te grattes la nuit.' },
    { type: 'p', text: 'Évite trop de couvertures pour ne pas avoir chaud. Si l’eczéma t’empêche souvent de dormir, parles-en à un médecin.' },
  ], src: ['aad-winter', 'aad-weep', 'aad-body', 'nea-ecz'] },
];

export const OAT = {
  title: 'Bain d’avoine',
  intro: 'Ajouter de l’avoine colloïdale au bain peut aider à soulager la peau sèche et qui démange.',
  ingredients: ['De l’avoine colloïdale (vendue pour le bain)', 'De l’eau tiède, qui coule dans le bain'],
  safety: ['Ne mange pas l’avoine moulue finement.', 'L’avoine rend le bain très glissant : fais attention de ne pas glisser ou tomber. Demande à un adulte si tu veux.'],
  steps: [
    { title: 'Prépare le bain', text: 'Fais couler un bain d’eau tiède, pas chaude. Ajoute l’avoine colloïdale dans l’eau qui coule et mélange avec la main.' },
    { title: 'Trempe-toi', text: 'Reste dans le bain de 10 à 15 minutes. Tu peux démarrer le minuteur.', timer: true },
    { title: 'Sors et tamponne', text: 'Sèche-toi doucement en tamponnant, et laisse assez d’eau sur la peau pour qu’elle reste humide.' },
    { title: 'Hydrate dans les 3 minutes', text: 'Applique ton hydratant dans les 3 minutes après le bain, sur la peau encore humide.' },
  ],
  src: ['aad-home', 'fda-oat', 'oat-jdd'],
};

export const AVOID = [
  ['Huiles essentielles, dont l’arbre à thé', 'Même « naturelles », elles comptent parmi les déclencheurs : parfums naturels et huiles essentielles. L’huile d’arbre à thé peut irriter la peau et causer des allergies.', ['cda', 'teatree']],
  ['Vinaigre de cidre non dilué', 'Appliqué sur la peau, il a déjà causé des brûlures chimiques. Des bains dilués à 0,5 % n’ont pas amélioré la barrière de la peau.', ['acv', 'acv2']],
  ['Citron', 'Le jus de citron est très acide, et le contact avec certains agrumes suivi du soleil peut causer une réaction de la peau.', ['photo']],
  ['Pâtes de bicarbonate de soude', 'Le bicarbonate est basique : en pâte, il peut irriter une peau déjà fragile.', ['bicarb']],
  ['Eau chaude', 'L’eau chaude assèche la peau et peut aggraver l’eczéma.', ['nea-winter', 'cda']],
  ['Gommages et frottements', 'Frotter peut déclencher l’eczéma. Tamponne, ne frotte pas.', ['aad-body', 'nea-wet']],
  ['Produits « naturels » parfumés', '« Naturel » ne veut pas dire doux. Choisis « sans parfum » plutôt que « non parfumé ».', ['cda', 'aad-prod', 'fragrance']],
  ['Régimes d’éviction sans médecin', 'Enlever des aliments ou des groupes d’aliments longtemps, sans avis médical, n’est pas recommandé et peut faire plus de mal que de bien.', ['esc-about', 'aad-food']],
  ['Savons antibactériens et antiseptiques', 'Les dermatologues conseillent souvent d’éviter les savons antibactériens et les antiseptiques sur la peau : ils peuvent aggraver l’eczéma.', ['aad-infect']],
];

export const PATCH = {
  title: 'Le test sur l’avant-bras',
  steps: ['Mets une petite quantité du produit à l’intérieur de ton avant-bras.', 'Laisse agir et observe pendant 24 à 48 heures.', 'Si la peau devient rouge, pique, brûle ou démange, n’utilise pas ce produit.', 'Fais ce test avant d’essayer un nouveau produit, même naturel.'],
  src: ['aad-test'],
};

export const CONSULT = {
  title: 'Quand consulter',
  doctor: ['Ton eczéma dure, s’étend ou revient souvent.', 'Les soins ne t’aident pas.', 'Tu perds du sommeil à cause des démangeaisons.', 'Tu as besoin d’aide pour trouver tes déclencheurs.'],
  urgent: ['Tu as des cloques douloureuses (ta peau te fait mal).', 'Tu vois des croûtes jaunes, ta peau suinte ou tu as des boutons remplis de pus.', 'Ta peau est enflée ou chaude.', 'Ton eczéma empire soudainement ou s’agrandit.', 'Tu as de la fièvre ou tu te sens malade.'],
  urgentNote: 'Ce sont peut-être des signes d’infection, ou d’un problème plus grave appelé eczéma herpétique. Consulte rapidement un médecin.',
  treatment: 'Un médecin peut prescrire des traitements, comme une crème à la cortisone. Les soins doux et naturels complètent ces traitements : ils ne les remplacent pas. Suis le plan de ton médecin.',
  help: 'Parles-en à un adulte de confiance.',
  helpMore: 'Montre-lui ta peau : un parent, un proche, un enseignant ou un autre adulte en qui tu as confiance.',
  info: 'Au Québec, si tu ne sais pas quoi faire, tu peux appeler Info-Santé 811, option 1. Des infirmières et infirmiers répondent jour et nuit.',
  emergency: 'Si tu as un problème grave ou urgent, appelle le 911 ou va à l’urgence.',
  src: ['nhs', 'aad-derms', 'esc-treat', 'cda', 'derm-herp', 'aad-weep', 'qc-811'],
};

// ---------- Routine ----------
export const ROUTINE = {
  matin: [
    { id: 'm-hyd', text: 'J’hydrate ma peau avec une crème ou un onguent sans parfum' },
    { id: 'm-coton', text: 'Je porte des vêtements doux en coton' },
    { id: 'm-ongles', text: 'Je vérifie que mes ongles sont courts' },
  ],
  soir: [
    { id: 's-hyd', text: 'J’hydrate ma peau avant de dormir' },
    { id: 's-chaud', text: 'J’évite d’avoir trop chaud sous les couvertures' },
    { id: 's-gants', text: 'Si je me gratte la nuit, je pense aux gants de coton', optional: true },
  ],
  bain: [
    { id: 'b-tiede', text: 'Bain ou douche court, à l’eau tiède' },
    { id: 'b-tampon', text: 'Je tamponne et je laisse la peau un peu humide' },
    { id: 'b-3min', text: 'J’hydrate dans les 3 minutes' },
  ],
};

// ---------- Mon suivi ----------
export const J_METRICS = [
  ['d', 'Démangeaisons', 'rose'],
  ['r', 'Rougeurs', 'peach'],
  ['s', 'Sécheresse', 'sky'],
  ['z', 'Sommeil dérangé', 'lilac'],
];
export const J_LEVELS = ['Aucune', 'Un peu', 'Moyen', 'Beaucoup'];
// Accord selon le genre de chaque ligne du journal.
export const J_NONE = { d: 'Aucune', r: 'Aucune', s: 'Aucune' };
export const J_SLEEP = ['Bien dormi', 'Un peu dérangé', 'Moyennement', 'Très dérangé'];
export const J_TRIGGERS = [
  ['savon', 'Savon ou parfum'], ['chaud', 'Eau chaude'], ['sec', 'Air sec ou froid'], ['laine', 'Laine ou synthétique'],
  ['sueur', 'Transpiration'], ['stress', 'Stress'], ['allerg', 'Poussière ou animal'], ['piscine', 'Piscine'], ['nouveau', 'Nouveau produit'],
];
export const J_DID = [
  ['hydrate', 'Hydraté dans les 3 minutes'], ['avoine', 'Bain d’avoine'], ['coco', 'Huile de coco'], ['compresse', 'Compresse fraîche'],
  ['coton', 'Vêtements de coton'], ['ongles', 'Ongles courts'], ['humid', 'Humidificateur'], ['respire', 'Respiration ou détente'], ['traitement', 'Traitement prescrit'],
];

// ---------- Quiz ----------
export const QUIZ = [
  { q: 'Pourquoi la peau avec de l’eczéma est-elle souvent sèche ?', a: ['Parce qu’on ne boit pas assez d’eau', 'Parce que sa barrière laisse l’eau s’échapper', 'Parce qu’elle produit trop de gras'], c: 1, why: 'La barrière de la peau ne fonctionne pas bien : la peau perd son eau et devient sèche.', src: ['esc-treat', 'aad-moist'] },
  { q: 'Dans quel délai faut-il hydrater la peau après le bain ?', a: ['Dans les 3 minutes', 'Après 30 minutes', 'Le lendemain'], c: 0, why: 'Applique ton hydratant dans les 3 minutes après le bain, sur la peau encore un peu humide.', src: ['aad-home', 'nea-wet'] },
  { q: 'Quelle eau choisir pour le bain ou la douche ?', a: ['Très chaude', 'Tiède', 'Glacée'], c: 1, why: 'Une eau tiède. L’eau chaude assèche la peau et peut aggraver l’eczéma.', src: ['esc-treat', 'nea-winter'] },
  { q: 'Combien de temps devrait durer un bain ou une douche ?', a: ['5 à 10 minutes', '20 à 30 minutes', 'Plus de 30 minutes'], c: 0, why: 'Un bain ou une douche court, de 5 à 10 minutes, est raisonnable.', src: ['esc-treat', 'nea-wet'] },
  { q: 'Quand la peau démange beaucoup, quel hydratant soulage le mieux ?', a: ['Une lotion légère', 'Un onguent épais comme la gelée de pétrole', 'Un produit parfumé'], c: 1, why: 'Quand la peau démange beaucoup, un onguent comme la gelée de pétrole soulage plus qu’une crème ou une lotion.', src: ['aad-home'] },
  { q: 'Combien de temps reste-t-on dans un bain d’avoine colloïdale ?', a: ['1 à 2 minutes', '10 à 15 minutes', '1 heure'], c: 1, why: 'Les dermatologues conseillent de tremper 10 à 15 minutes, puis de tamponner et d’hydrater dans les 3 minutes.', src: ['aad-home'] },
  { q: 'Quel tissu est le plus doux pour une peau avec de l’eczéma ?', a: ['La laine', 'Le polyester', 'Le coton'], c: 2, why: 'Le coton est doux. La laine et les fibres synthétiques peuvent irriter.', src: ['aad-winter', 'cda'] },
  { q: 'Que faire pour moins abîmer sa peau en se grattant ?', a: ['Garder les ongles courts', 'Se gratter avec une brosse', 'Mettre de l’eau chaude'], c: 0, why: 'Des ongles courts et lisses abîment moins la peau. La nuit, des gants de coton peuvent aider.', src: ['nhs', 'aad-weep'] },
  { q: 'Un produit « naturel » est-il toujours doux ?', a: ['Oui, toujours', 'Non : les huiles essentielles et les parfums naturels peuvent irriter', 'Oui, s’il sent bon'], c: 1, why: 'Naturel ne veut pas dire doux. Les parfums, même naturels, et les huiles essentielles font partie des déclencheurs.', src: ['cda'] },
  { q: 'Peut-on commencer un régime sans certains aliments pour soigner son eczéma ?', a: ['Oui, seule', 'Non, seulement avec l’avis d’un médecin', 'Oui, si c’est écrit en ligne'], c: 1, why: 'Il n’est pas recommandé d’enlever des aliments longtemps sans consulter un médecin.', src: ['esc-about', 'aad-food', 'nhs'] },
  { q: 'L’eczéma est-il contagieux ?', a: ['Oui', 'Non', 'Seulement en hiver'], c: 1, why: 'Non, l’eczéma n’est pas contagieux.', src: ['nhs', 'nea-ecz'] },
  { q: 'Ta peau suinte, a des croûtes jaunes et tu as de la fièvre. Que fais-tu ?', a: ['J’attends que ça passe', 'Je mets plus d’huile essentielle', 'Je consulte rapidement un médecin'], c: 2, why: 'Ces signes peuvent indiquer une infection ou un eczéma herpétique : il faut consulter rapidement.', src: ['nhs'] },
  { q: 'Les soins naturels remplacent-ils le traitement prescrit par un médecin ?', a: ['Oui', 'Non, ils le complètent', 'Seulement l’été'], c: 1, why: 'Les soins doux complètent le traitement du médecin, sans le remplacer.', src: ['aad-derms'] },
];

// ---------- Anti-grattage ----------
export const ANTI = {
  title: 'Ça pique ?',
  intro: 'Quand ça démange, tu peux remplacer le grattage par un autre geste, plus doux. Choisis ceux qui te conviennent : tu peux passer une étape quand tu veux.',
  src: ['aad-home', 'nea-itch', 'uk-itch'],
  gentle: 'Si tu t’es grattée, c’est correct. L’eczéma démange vraiment : sois douce avec toi-même.',
  steps: [
    { id: 'poing', icon: 'hand', tint: 'mint', title: 'Serre doucement les poings', secs: 30, text: 'Ferme tes deux mains pendant 30 secondes, sans te faire mal, puis relâche. Avec les poings fermés, tu ne peux pas te gratter.', src: ['uk-itch', 'nea-itch'] },
    { id: 'tapoter', icon: 'hand', tint: 'rose', title: 'Tapote ou pince doucement autour', secs: 15, text: 'Tapote doucement la peau juste à côté de la zone qui pique. Tu peux aussi pincer très doucement la peau saine autour, sans gratter.', src: ['aad-home', 'nea-itch'] },
    { id: 'froid', icon: 'snow', tint: 'sky', title: 'Applique du froid', secs: 15, text: 'Mouille une débarbouillette propre avec de l’eau fraîche, tords-la et pose cette compresse sur la peau qui démange.', src: ['aad-home', 'nea-itch'] },
    { id: 'hydrater', icon: 'droplets', tint: 'mint', title: 'Hydrate ta peau', secs: 15, text: 'Applique doucement ton hydratant habituel, sans parfum.', src: ['aad-home', 'nea-itch'] },
    { id: 'mains', icon: 'sparkles', tint: 'sand', title: 'Occupe tes mains', secs: 15, text: 'Dessine, gribouille ou serre une balle molle. Tes mains sont occupées autrement.', src: ['nea-hands', 'aad-home'] },
    { id: 'respirer', icon: 'wind', tint: 'lilac', title: 'Respire doucement', secs: 20, text: 'Respire doucement, sans forcer. Inspire lentement par le nez, puis expire lentement par la bouche.', src: ['nhs-breath', 'esc-cope'] },
  ],
};

// ---------- Plan de poussée ----------
export const FLARE = {
  title: 'J’ai une poussée',
  intro: 'Une poussée, c’est une période où l’eczéma s’aggrave. Parfois, elle arrive sans raison visible. Ce n’est pas ta faute.',
  steps: [
    { id: 'calme', icon: 'wind', tint: 'lilac', title: 'Reste calme', text: ['Prends un moment pour respirer doucement. Le stress peut rendre les démangeaisons plus fortes.'], src: ['aad-stress', 'nhs-breath'] },
    { id: 'compresse', icon: 'snow', tint: 'sky', title: 'Pose une compresse fraîche', text: ['Trempe une débarbouillette propre dans de l’eau fraîche et pose-la, encore humide, sur la peau qui démange.'], src: ['aad-home', 'nea-itch'] },
    { id: 'hydrater', icon: 'droplets', tint: 'mint', title: 'Hydrate ta peau', text: ['Mets ton traitement prescrit, si un médecin t’en a donné un, puis ton hydratant sans parfum.', 'Trempe et scelle : après un bain ou une douche courte à l’eau tiède, tamponne ta peau et hydrate dans les 3 minutes.'], links: [['#/soulager/trempe', 'Voir « trempe et scelle »']], src: ['nea-itch', 'aad-home', 'aad-adtx'] },
    { id: 'grattage', icon: 'hand', tint: 'rose', title: 'Essaie de ne pas gratter', text: ['Le grattage abîme la peau, qui démange ensuite encore plus. Tu peux faire un autre geste à la place.'], links: [['#/antigrattage/poussee', 'Ça pique ? Voir les gestes doux', 'fl-itch']], src: ['nhs', 'nea-itch'] },
    { id: 'vetements', icon: 'shirt', tint: 'sand', title: 'Mets des vêtements doux', text: ['Choisis des vêtements amples en coton. Évite la laine directement sur la peau et évite d’avoir trop chaud.'], src: ['cda', 'aad-winter', 'nhs'] },
    { id: 'journal', icon: 'notebook', tint: 'sky', title: 'Note cette poussée dans ton journal', text: ['Note comment va ta peau et ce qui semble avoir déclenché la poussée. Tu pourras revenir ici ensuite.'], links: [['#/suivi', 'Ouvrir mon journal', 'fl-journal']], src: ['esc-about', 'aad-adtx'] },
    { id: 'consulter', icon: 'stetho', tint: 'peach', title: 'Vérifie les signes urgents', text: [], urgent: true, src: ['nhs', 'derm-herp', 'aad-weep', 'qc-811'] },
  ],
};
