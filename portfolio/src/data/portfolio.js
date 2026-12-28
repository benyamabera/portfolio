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
    "I build full-stack web applications and practical engineering solutions that solve real-world problems. With a background in mechanical engineering, I bring a problem-solving mindset, attention to detail, and a passion for turning ideas into functional products.",
  // Put your photo in the /public folder and set e.g. "/benyam.jpg".
  // While this is empty, the site shows your initials instead.
  photo: "/profilePicture.png",
};

export const links = {
  email: "benyamabera14@gmail.com",
  github: "https://github.com/benyamabera",
  linkedin: "https://www.linkedin.com/in/benyam-alemu-0077a036b",
};
export const about = {
  paragraphs: [
    "I'm a Mechanical Engineering student at Addis Ababa University with a growing passion for software development. My interest in software came from wanting to expand my ability to solve problems beyond traditional engineering, combining logical thinking and creativity to build practical solutions. I enjoy learning new technologies and developing applications that address real-world challenges.",
  ],
  skills: [
    { group: "Frontend", items: ["React", "JavaScript", "HTML", "CSS"] },
    {
      group: "Backend",
      items: ["Node.js", "Express", "REST APIs", "JWT authentication"],
    },
    {
      group: "Data and AI",
      items: ["MySQL", "Retrieval-Augmented Generation (RAG)"],
    },
    { group: "Tools", items: ["Git and GitHub", "Postman", "VS Code"] },
    {
      group: "Engineering",
      items: [
        "SolidWorks, 3D CAD Modeling, Mechanical Design, Machine Design, Engineering Analysis",
      ],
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
    github: "https://github.com/benyamabera/Evangadi_forum.git0",
    live: "https://evangadi-forum.app.aletcloud.com",
  },
  {
    id: "netflix-clone",
    title: "Netflix Clone",
    description:
      "A movie browsing app inspired by Netflix, showing titles and posters in category rows using live data from TMDB. Built the React frontend and connected it to the TMDB API. ",
    tech: ["React · Vite · TMDB API · CSS · Vercel"],
    role: "",
    github: "https://github.com/benyamabera/Neflix_clone.git",
    live: "https://neflix-clone-ochre.vercel.app/",
  },
  {
    id: "chatgpt-clone",
    title: "ChatGPT Clone",
    description:
      "An AI chat app that answers questions using Google's Gemini and saves the conversation history in a database.  Built the full stack: React frontend, Express API, MySQL, Gemini integration.",
    tech: ["React · Vite · Node.js · Express · MySQL · Gemini API"],
    role: "",
    github: "https://github.com/benyamabera/Chatgpt_clone.git",
    live: "https://chatgpt-clone.app.aletcloud.com/",
  },
];
x;
