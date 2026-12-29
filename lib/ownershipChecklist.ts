/**
 * The questions of the ownership checklist. They follow the article
 * "Who Owns Your Domain, Code and Logins?" in lib/posts.ts. Change both together.
 */
export type Answer = "yes" | "no" | "unsure";
export type Answers = Record<string, Answer>;

export type Question = {
  id: string;
  /** True when things are in order */
  text: string;
  hint?: string;
  /** Goes into the message to the supplier when the answer is not yes */
  ask?: string;
  /** What the owner can do without the supplier */
  todo?: string;
};

export const groups: { id: string; title: string; questions: Question[] }[] = [
  {
    id: "domain",
    title: "Your domain",
    questions: [
      {
        id: "domain-owner",
        text: "Our company is registered as the owner, not our web designer.",
        hint: "Ask for a picture of the page in the account that names the owner. A public lookup often hides it.",
        ask: "In whose name is our domain registered? If it is not our company, please move it to our company.",
      },
      {
        id: "domain-access",
        text: "We can sign in to the account where the domain is registered.",
        ask: "Please give us access to the account where our domain is registered, or move the domain to an account of ours.",
      },
      {
        id: "domain-notices",
        text: "The renewal notices go to an email address that we read.",
        ask: "Please send the renewal notices for our domain to our own email address.",
      },
      {
        id: "domain-renewal",
        text: "We know the renewal date, and who pays.",
        ask: "On which date does our domain renew, and who pays for it?",
      },
    ],
  },
  {
    id: "website",
    title: "Your website and its code",
    questions: [
      {
        id: "code-copy",
        text: "The code is in an account of our company, or we have a full and current copy.",
        ask: "Please send us a full and current copy of our code and our data, or move them to an account of ours.",
      },
      {
        id: "code-contract",
        text: "The contract says in writing who owns the code.",
        hint: "Do not assume that paying for it is enough.",
        ask: "Please confirm in writing who owns the code of our website.",
      },
      {
        id: "originals",
        text: "We have the original texts, pictures and logo files, and the right to use them.",
        ask: "Please send us the original texts, pictures and logo files, and tell us which of them have a licence.",
      },
      {
        id: "hosting",
        text: "We know where the website is hosted, and who pays for it.",
        ask: "Where is our website hosted, and who pays for it?",
      },
    ],
  },
  {
    id: "logins",
    title: "Your logins",
    questions: [
      {
        id: "admin-login",
        text: "Our company holds the main admin login for the domain, hosting, email and analytics.",
        ask: "Who holds the main admin login for our hosting, email and analytics? Please make our company the main administrator.",
      },
      {
        id: "own-login",
        text: "Each person has a login of their own. Nobody shares one password.",
        todo: "Give each person a login of their own, and change the passwords that were shared.",
      },
      {
        id: "two-step",
        text: "Two-step sign-in is switched on for the admin accounts.",
        todo: "Switch on two-step sign-in for the admin accounts, the domain and email first.",
      },
      {
        id: "leavers",
        text: "When someone leaves, their access is removed on the same day.",
        todo: "Choose one person who removes the access of anyone who leaves, on the same day.",
      },
    ],
  },
];

export const questions = groups.flatMap((group) => group.questions);

/** The accounts on the page that an owner keeps. It is printed with the answers. */
export const registerRows = ["Domain", "Hosting", "Website code", "Email", "Analytics"];

const isOpen = (answers: Answers) => (question: Question) =>
  answers[question.id] === "no" || answers[question.id] === "unsure";

export const openAsks = (answers: Answers) =>
  questions.filter(isOpen(answers)).flatMap((question) => question.ask ?? []);

export const openTodos = (answers: Answers) =>
  questions.filter(isOpen(answers)).flatMap((question) => question.todo ?? []);

/** A message that the owner can send to the supplier. Empty when there is nothing to ask. */
export function supplierMessage(answers: Answers): string {
  const asks = openAsks(answers);
  if (asks.length === 0) return "";
  return [
    "Hello,",
    "We are putting the accounts of our website in order. Please help us with the following:",
    asks.map((ask, i) => `${i + 1}. ${ask}`).join("\n"),
    "Please answer in writing. Please do not send passwords by email.",
    "Thank you.",
  ].join("\n\n");
}

/** What a visitor takes along to our own contact form. */
export function helpMessage(answers: Answers): string {
  const open = questions.filter(isOpen(answers));
  const line = (question: Question) => `- ${answers[question.id] === "no" ? "No" : "Not sure"}: ${question.text}`;
  return ["I used your ownership checklist. These points are open:", ...open.map(line), "", "Please tell me how you could help."].join("\n");
}

/** Takes what is in the browser's storage and keeps only answers to questions that exist. */
export function readAnswers(saved: string | null): Answers {
  try {
    const value: unknown = JSON.parse(saved ?? "null");
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value).filter(
          ([id, answer]) => questions.some((q) => q.id === id) && ["yes", "no", "unsure"].includes(answer)
        )
      );
    }
  } catch {
    // Not ours, or damaged. The checklist starts empty.
  }
  return {};
}
