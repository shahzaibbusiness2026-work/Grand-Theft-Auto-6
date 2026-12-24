export const CHARACTER_SOURCE =
  "https://www.rockstargames.com/VI/only-in-leonida";
import { CHARACTER_GUIDES, GUIDE_LINKS, GUIDE_REVIEWED_AT } from "./character-guides";

export const CHARACTER_REVIEWED_AT = GUIDE_REVIEWED_AT;
type CharacterEvidence = {
  name: string;
  summary: string;
  context: string;
  question: string;
  answer: string;
  related: { label: string; href: string }[];
};
export const characterEvidence: Record<
  string,
  CharacterEvidence
> = {
  jason: {
    name: "Jason Duval",
    summary:
      "Jason Duval is an Army veteran working for Brian Heder in the Leonida Keys when he meets Lucia.",
    context: "Jason’s official biography ties his life in the Keys to Brian’s boatyard and a job that makes it hard for him to leave. His time in the Army helps explain how he got there. Lucia brings a different set of ambitions to the partnership. Read the Jason and Brian profiles together for the work and housing arrangement, and compare Jason and Lucia’s pages for what they each want from the story.",
    question: "Does Jason's Army background confirm a gameplay ability?",
    answer: "No. A biographical detail is not a measured character statistic. We do not infer a combat bonus, weapon proficiency, starting loadout or skill tree from his military service. Those claims need their own gameplay evidence. A trailer scene also cannot establish which character is controlled throughout the final game.",
    related: [
      { label: "Lucia Caminos: Jason's story partner", href: "/characters/lucia" },
      { label: "Brian Heder and the boat yard", href: "/characters/brian-heder" },
      { label: "Leonida Keys: official destination background", href: "/regions/leonida-keys" },
    ],
  },
  lucia: {
    name: "Lucia Caminos",
    summary:
      "Lucia Caminos leaves Leonida Penitentiary with a plan to rebuild her life. Her relationship with Jason drives the story.",
    context: "Lucia’s background links her to Liberty City and to a family she still feels responsible for. Her prison record gives her fewer options at the start of the story. She approaches the relationship with Jason as part of a plan to change the life she has been living. Compare their biographies to see what each partner puts at risk. The trailer breakdown tracks the scenes Rockstar shows separately from that character background.",
    question: "Does Lucia's prison background reveal the opening missions?",
    answer: "No. Her biography provides story context, not an ordered mission list. We do not turn trailer editing into a confirmed sequence of playable events, prison missions or rewards. Any description of her abilities, progression or the outcome of her relationship with Jason needs separate evidence.",
    related: [
      { label: "Jason Duval: Lucia's story partner", href: "/characters/jason" },
      { label: "Explore the official Leonida destinations", href: "/regions" },
      { label: "Release date and platform planning", href: "/news/gta-6-release-date-pre-order-editions" },
    ],
  },
  cal: {
    name: "Cal Hampton",
    summary:
      "Cal Hampton knows Jason and works in Brian Heder’s orbit. His official scenes show his interest in maritime radio traffic.",
    context: "Cal's role connects the Keys cast. His scenes place him at home with radios and screens, following activity around the coast. Rockstar uses that habit and his suspicious outlook to characterize him. For story context, read Cal alongside Jason and Brian. Look to the controls and gameplay guides for any independently demonstrated communications features.",
    question: "Does Cal's interest in communications confirm a scanner mechanic?",
    answer: "No. A character listening to communications is different from a player-controlled scanning feature. This profile does not establish a hacking ability, purchasable tool, police-evasion bonus or mission reward. For such a claim we would need an explicit gameplay explanation or an identifiable demonstration, rather than a biographical inference.",
    related: [
      { label: "Jason Duval: Cal's friend", href: "/characters/jason" },
      { label: "Brian Heder: the shared associate", href: "/characters/brian-heder" },
      { label: "Cal Hampton: the longer source-linked article", href: "/news/gta-6-cal-hampton" },
    ],
  },
  "boobie-ike": {
    name: "Boobie Ike",
    summary:
      "Boobie Ike runs businesses in Vice City and works with Dre’Quan Priest on their record label.",
    context: "Boobie’s published profile puts him at the intersection of nightlife, property and music. His partnership with Dre’Quan explains how Only Raw Records fits into the cast. Real Dimez provides the next connection to follow if you are reading the music storyline. The businesses and their roles are story details, while our tool guides cover whatever players can actually track.",
    question: "Can the player buy Boobie's businesses?",
    answer: "This source does not establish that. A named club or studio may provide story setting without functioning as a purchasable asset. We do not infer purchase prices, passive income, management missions or investment returns from Boobie's business interests. Our money-planning tools use example inputs rather than a verified business economy.",
    related: [
      { label: "Dre'Quan Priest and the music connection", href: "/characters/drequan-priest" },
      { label: "Real Dimez: the recording artists", href: "/characters/real-dimez" },
      { label: "Vice City: official setting and places", href: "/regions/vice-city" },
    ],
  },
  "drequan-priest": {
    name: "Dre’Quan Priest",
    summary:
      "Dre’Quan Priest works in Vice City nightlife and signs Real Dimez to Only Raw Records.",
    context: "Dre’Quan comes to the story through music and through his work with Boobie. Signing Real Dimez gives him a route from booking club acts to building a label. Follow the links to the duo and to Boobie for the other sides of that relationship. The radio guide tracks separately released station and soundtrack information.",
    question: "Does the record-label story confirm a player business?",
    answer: "No. A business named in the narrative is not evidence of a purchasable business, revenue stream or management interface. We do not provide a studio price, payout ranking or unlock requirement from this biography. A soundtrack appearance would also need its own music source; a character connection alone is insufficient.",
    related: [
      { label: "Real Dimez: the duo signed to the label", href: "/characters/real-dimez" },
      { label: "Boobie Ike: business and music background", href: "/characters/boobie-ike" },
      { label: "Vice City: the wider setting", href: "/regions/vice-city" },
    ],
  },
  "real-dimez": {
    name: "Real Dimez",
    summary:
      "Roxy and Bae-Luxe form Real Dimez, a rap duo connected to Only Raw Records.",
    context: "Real Dimez pairs two performers who knew each other long before their record deal. Their earlier work with DWNPLY and their online following give the label a reason to take a chance on them. Dre’Quan’s profile explains who signed them, and Boobie’s explains how the label fits into Vice City’s nightlife. Use the radio guide for the songs and acts that have been documented separately.",
    question: "Does this profile confirm radio tracks or voice actors?",
    answer: "No. A fictional music act's biography does not establish which recordings are playable on the radio, who performs each voice, or whether the player can interact with the group in a specific mission. Each of those questions needs an appropriate announcement, credit or gameplay source. We avoid guessing identities from a voice or likeness.",
    related: [
      { label: "Dre'Quan Priest: the label connection", href: "/characters/drequan-priest" },
      { label: "Boobie Ike: the broader music setting", href: "/characters/boobie-ike" },
      { label: "Radio: announcements and source limits", href: "/radio" },
    ],
  },
  "raul-bautista": {
    name: "Raul Bautista",
    summary:
      "Raul Bautista is an experienced bank robber whose work ties him to the heist side of GTA 6’s cast.",
    context: "Raul looks for people willing to work on difficult jobs. Rockstar’s biography makes his appetite for risk central to why a crew might want him involved and why working with him could become costly. The connection is useful for following his role in the story. The money guide uses separate evidence for reported payouts and playable jobs.",
    question: "Does Raul's biography confirm heist payouts or crew selection?",
    answer: "No. An experienced robber in the cast does not establish a player-facing crew system, a number of heists, repeatability, entry costs or guaranteed earnings. We do not rank his missions or prescribe an optimal approach before those systems are verified. Narrative descriptions and numerical gameplay instructions require different evidence.",
    related: [
      { label: "Jason Duval: central character background", href: "/characters/jason" },
      { label: "Lucia Caminos: central character background", href: "/characters/lucia" },
      { label: "Money guide: verified context and open questions", href: "/guides/make-money-fast" },
    ],
  },
  "brian-heder": {
    name: "Brian Heder",
    summary:
      "Brian Heder runs a boatyard in the Keys and gives Jason work and a place to stay.",
    context: "Brian’s boatyard gives Jason a reason to be in the Keys before the central story gets moving. Brian and Lori appear together in the published material, and their relationship matters to the arrangement Jason has at the start. Brian gives Jason housing in exchange for taking on jobs. Read the Leonida Keys page for the community house pin and Cal’s profile for another connection in Brian’s circle.",
    question: "Does Jason's accommodation confirm an ownable safehouse?",
    answer: "No. A place to stay in a biography does not establish property ownership, storage capacity, rental costs or a usable garage. The boat yard's narrative role also does not verify its exact position on our fan map. We keep location names, provisional map pins and purchasable-property claims separate until each has supporting evidence.",
    related: [
      { label: "Jason Duval: the accommodation connection", href: "/characters/jason" },
      { label: "Cal Hampton: another associate", href: "/characters/cal" },
      { label: "Leonida Keys: the destination guide", href: "/regions/leonida-keys" },
    ],
  },
};

// Post-launch guides (src/lib/character-guides.ts) replace the pre-launch
// summaries and add the profiles introduced after release.
for (const [slug, guide] of Object.entries(CHARACTER_GUIDES)) {
  const base = characterEvidence[slug];
  const places = (base?.related ?? []).filter((link) => !link.href.startsWith("/characters/"));
  characterEvidence[slug] = {
    name: guide.name,
    summary: guide.description,
    context: guide.sections[0].body.join(" "),
    question: guide.faq[0][0],
    answer: guide.faq[0][1],
    related: [...(GUIDE_LINKS[slug] ?? []), ...places.filter((link) => !(GUIDE_LINKS[slug] ?? []).some((own) => own.href === link.href))],
  };
}
