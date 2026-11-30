// Landing copy, verbatim from docs/site-accueil-copy-v2-2.md (2026-11-30),
// and from docs/site-accueil-copy-v2.md § 2 for the sections v2.2 does not
// replace. Keep every string as written there. See CLAUDE.md.
//
// French spacing is applied here, once, by typo() on the whole `copy` object:
// write plain spaces in the strings below, never no-break spaces by hand.

/** Assistants that are connected and tested. Section 1 bis, the offers, the committee cards and the FAQ read them here. */
export const assistants: readonly string[] = ["Claude", "Vibe de Mistral"];

/** Booking link shared by every « Voir la démo » call to action. A plain link: no embed, no script. */
export const demoUrl = "https://calendly.com/conversation-la-petite-boite-ia/30-mins";

/** "A, B or C" in French: comma separated, the conjunction before the last item. */
export function enumerate(items: readonly string[], conjunction: string): string {
  if (items.length <= 1) {
    return items[0] ?? "";
  }
  return `${items.slice(0, -1).join(", ")} ${conjunction} ${items[items.length - 1]}`;
}

const NBSP = " ";
const NNBSP = " ";

/**
 * French spacing for one string:
 * - narrow no-break space before : ; ? ! and inside « »;
 * - no-break space between a number and its unit or currency, and inside
 *   thousands (12 000).
 */
export function typoString(text: string): string {
  return text
    .replace(/ +([:;?!»])/g, `${NNBSP}$1`)
    .replace(/« +/g, `«${NNBSP}`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
    .replace(/(\d) (?=[\p{L}€%])/gu, `$1${NBSP}`);
}

type Typo<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Typo<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Typo<T[K]> }
      : T;

/** Applies typoString to every string of a data tree. */
function typo<T>(value: T): Typo<T> {
  if (typeof value === "string") {
    return typoString(value) as Typo<T>;
  }
  if (Array.isArray(value)) {
    return value.map((item: unknown) => typo(item)) as Typo<T>;
  }
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, typo(item)]),
    ) as Typo<T>;
  }
  return value as Typo<T>;
}

/** One line of an offer or of a committee card. "yes": check mark; "later": « Plus tard » pill; "plain": no mark. */
export type ItemStatus = "yes" | "later" | "plain";

export interface Item {
  readonly text: string;
  readonly status: ItemStatus;
}

const yes = (text: string): Item => ({ text, status: "yes" });
const later = (text: string): Item => ({ text, status: "later" });
const plain = (text: string): Item => ({ text, status: "plain" });

export interface OfferRow {
  readonly label: string;
  /** null: the offer has nothing on this line; the slot stays empty to keep the lines aligned. */
  readonly enterprise: readonly Item[] | null;
  readonly starter: readonly Item[] | null;
}

const raw = {
  meta: {
    title: "La Petite Boîte IA · Des règles d'entreprise à jour pour vos assistants IA",
    description:
      `Gouvernance des connaissances pour vos assistants IA (${assistants.join(", ")}). Quand une information contredit une règle en vigueur, le responsable du sujet décide. RH, conformité, méthodes.`,
  },

  hero: {
    eyebrow: "Quand la règle change, et pas le document",
    titleStart: "“Votre outil m'a dit oui.” Ce jour-là, ",
    titleAccent: "c'est vous qu'on regarde.",
    lead: "Quand une information contredit une règle en vigueur, La Petite Boîte IA la bloque et l'envoie au responsable du sujet. Il décide, pas la machine. Les assistants de vos équipes donnent alors la même réponse, avec sa source.",
    reassurance: "Seuls les désaccords remontent. Le reste entre directement.",
    cta: "Voir la démo en 30 minutes",
    ctaSecondary: "Voir comment ça se passe",
  },

  /** Section 1 bis. The only place, with the meta description and the JSON-LD, where « gouvernance » may appear. */
  what: {
    eyebrow: "Gouvernance des connaissances pour vos assistants IA",
    title: "Les règles de votre entreprise, à jour dans les assistants de vos équipes",
    lead: "Une couche de gouvernance entre vos documents et vos assistants IA. À une différence près : ce sont vos responsables qui tranchent, pas la machine. Seuls les désaccords remontent. Le reste entre directement.",
    items: [
      { icon: "file", strong: "Vos documents existants suffisent.", rest: "Pas de projet documentaire." },
      { icon: "upload", strong: "Le responsable dépose une nouvelle version.", rest: "La règle change aussitôt. L'ancienne reste dans l'historique." },
      { icon: "chat", strong: "Un collaborateur apprend quelque chose à son assistant.", rest: "Si ça ne contredit rien, son équipe l'a dans la minute, avec son nom." },
      { icon: "lock", strong: "Une information contredit une règle en vigueur.", rest: "Elle attend le responsable du sujet. En attendant, les assistants donnent la règle en vigueur." },
      { icon: "users", strong: "Vos équipes restent là où elles travaillent.", rest: `Dans ${enumerate(assistants, "et")} avec l'offre Enterprise. Dans l'espace de discussion La Petite Boîte IA avec l'offre Starter.` },
    ],
    closing: "Aucune règle en vigueur ne change sans que son responsable l'ait décidé.",
  },

  flow: {
    title: "Comment ça se passe",
    subtitle: "Exemple fictif : Brévane, un site industriel de 240 personnes.",
    context: [
      "Mars 2025 : six intérimaires arrivent, avec un seul tuteur.",
      "Deux travaillent trois jours sans que personne ne vérifie leurs compétences.",
      "La RH fixe une règle : deux arrivants par tuteur, pas plus.",
    ],
    teamsHead: "Ce que disent vos équipes",
    assistantsHead: "Ce que répondent les assistants",
    coreName: "La Petite Boîte IA",
    coreSteps: ["Compare", "Bloque ce qui contredit", "Sert la règle en vigueur"],
    rows: [
      {
        who: "Claire, RH",
        says: ", dépose la nouvelle version : « Formation sécurité : 4 heures au lieu de 3. »",
        label: "Responsable du sujet : en vigueur aussitôt",
        answer: "« Formation sécurité : 4 heures. »",
        source: "Source : document d'intégration, septembre 2026",
        badge: null,
      },
      {
        who: "Emma, tutrice",
        says: " : « Les équipements de protection se commandent au magasin le mercredi. »",
        label: "Ne contredit rien : son équipe l'a aussitôt",
        answer: "« Commande des équipements : le mercredi. »",
        source: "Source : Emma, tutrice",
        badge: null,
      },
      {
        who: "Emma, tutrice",
        says: " : « Un tuteur peut suivre trois arrivants. »",
        label: "Contredit la règle : attend Claire",
        answer: "« Deux arrivants par tuteur. »",
        source: null,
        badge: "En vigueur · changement en attente",
      },
    ],
    /** The last beat: Claire decides, the three answers agree. */
    final: {
      who: "Claire, RH",
      says: "Claire ouvre le changement, clique sur « Décider » et garde deux.",
      button: "Décider",
      answer: "« Deux arrivants par tuteur. »",
      source: "Source : règle RH, mars 2025",
    },
    closing: "Si Emma avait eu raison, Claire passait à trois. Le terrain a souvent raison. Pas toujours.",
  },

  compare: {
    title: "La différence au quotidien",
    subtitle: "Ce qui change quand une règle bouge plus vite que son document.",
    headSituation: "Situation",
    headToday: "Aujourd'hui",
    headUs: "Avec La Petite Boîte IA",
    rows: [
      {
        situation: "Une règle change en réunion",
        today: "Elle part dans un mail, le document attend. Chaque assistant lit ce qu'il trouve.",
        lpbia: "Le changement part au responsable. Les assistants donnent la règle en vigueur en attendant.",
      },
      {
        situation: "Vous branchez un assistant sur vos documents",
        today: "Il lit ce qu'il trouve, ancienne version comprise.",
        lpbia: "Il ne sert que la règle en vigueur.",
      },
      {
        situation: "Un collaborateur corrige une réponse",
        today: "La correction reste dans sa conversation.",
        lpbia: "Elle sert à son équipe, avec son nom.",
      },
      {
        situation: "Deux versions s'opposent",
        today: "L'assistant en choisit une, sans le dire.",
        lpbia: "Le responsable du sujet décide.",
      },
      {
        situation: "Une règle est remplacée",
        today: "Les deux versions circulent.",
        lpbia: "L'ancienne sort des réponses et reste dans l'historique.",
      },
      {
        situation: "L'information manque",
        today: "L'assistant peut inventer.",
        lpbia: "L'assistant peut le dire, et la question remonte au responsable.",
      },
    ],
  },

  audiences: {
    title: "Partout où une règle bouge plus vite que son document",
    items: [
      {
        name: "RH",
        scene: "Une mesure décidée en CSE. Deux salariés posent la même question à leur assistant le même jour. Avec La Petite Boîte IA, ils obtiennent la même réponse.",
      },
      {
        name: "Conformité",
        scene: "Un seuil de double signature abaissé en comité. Tant que la procédure n'est pas réécrite, l'assistant donne encore l'ancien seuil, sauf si le changement est passé par son responsable.",
      },
      {
        name: "Méthodes et opérations",
        scene: "Un mode opératoire corrigé par un chef d'atelier. Sa correction sert à l'équipe, et la contradiction avec la fiche de poste part au responsable.",
      },
    ],
  },

  committee: {
    eyebrow: "Pourquoi ça passe en comité",
    title: "Trois raisons de dire oui : le budget, l'adoption, l'échelle",
    cards: [
      {
        audience: "Pour la DAF",
        title: "Un coût prévisible",
        lines: [
          "Abonnement annuel fixe",
          "Aucun token revendu",
          "Moins de tokens : le modèle reçoit la règle, pas le document entier",
        ],
      },
      {
        audience: "Pour les équipes",
        title: "Une adoption sans friction",
        lines: [
          "Rien à installer : un code par e-mail, pas de mot de passe",
          "Le responsable décide en un clic",
          "Ce qu'un collègue apprend sert à son équipe, tout de suite",
          "Chaque réponse cite sa source et son statut",
        ],
      },
      {
        audience: "Pour la DSI",
        title: "Une économie d'échelle",
        lines: [
          "Aucune connexion au SI pour démarrer",
          "Un responsable par sujet : aucune règle en vigueur ne change sans lui",
          `La même base dans ${enumerate(assistants, "et")}, avec l'offre Enterprise`,
        ],
      },
    ],
  },

  pricing: {
    title: "Un prix fixe. Celui qui tranche ne se paie jamais.",
    subtitle: "Responsables illimités dans les deux offres. Abonnement annuel, réglé à l'année ou au trimestre, au même prix.",
    later: "Plus tard",
    /** Display order: Enterprise first (left, and first on phones), then Starter. */
    offers: {
      enterprise: {
        name: "Enterprise",
        label: "Dans les outils de vos équipes",
        price: "dès 12 000 € HT par an",
        monthly: "soit 1 000 € par mois",
        cta: "En parler",
      },
      starter: {
        name: "Starter",
        label: "Pour démarrer",
        price: "dès 6 000 € HT par an",
        monthly: "soit 500 € par mois",
        cta: "Voir la démo en 30 minutes",
      },
    },
    /** Same lines, same order, in both cards. */
    rows: [
      {
        label: "Comptes",
        enterprise: [plain("jusqu'à 200 comptes, puis par tranche")],
        starter: [plain("jusqu'à 200 comptes, puis par tranche")],
      },
      {
        label: "Où vos équipes posent leurs questions",
        enterprise: [yes(`Dans ${enumerate(assistants, "et")}`)],
        starter: [yes("Dans l'espace de discussion La Petite Boîte IA")],
      },
      {
        label: "Connexion",
        enterprise: [yes("Code à 6 chiffres par e-mail"), later("Compte de l'entreprise (SSO)")],
        starter: [yes("Code à 6 chiffres par e-mail, sans mot de passe")],
      },
      {
        label: "Collaborateurs",
        enterprise: [yes("Import d'une liste"), later("Synchronisation automatique")],
        starter: [yes("Import d'une liste")],
      },
      {
        label: "Modèle et tokens",
        enterprise: [yes("Les assistants que vous payez déjà")],
        starter: [yes("Modèle Mistral, sur la clé de votre entreprise"), later("Claude et ChatGPT")],
      },
      {
        label: "Responsables, documents, décisions, historique",
        enterprise: [yes("Inclus")],
        starter: [yes("Inclus")],
      },
      {
        label: "Autres outils",
        enterprise: [later("Teams, Slack et d'autres assistants")],
        starter: null,
      },
      {
        label: "Service",
        enterprise: [yes("Engagement de service"), yes("Hébergement dédié sur devis")],
        starter: null,
      },
      {
        label: "Mise en route",
        enterprise: [plain("Avec votre DSI")],
        starter: [plain("Sans projet DSI")],
      },
    ] satisfies readonly OfferRow[],
    tokens: "Le prix ne bouge pas avec l'usage : aucune facturation au message, aucun token revendu.",
    reassurance: "Le chargement de vos premiers documents est inclus.",
  },

  beta: {
    label: "Bêta",
    title: "La Bêta est disponible",
    text: "Démarrez sur une direction RH, conformité ou méthodes, avec vos propres règles. Ce qui n'est pas encore construit vous est dit au futur, sans date.",
    cta: "Voir la démo en 30 minutes",
  },

  faq: {
    title: "Questions fréquentes",
    subtitle: "Ce qu'on nous demande avant de démarrer.",
    items: [
      {
        question: "Est-ce un « company brain » de plus ?",
        answer:
          "Non. Un company brain retient tout, y compris ce qui n'est plus vrai, ou laisse l'IA choisir entre deux versions. Ici, quand deux versions s'opposent, c'est votre responsable qui décide.",
      },
      {
        question: "On a déjà branché Copilot ou un RAG sur nos documents. Ça ne suffit pas ?",
        answer:
          "Il lit vos documents tels qu'ils sont, y compris ceux qui ne sont plus à jour. Quand deux versions s'opposent, il en choisit une sans le dire. Ici, le responsable du sujet décide, et tous les assistants donnent sa réponse.",
      },
      {
        question: "Mon responsable va-t-il passer ses journées à valider ?",
        answer:
          "Non. Il ne voit que les contradictions de son sujet. Ce qu'un collaborateur ajoute sans rien contredire sert directement à son équipe.",
      },
      {
        question: "Vous écoutez nos salariés ?",
        answer:
          "Non. Seul ce qu'un collaborateur demande à son assistant de retenir pour l'équipe entre, avec son nom. Rien n'entre à son insu.",
      },
      {
        question: "Faut-il un projet documentaire ?",
        answer:
          "Non. On part de vos documents existants. Ensuite, vos équipes complètent en parlant à leur assistant.",
      },
      {
        question: "Avec quels assistants ?",
        answer: `${enumerate(assistants, "et")} aujourd'hui, directement, avec l'offre Enterprise. L'offre Starter passe par l'espace de discussion La Petite Boîte IA, sans projet DSI. D'autres assistants viendront plus tard.`,
      },
      {
        question: "Où sont mes données ?",
        answer:
          "Chaque entreprise a son espace séparé, et vos connaissances restent les vôtres. Dès son lancement chez vous, votre espace sera hébergé en France, chez Scaleway.",
      },
      {
        question: "Combien coûtent les tokens ?",
        answer:
          "Rien chez nous. En Starter, le modèle tourne sur la clé de votre entreprise : vous payez l'éditeur, au prix de l'éditeur. En Enterprise, vos équipes utilisent les assistants que vous payez déjà.",
      },
    ],
  },

  final: {
    title: "Voyez Claire décider",
    text: "Une tutrice, une règle, une responsable qui décide : la démo complète en 30 minutes.",
    cta: "Réserver la démo",
    ctaSecondary: "Revoir comment ça se passe",
  },

  /** The product signature, in the footer of the app shell (legal pages, 404). */
  signature: "La Petite Boîte IA · Vos équipes apprennent. Vos responsables tranchent.",
} as const;

/** Every text of the site, French spacing applied. */
export const copy = typo(raw);

export const meta = copy.meta;
export const signature = copy.signature;

/** Legal documents, same paths and labels as the app's LIENS_LEGAUX. */
export const legalLinks: readonly { readonly href: string; readonly label: string }[] = [
  { href: "/legal/cgu", label: "Conditions d'utilisation" },
  { href: "/legal/cgv", label: "Conditions de vente" },
  { href: "/legal/mentions-legales", label: "Mentions légales" },
];

/**
 * JSON-LD of the home page (docs/site-accueil-copy-v2-2.md § 1). Data only:
 * rendered as application/ld+json, which no browser executes. Plain spaces:
 * it is read by machines.
 */
export function jsonLd(siteUrl: string): Record<string, unknown> {
  const organizationId = `${siteUrl}/#organization`;
  const yearly = (name: string, price: number) => ({
    "@type": "Offer",
    name,
    price: String(price),
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      minPrice: price,
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
      unitCode: "ANN",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "ANN" },
    },
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "La Petite Boîte IA",
        url: siteUrl,
        logo: `${siteUrl}/apple-touch-icon.png`,
      },
      {
        "@type": "SoftwareApplication",
        name: "La Petite Boîte IA",
        url: siteUrl,
        applicationCategory: "BusinessApplication",
        description:
          "Gouvernance des connaissances d'entreprise pour assistants IA : la règle en vigueur, tranchée par vos responsables.",
        publisher: { "@id": organizationId },
        offers: [yearly("Starter", 6000), yearly("Enterprise", 12000)],
      },
    ],
  };
}
