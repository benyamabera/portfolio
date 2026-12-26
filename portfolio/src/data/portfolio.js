/**
 * Everything the site displays lives in this file. Components read from here,
 * so editing the portfolio means editing this file only.
 *
 * Text in [square brackets] is a placeholder: replace it before you publish.
 */

export const profile = {
  name: "Benyam Abera",
  initials: "BA",
  label: "Full-stack developer · Mechanical engineer",
  headline: "Hello, my name is Benyam Abera",
  summary:
    "[One or two sentences: what you build, and how your engineering background shapes it.]",
  // Put your photo in the /public folder and set e.g. "/benyam.jpg".
  // While this is empty, the site shows your initials instead.
  photo: "",
};

export const links = {
  email: "benyamabera14@gmail.com",
  github: "https://github.com/benyamabera",
  linkedin: "https://www.linkedin.com/in/[username]",
};
export const about = {
  paragraphs: [
    "[Two or three sentences about you: your background in mechanical engineering, and what led you to software.]",
  ],
  skills: [
    { group: "Frontend", items: ["React", "JavaScript", "HTML", "CSS"] },
    {
      group: "Backend",
      items: ["Node.js", "Express", "REST APIs", "JWT authentication"],
    },
    {
      group: "Data and AI",
      items: ["MySQL", "Gemini API (embeddings and RAG)"],
    },
    { group: "Tools", items: ["Git and GitHub", "Postman"] },
    {
      group: "Engineering",
      items: ["[Your engineering skills or software, e.g. CAD]"],
    },
  ],
};

export const projects = [
  {
    id: "forum",
    title: "Evangadi Forum",
    description:
      "A technical Q&A forum with Markdown answers, keyword and semantic search, an AI check on draft answers, and cited AI answers about uploaded PDFs.",
    tech: ["React", "Vite", "Node.js", "Express", "MySQL", "Gemini API"],
    role: "Built the full stack: React frontend, Express API, MySQL, Gemini integration.",
    github: "[link to the forum repo]",
    live: "",
  },
  {
    id: "netflix-clone",
    title: "Netflix Clone",
    description: "[One sentence: what your Netflix clone does.]",
    tech: ["[Tech used]"],
    role: "",
    github: "[link to the repo]",
    live: "[link, or leave empty]",
  },
  {
    id: "chatgpt-clone",
    title: "ChatGPT Clone",
    description: "[One sentence: what your ChatGPT clone does.]",
    tech: ["[Tech used]"],
    role: "",
    github: "[link to the repo]",
    live: "[link, or leave empty]",
  },
];
