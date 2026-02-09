export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
  client: string;
  industry: string;
  testimonial: {
    avatar: string;
    text: string;
    author: string;
    role: string;
  };
  images: string[][];
}

export const projects: Project[] = [
  {
    slug: "lisek-app",
    title: "Lisek app",
    category: "Aplikacja mobilna",
    year: "2026",
    image: "https://framerusercontent.com/images/CmU5gYA9k6R2qtOOkSHD1pAHWM.png",
    description: "Lisek is Poland's leading q-commerce platform, delivering groceries and everyday essentials in minutes.",
    client: "Lisek Sp. z o.o.",
    industry: "Q-Commerce",
    testimonial: {
      avatar: "https://framerusercontent.com/images/1pyArhiW06CK6xkPCSZJ86VsoWQ.png",
      text: "Their team of talented designers and creatives not only improved the visual appeal of my website, but also implemented strategic design elements that kept visitors engaged and interested.",
      author: "CPO at Lisek",
      role: "CPO at Lisek",
    },
    images: [
      [
        "https://framerusercontent.com/images/5o18P1NtRErRqst8o5JEvoa1Qk.jpg",
        "https://framerusercontent.com/images/8CyG3nXwuiTb8uDQ7wfVnX5The8.jpg",
      ],
      [
        "https://framerusercontent.com/images/amwj99KRGobr9Gj6qvKVPVc6H0.jpg",
        "https://framerusercontent.com/images/YSFFIPqVrr2tIjlkHMC2PDbiDM.jpg",
      ],
    ],
  },
  {
    slug: "solstice",
    title: "Playmaker",
    category: "Branding",
    year: "2024",
    image: "https://framerusercontent.com/images/RorO3LNabEqw0LcF2l5kOHaxyVw.png",
    description: "Solstice is a SaaS platform designed to simplify project management for remote teams. The goal was to create a clean, intuitive interface that would allow users to manage tasks seamlessly.",
    client: "Playmaker Inc.",
    industry: "Branding",
    testimonial: {
      avatar: "https://framerusercontent.com/images/1pyArhiW06CK6xkPCSZJ86VsoWQ.png",
      text: "Their team of talented designers and creatives not only improved the visual appeal of my website, but also implemented strategic design elements that kept visitors engaged and interested.",
      author: "Andrew N.",
      role: "CPO at Playmaker",
    },
    images: [
      [
        "https://framerusercontent.com/images/3QevRByf3zCvf0sKpfavikr3U.jpg",
        "https://framerusercontent.com/images/Lfi94dCZ2BYqa5szMar8gPWguMw.jpg",
      ],
      [
        "https://framerusercontent.com/images/chCwxdZpawjQ2DAMGZy8vsPtIg.jpg",
        "https://framerusercontent.com/images/jMcDOHyT4DwloS3oGXfQHWbzYZ4.jpg",
      ],
    ],
  },
  {
    slug: "klara",
    title: "Wishdrop",
    category: "Projektowanie produktu",
    year: "2023",
    image: "https://framerusercontent.com/images/9CeMb4yS5PIWXOlmnj19FxskbI.jpg",
    description: "Klara is a comprehensive design system and product design project for a modern e-commerce platform.",
    client: "Wishdrop",
    industry: "E-commerce",
    testimonial: {
      avatar: "https://framerusercontent.com/images/1pyArhiW06CK6xkPCSZJ86VsoWQ.png",
      text: "Their team of talented designers and creatives not only improved the visual appeal of my website, but also implemented strategic design elements that kept visitors engaged and interested.",
      author: "Anna K.",
      role: "CEO at Wishdrop",
    },
    images: [
      [
        "https://framerusercontent.com/images/cpjcIAk6SUY4MNtCFmARt39GE.jpg",
        "https://framerusercontent.com/images/Cw8Vdfho5YTBQvlIeFKOfSFAyJ8.jpg",
      ],
      [
        "https://framerusercontent.com/images/i7AAfGuAMw3i2nhPsu8bHkvt2wk.jpg",
        "https://framerusercontent.com/images/C0tltaUnXjXsIMutPiFUtFaulKs.jpg",
      ],
    ],
  },
  {
    slug: "mango",
    title: "Mango",
    category: "Design",
    year: "2024",
    image: "https://framerusercontent.com/images/w9IsZbxonpPnF39QAvrTuMUA6Tw.png",
    description: "A comprehensive brand redesign and digital presence transformation.",
    client: "Mango Studio",
    industry: "Design",
    testimonial: {
      avatar: "https://framerusercontent.com/images/1pyArhiW06CK6xkPCSZJ86VsoWQ.png",
      text: "Design studio pomogło mojemu zespołowi osiągnąć nowe cele.",
      author: "Maria A.",
      role: "Lider Marketingu",
    },
    images: [
      [
        "https://framerusercontent.com/images/w9IsZbxonpPnF39QAvrTuMUA6Tw.png",
        "https://framerusercontent.com/images/w9IsZbxonpPnF39QAvrTuMUA6Tw.png",
      ],
      [
        "https://framerusercontent.com/images/w9IsZbxonpPnF39QAvrTuMUA6Tw.png",
        "https://framerusercontent.com/images/w9IsZbxonpPnF39QAvrTuMUA6Tw.png",
      ],
    ],
  },
];

export const workPageProjects = [
  {
    slug: "lisek-app",
    image: "https://framerusercontent.com/images/CmU5gYA9k6R2qtOOkSHD1pAHWM.png",
    alt: "Lisek App",
    category: "Aplikacja mobilna",
    year: "2026",
    title: "Lider polskiego rynku q-commerce z ponad 5 mln zamówień",
  },
  {
    slug: "solstice",
    image: "https://framerusercontent.com/images/RorO3LNabEqw0LcF2l5kOHaxyVw.png",
    alt: "Playmaker",
    category: "Branding",
    year: "2024",
    title: "Playmaker",
  },
  {
    slug: "klara",
    image: "https://framerusercontent.com/images/9CeMb4yS5PIWXOlmnj19FxskbI.jpg",
    alt: "Wishdrop",
    category: "Projektowanie produktu",
    year: "2023",
    title: "Wishdrop",
  },
  {
    slug: "mango",
    image: "https://framerusercontent.com/images/w9IsZbxonpPnF39QAvrTuMUA6Tw.png",
    alt: "Mango",
    category: "Design",
    year: "2024",
    title: "Mango",
  },
];
