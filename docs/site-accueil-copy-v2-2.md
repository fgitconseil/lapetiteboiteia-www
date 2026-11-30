# Page d'accueil lapetiteboiteia.fr · v2.2 (delta sur la v2)

> 30/11/2026. Corrections demandées par Fayaz après la PR #2 (branche `feat/home-v2-arbitrage`). Ce document **prévaut** sur `claude/site-accueil-copy-v2.md` pour les sections qu'il remplace. Les sections non citées restent celles de la v2.
> Sources relues : `sources-de-reference.md` (§ 4 et § 5.1), synthèse du 26/11 (§ 2.2, 2.8, 3.3, 3.4, 3.6 bis, 6), PRODUCT.md (§ 7 et § 8 : ce qui n'est pas construit se dit au futur, sans date), artefact démo v5 (onglet Abonnement et clôture « Pourquoi ça passe en comité »).
> 30/11, second tour (PR #2) : chapeau de la section 1 bis sur deux lignes, liste à titre sur sa propre ligne, 6e entrée « Votre IA dit la vérité dès aujourd'hui », schéma animé en boucle à travers le bloc central, section 6 bis supprimée, prix en tableau comparatif, « chez Scaleway » retiré.
> 30/11, quatrième tour (PR #2) : phrase « Ce qui n'est pas encore construit… » retirée de « Où nous en sommes », 5e ligne et phrase de clôture pour « La différence au quotidien ».
> 30/11, troisième tour (PR #2) : surtitre de la section 1 bis raccourci, schéma à trois entrées avec le temps « Décider » sur l'entrée 3, nouveau titre des prix, tableau « La différence au quotidien » à quatre lignes, section « Où nous en sommes » sans « Bêta », pastille « Roadmap » au lieu de « Plus tard », cinq occurrences de « gouvernance » acceptées.
> Décisions de Fayaz du 30/11 intégrées : « gouvernance » autorisé pour le SEO (§ 3), « Copilot » gardé comme mot de l'acheteur dans la FAQ (§ 7), modèle Starter = Mistral.

**Titres du document**
- Court : La page qui tranche, v2.2
- Descriptif : Accueil lapetiteboiteia.fr, corrections de lisibilité, de prix, de positionnement et de SEO

---

## 0. Ce qui change par rapport à la v2

| # | Changement | Pourquoi |
|---|---|---|
| 1 | Nouvelle section 1 bis « Ce que fait La Petite Boîte IA », juste sous le hero | Bloc descriptif pour le SEO et pour le lecteur pressé. Absorbe l'ancienne section 3 « Seuls les désaccords remontent » (3 cartes), supprimée |
| 2 | « Comment ça se passe » : les 3 scènes (« L'étincelle », « Le blocage », « L'alignement ») sont remplacées par le schéma animé, simplifié à 3 entrées | Titres jugés artificiels, maquettes peu lisibles (« Wiki · 2 au plus »), alignement cassé. Le schéma animé faisait déjà le travail |
| 3 | Prologue Brévane en 3 phrases courtes | Il était sauté à la lecture, la suite devenait incompréhensible |
| 4 | Prix : deux cartes avec des lignes alignées, dans le même ordre, en liste | Comparer d'un coup d'œil, comme l'onglet Abonnement de l'artefact. Prix mensuel affiché des deux côtés |
| 5 | ~~Nouvelle section 6 bis « Pourquoi ça passe en comité »~~ Supprimée au second tour (30/11) | |
| 6 | Hero H2 : « pas la machine » | Ligne de partage du 18/11 |
| 7 | Tableau : ligne RAG ou Copilot branché sur vos documents | Première objection d'une direction IA |
| 8 | FAQ : nouvelle question n° 2 sur Copilot et le RAG | Idem |
| 9 | Meta, JSON-LD, « gouvernance des connaissances » | SEO |
| 10 | Mentions légales : plus d'Hetzner | Décision du 26/11 |
| 11 | Typographie : espaces insécables avant « : ; ? ! », dans « », entre un nombre et son unité | Le deux-points tombait seul en début de ligne |
| 12 | Hébergement : « chez Scaleway » retiré partout (second tour, 30/11) | « Scaleway » n'apparaît plus sur le site |

**Règle d'écriture v2.2** : des phrases courtes, une idée par phrase. Des listes plutôt que des paragraphes dès qu'il y a plus de deux idées.

---

## 1. Meta et SEO

- **Titre** : La Petite Boîte IA · Des règles d'entreprise à jour pour vos assistants IA
- **Description** : Gouvernance des connaissances pour vos assistants IA (Claude, Vibe de Mistral). Quand une information contredit une règle en vigueur, le responsable du sujet décide. RH, conformité, méthodes.
- **Image de partage** : inchangée (« Vos équipes apprennent. Vos responsables tranchent. »)
- **JSON-LD** (`application/ld+json`, aucun script exécuté) :
  - `Organization` : nom « La Petite Boîte IA », URL https://www.lapetiteboiteia.fr, logo.
  - `SoftwareApplication` : catégorie `BusinessApplication`, description « Gouvernance des connaissances d'entreprise pour assistants IA : la règle en vigueur, tranchée par vos responsables. », deux offres en EUR, par an, HT : Starter à partir de 6000, Enterprise à partir de 12000.
- **H1** : inchangé (la citation). Le H1 convainc, le titre de page fait trouver.

---

## 2. Hero (H2 seul modifié)

- **H2** : Quand une information contredit une règle en vigueur, La Petite Boîte IA la bloque et l'envoie au responsable du sujet. Il décide, pas la machine. Les assistants de vos équipes donnent alors la même réponse, avec sa source.

Le reste du hero est inchangé.

---

## 3. Section 1 bis · Ce que fait La Petite Boîte IA (nouvelle)

- **Surtitre** : Gouvernance des connaissances
- **H2** : Les règles de votre entreprise, à jour dans les assistants de vos équipes
- **Chapeau** (retour à la ligne avant « À une différence près ») :
  Une couche de gouvernance entre vos documents et vos assistants IA.
  À une différence près : ce sont vos responsables qui tranchent, pas la machine. Seuls les désaccords remontent. Le reste entre directement.
- **Liste** (une icône par ligne ; le titre en gras sur sa propre ligne, le texte normal à la ligne suivante) :
  1. **Vos documents existants suffisent.** Pas de projet documentaire.
  2. **Le responsable dépose une nouvelle version.** La règle change aussitôt. L'ancienne reste dans l'historique.
  3. **Un collaborateur apprend quelque chose à son assistant.** Si ça ne contredit rien, son équipe l'a dans la minute, avec son nom.
  4. **Une information contredit une règle en vigueur.** Elle attend le responsable du sujet. En attendant, les assistants donnent la règle en vigueur.
  5. **Vos équipes restent là où elles travaillent.** Dans Claude et Vibe de Mistral avec l'offre Enterprise. Dans l'espace de discussion La Petite Boîte IA avec l'offre Starter.
  6. **Votre IA dit la vérité dès aujourd'hui. Votre documentation la rattrapera.** Ce que vos équipes ont appris s'affichera en marge du document source, avec son auteur et le texte à reprendre. (Sans pastille « Roadmap » : le futur est dans la phrase.)
- **Phrase de clôture** : Aucune règle en vigueur ne change sans que son responsable l'ait décidé.

**Règle « gouvernance » (décision du 30/11)** : autorisé pour le SEO, et seulement à quatre endroits : la description de page, le JSON-LD, le surtitre et le chapeau de cette section. Toujours suivi de ce qui nous distingue (« vos responsables tranchent, pas la machine »). Jamais en titre H1 ou H2, jamais seul comme promesse. « Gouverne », « gouvernée » et « mémoire gouvernée » restent interdits.

---

## 4. Comment ça se passe (remplace les 3 scènes)

- **H2** : Comment ça se passe
- **Sous-titre** : Exemple fictif : Brévane, un site industriel de 240 personnes.
- **Le contexte** (3 lignes, au-dessus du schéma) :
  - Mars 2025 : six intérimaires arrivent, avec un seul tuteur.
  - Deux travaillent trois jours sans que personne ne vérifie leurs compétences.
  - La RH fixe une règle : deux arrivants par tuteur, pas plus.

### Le schéma animé, simplifié

Trois colonnes : à gauche ce que disent les équipes, au centre La Petite Boîte IA, à droite ce que répondent les assistants. Trois entrées, une par règle du produit, dans cet ordre.

| # | Ce que disent vos équipes (gauche) | Ce que fait La Petite Boîte IA (étiquette sur le trait) | Ce que répondent les assistants (droite) |
|---|---|---|---|
| 1 | **Claire, RH**, dépose la nouvelle version : « Formation sécurité : 4 heures au lieu de 3. » | Responsable du sujet : en vigueur aussitôt | « Formation sécurité : 4 heures. » · Source : document d'intégration, septembre 2026 |
| 2 | **Emma, tutrice** : « Les équipements de protection se commandent au magasin le mercredi. » | Ne contredit rien : son équipe l'a aussitôt | « Commande des équipements : le mercredi. » · Source : Emma, tutrice |
| 3 | **Emma, tutrice** : « Un tuteur peut suivre trois arrivants. » | Avant la décision : Contredit la règle : attend Claire. Après : Claire a décidé : 2 | « Deux arrivants par tuteur. » · Mention avant la décision : « En vigueur · changement en attente ». Après : « En vigueur » |

- **Bloc central** : « La Petite Boîte IA » et trois étapes : Compare · Bloque ce qui contredit · Sert la règle en vigueur.
- **Temps « Décider »** (troisième tour, 30/11) : il se joue sur l'entrée 3, sans rangée ni réponses supplémentaires. L'étiquette « Contredit la règle : attend Claire » laisse place au bouton « Décider », puis à « Claire a décidé : 2 » ; la mention de la réponse passe de « En vigueur · changement en attente » à « En vigueur ». Puis une pause, et la boucle reprend. Sans animation, l'entrée 3 est affichée tranchée.
- **Phrase sous le schéma** : Si Emma avait eu raison, Claire passait à trois. Le terrain a souvent raison. Pas toujours.

**Règles d'animation** (second tour, 30/11) : une boucle comme le schéma d'origine. Une impulsion part de chaque phrase de gauche, entre dans le bloc central jusqu'à l'étiquette de l'entrée, qui s'allume, puis repart vers la réponse de droite. Une entrée après l'autre, puis le temps « Décider » sur l'entrée 3 (une seconde impulsion porte la décision vers la réponse), une pause, et la boucle reprend. Elle ne tourne que lorsque le schéma est à l'écran. Sur grand écran, les étiquettes sont dans le bloc central, à la hauteur de leur phrase et de leur réponse. Sans JavaScript ou avec « animations réduites » : l'état final, fixe, tout est affiché, l'entrée 3 tranchée. Hauteur à 1280 px : pas plus que le schéma de la page en ligne (main). Sur téléphone, les trois colonnes s'empilent par entrée : la phrase, puis l'étiquette, puis la réponse.

---

## 5. La différence au quotidien (quatre lignes, troisième tour, 30/11)

| Situation | Aujourd'hui | Avec La Petite Boîte IA |
|---|---|---|
| Vous branchez un assistant sur vos documents | Il lit tout, ancienne version comprise. | Il ne sert que la règle en vigueur. |
| Deux versions s'opposent | L'assistant choisit, sans le dire. | Le responsable du sujet décide. |
| Un collaborateur corrige une réponse | Sa correction reste dans sa conversation. | Elle sert à son équipe, avec son nom. |
| L'information manque | L'assistant peut inventer. | Il le dit, et la question remonte. |
| Votre document n'est plus à jour | Personne ne sait ce qu'il faut corriger. | Ce que vos équipes ont appris s'affichera en marge, avec le texte à reprendre. |

Ces lignes remplacent les six lignes précédentes (v2 et v2.2). La 5e ligne est ajoutée au quatrième tour (30/11).

- **Phrase sous le tableau** (quatrième tour, 30/11 ; style accent du hero, serif italique, braise) : Votre IA dit la vérité dès aujourd'hui. Votre documentation la rattrapera.

---

## 6 bis. Pourquoi ça passe en comité (supprimée au second tour, 30/11)

Section retirée de la page. Le texte ci-dessous est gardé pour mémoire.

Reprise de la clôture de l'artefact démo v5, filtrée : seules les lignes vraies dans la Bêta sont gardées.

- **Surtitre** : Pourquoi ça passe en comité
- **H2** : Trois raisons de dire oui : le budget, l'adoption, l'échelle

| Pour la DAF · Un coût prévisible | Pour les équipes · Une adoption sans friction | Pour la DSI · Une économie d'échelle |
|---|---|---|
| Abonnement annuel fixe | Rien à installer : un code par e-mail, pas de mot de passe | Aucune connexion au SI pour démarrer |
| Aucun token revendu | Le responsable décide en un clic | Un responsable par sujet : aucune règle en vigueur ne change sans lui |
| Moins de tokens : le modèle reçoit la règle, pas le document entier | Ce qu'un collègue apprend sert à son équipe, tout de suite | La même base dans Claude et Vibe de Mistral, avec l'offre Enterprise |
| | Chaque réponse cite sa source et son statut | |

Retirées de l'artefact : « Consommation suivie chaque mois » (non confirmé dans la Bêta), « Changer de modèle sans perdre la mémoire » (un seul modèle, Mistral, dans la Bêta), « Chaque argument a été vu pendant la démo » (propre à la démo).

---

## 6. Prix (remplace la section 6 de la v2)

- **H2** : Une tarification simple et maîtrisable. (troisième tour, 30/11 ; remplace « Un prix fixe. Celui qui tranche ne se paie jamais. »)
- **Sous-titre** : Responsables illimités dans les deux offres. Abonnement annuel, réglé à l'année ou au trimestre, au même prix.

Second tour (30/11) : à partir de 768 px, **un tableau comparatif** : première colonne le libellé de ligne, puis Enterprise (en-tête prune, à gauche), puis Starter. Prix et boutons dans les en-têtes de colonne. Moins de la moitié de la hauteur des anciennes cartes. En dessous de 768 px : deux cartes compactes, Enterprise d'abord, sans les libellés de ligne. **Les lignes sont dans le même ordre des deux côtés**. Une coche ✓ pour ce qui existe, une pastille « Roadmap » pour ce qui n'est pas construit (PRODUCT § 7 : jamais au présent). La pastille s'appelait « Plus tard » jusqu'au troisième tour (30/11).

| Ligne | **Enterprise** | **Starter** |
|---|---|---|
| Étiquette | Dans les outils de vos équipes | Pour démarrer |
| Prix | **dès 12 000 € HT par an** · soit 1 000 € par mois | **dès 6 000 € HT par an** · soit 500 € par mois |
| Comptes | jusqu'à 200 comptes, puis par tranche | jusqu'à 200 comptes, puis par tranche |
| Où vos équipes posent leurs questions | ✓ Dans Claude et Vibe de Mistral | ✓ Dans l'espace de discussion La Petite Boîte IA |
| Connexion | ✓ Code à 6 chiffres par e-mail · Compte de l'entreprise (SSO) : Roadmap | ✓ Code à 6 chiffres par e-mail, sans mot de passe |
| Collaborateurs | ✓ Import d'une liste · Synchronisation automatique : Roadmap | ✓ Import d'une liste |
| Modèle et tokens | ✓ Les assistants que vous payez déjà | ✓ Modèle Mistral, sur la clé de votre entreprise · Claude et ChatGPT : Roadmap |
| Responsables, documents, décisions, historique | ✓ Inclus | ✓ Inclus |
| Autres outils | Teams, Slack et d'autres assistants : Roadmap | |
| Service | ✓ Engagement de service · Hébergement dédié sur devis | |
| Mise en route | Avec votre DSI | Sans projet DSI |
| Bouton | « En parler » | « Voir la démo en 30 minutes » |

- **Sous les cartes** : Le prix ne bouge pas avec l'usage : aucune facturation au message, aucun token revendu.
- **Réassurance** : Le chargement de vos premiers documents est inclus.

**Vocabulaire** : en Starter, on parle du **modèle** Mistral (appelé par la clé de l'entreprise). En Enterprise, de l'**assistant** Vibe de Mistral. Ne pas confondre les deux. Retiré de l'artefact : « tableau de bord d'usage » (non confirmé dans la Bêta).

---

## 6 ter. Où nous en sommes (troisième tour, 30/11 ; remplace le § 7 de la v2)

- **Étiquette** : Disponible
- **H2** : La première version est disponible
- **Texte** : Démarrez sur une direction RH, conformité ou méthodes, avec vos propres règles. (Quatrième tour, 30/11 : « Ce qui n'est pas encore construit vous est dit au futur, sans date. » est supprimée.)
- **Bouton** : inchangé (« Voir la démo en 30 minutes »)
- Le mot « Bêta » n'apparaît pas sur la page d'accueil.

---

## 7. Questions fréquentes (une question ajoutée en 2e position)

2. **On a déjà branché Copilot ou un RAG sur nos documents. Ça ne suffit pas ?** Il lit vos documents tels qu'ils sont, y compris ceux qui ne sont plus à jour. Quand deux versions s'opposent, il en choisit une sans le dire. Ici, le responsable du sujet décide, et tous les assistants donnent sa réponse.

**Exception à la règle « jamais Copilot » (décision du 30/11)** : « Copilot » apparaît uniquement dans cette question, comme mot de l'acheteur. Jamais comme assistant branché ou promis, ni ailleurs sur le site.

Les autres questions de la v2 sont inchangées, renumérotées, sauf « Où sont mes données ? » (second tour, 30/11) :

7. **Où sont mes données ?** Chaque entreprise a son espace séparé, et vos connaissances restent les vôtres. Dès son lancement chez vous, votre espace sera hébergé en France.

---

## 8. Mentions légales

Article 2 : seul l'hébergeur du site (GitHub, Inc.). La phrase sur Hetzner est supprimée. Aucune occurrence de « Hetzner » dans `dist/`.

---

## 9. Mots à vérifier dans `dist/`

- Liste du § 3 de la v2, **sauf « gouvernance »**, autorisé aux quatre endroits du § 3 ci-dessus.
- En plus : « L'étincelle », « Le blocage », « L'alignement », « Wiki · 2 au plus », « gouvernée », « gouverne ».
- « Copilot » : une seule occurrence, dans la FAQ n° 2.
- « gouvernance » : cinq occurrences acceptées (description, og:description qui la recopie, JSON-LD, surtitre, chapeau ; décision du troisième tour, 30/11).
- « Bêta » : aucune occurrence sur la page d'accueil.
- « Plus tard » (la pastille) : aucune occurrence ; le futur dans le texte courant reste tel quel.
- « Scaleway » : aucune occurrence (second tour, 30/11).
