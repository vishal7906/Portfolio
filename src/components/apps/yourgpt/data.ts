export { EASE_OUT } from "../keepslip/data";

/*
 * Sample data for the screens on this page. The support team belongs to a
 * made-up YourGPT customer, Northwind Bikes, so nothing here is a real
 * customer's conversation. Every screen tells the same story: Visitor48213
 * wants to return a bike, and the assistant has to check with the team.
 */

export const PROJECT = { name: "Northwind Bikes", team: "Support team" };

export interface Conversation {
  name: string;
  preview: string;
  time: string;
  unread?: number;
  online?: boolean;
  /** Shown in amber under the time, as the inbox marks chats waiting on a person. */
  awaiting?: boolean;
  assignedTo?: string;
}

export const CONVERSATIONS: Conversation[] = [
  { name: "Elena Rossi", preview: "Is the Trail 29 in stock in medium?", time: "2m ago", unread: 1, online: true },
  { name: "Visitor48213", preview: "Can I return a bike after 40 days?", time: "6m ago", awaiting: true, online: true },
  { name: "Maya Reyes", preview: "Our team will get back to you…", time: "26m ago", awaiting: true },
  { name: "Lucas Martin", preview: "Hi Lucas, I've checked your order…", time: "1h ago", assignedTo: "Priya" },
  { name: "Hana Kim", preview: "Thanks, order tracking works now.", time: "2h ago" },
  { name: "Sofia Lindqvist", preview: "Do you ship to Sweden?", time: "3h ago", online: true },
  { name: "Omar Haddad", preview: "Perfect, that's all I needed.", time: "5h ago" },
  { name: "Visitor90517", preview: "Spam detected by rule", time: "6h ago" },
];

/**
 * Portraits for the contacts who left their name; anonymous visitors keep
 * the initials the app draws for them. From randomuser.me, whose portraits
 * are free to use as placeholders.
 */
const portrait = (path: string) => `https://randomuser.me/api/portraits/${path}.jpg`;
export const PHOTOS: Record<string, string> = {
  "Elena Rossi": portrait("women/26"),
  "Maya Reyes": portrait("women/8"),
  "Lucas Martin": portrait("men/22"),
  "Hana Kim": portrait("women/44"),
  "Sofia Lindqvist": portrait("women/68"),
  "Omar Haddad": portrait("men/11"),
  "Mateo García": portrait("men/29"),
  "Chloé Dubois": portrait("women/52"),
};

export const LIVE_VISITORS = [
  { name: "Visitor31872", place: "Lisbon, Portugal" },
  { name: "Hana Kim", place: "Seoul, South Korea" },
  { name: "Visitor55120", place: "Austin, United States" },
  { name: "Mateo García", place: "Buenos Aires, Argentina" },
  { name: "Visitor48213", place: "Porto, Portugal" },
  { name: "Chloé Dubois", place: "Lyon, France" },
  { name: "Visitor77461", place: "Pune, India" },
  { name: "Visitor61308", place: "Toronto, Canada" },
  { name: "Elena Rossi", place: "Milan, Italy" },
];

/** Pushes that drop in over the hero phone, one at a time. */
export const HERO_PUSHES = [
  { title: "Elena Rossi", body: "Is the Trail 29 in stock in a medium frame?" },
  { title: "Waiting on the team", body: "Visitor48213: Can I return a bike I bought 40 days ago?" },
];

/** Check With Team, start to finish, for the visitor's return question. */
export const CHECK_WITH_TEAM = {
  question: "Can a bike be returned 40 days after purchase?",
  quote: "Hi! Can I return a bike I bought 40 days ago? It's never been ridden.",
  answer: "yes if unridden, store credit only after 30 days",
  draft:
    "Yes, you can! As it's past 30 days we'll refund it as store credit, as long as the bike hasn't been ridden. Shall I start the return for you?",
  sentBy: "Priya",
};

/** Voice-to-AI: what the operator said, and the reply in each tone the tray offers. */
export const VOICE_REPLY = {
  said: "tell her yes medium is in stock and it ships today if she orders before four",
  tones: [
    {
      label: "Professional",
      text: "Yes, the Trail 29 is in stock in a medium frame. Orders placed before 4 pm ship the same day.",
    },
    {
      label: "Friendly",
      text: "Good news, Elena! We have the Trail 29 in medium. Order before 4 pm and it heads out to you today.",
    },
    { label: "Concise", text: "Medium is in stock. Order by 4 pm for same-day shipping." },
  ],
};
