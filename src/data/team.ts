export interface TeamMember {
  name: string;
  role: string;
  row: 1 | 2;
  imagePath: string;
  linkedinHref: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Ritesh Arya",
    role: "Director & Business Head",
    row: 1,
    imagePath: "/images/team/ritesh-arya.jpg",
    linkedinHref: "https://linkedin.com",
  },
  {
    name: "Maksudan Sharma",
    role: "Chief Operating Officer",
    row: 1,
    imagePath: "/images/team/maksudan-sharma.jpg",
    linkedinHref: "https://linkedin.com",
  },
  {
    name: "Shalu Singh",
    role: "Chief Business Officer",
    row: 1,
    imagePath: "/images/team/shalu-singh.jpg",
    linkedinHref: "https://linkedin.com",
  },
  {
    name: "Vivek Kumar",
    role: "AI & Automation Head",
    row: 2,
    imagePath: "/images/team/vivek-kumar.jpg",
    linkedinHref: "https://linkedin.com",
  },
  {
    name: "Puranya Prashar",
    role: "Design & Creative Head",
    row: 2,
    imagePath: "/images/team/puranya-prashar.jpg",
    linkedinHref: "https://linkedin.com",
  },
  {
    name: "Aman Gupta",
    role: "Technology & Development Head",
    row: 2,
    imagePath: "/images/team/aman-gupta.jpg",
    linkedinHref: "https://linkedin.com",
  },
  {
    name: "Rahul k Verma",
    role: "Full-Stack Web Developer",
    row: 2,
    imagePath: "/images/team/rahul-k-verma.jpg",
    linkedinHref: "https://linkedin.com",
  },
];

export const PRINCIPLES = [
  {
    num: "01",
    title: "Curiosity",
    description: "Ask better questions before reaching for familiar answers.",
  },
  {
    num: "02",
    title: "Clarity",
    description: "Make ideas, decisions, and systems easier to understand.",
  },
  {
    num: "03",
    title: "Collaboration",
    description: "Build with people, not around them.",
  },
  {
    num: "04",
    title: "Craftsmanship",
    description: "Care about the details that shape the whole experience.",
  },
  {
    num: "05",
    title: "Progress",
    description: "Create work that helps the business move forward.",
  },
] as const;

export const ABOUT_PARAGRAPHS = [
  "Markzyn exists to help businesses turn ambitious ideas into clear, useful digital experiences and operational systems.",
  "The company was created around a practical belief: creative thinking, technology, and business understanding work better when they are connected from the start.",
  "Our aim is simple—to make complexity manageable and build work that helps businesses move forward with greater clarity.",
] as const;
