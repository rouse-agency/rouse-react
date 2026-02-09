export const offerings = [
  "Branding & visual identity",
  "User experience analysis",
  "Digital product design",
  "Cross platform mobile apps",
  "Responsive development",
  "Component libraries",
  "Creative copywriting",
];

export const metrics = [
  {
    value: "15 mln zł+",
    label: "Nasi klienci pozyskali",
    desc: "Wspieramy startupy i przedsiębiorstwa w pozyskaniu ponad 15 milionów złotych finansowania.",
  },
  {
    value: "97%",
    label: "Wskaźnik sukcesu",
    desc: "Konsekwentnie dostarczamy wyjątkowe wyniki, które przekraczają oczekiwania klientów.",
  },
  {
    value: "5 lat",
    label: "Na rynku",
    desc: "Pół dekady kształtowania cyfrowych doświadczeń i napędzania wzrostu biznesu.",
  },
];

export const processSteps = [
  {
    title: "Umów darmową rozmowę",
    desc: "Zacznij od wypełnienia krótkiego formularza, podając szczegóły potrzebne do rozpoczęcia pracy nad projektem.",
    image: "/assets/images/process-card-1-51a010.png",
  },
  {
    title: "Dodaj i ustal priorytety",
    desc: "Określ priorytety zadań i dodaj wymagania, abyśmy mogli skupić się na tym, co najważniejsze.",
    image: "/assets/images/process-card-2-31ddd4.png",
  },
  {
    title: "Odbierz gotowe projekty \u{1F389}",
    desc: "Otrzymaj dopracowane projekty gotowe do wdrożenia. Iterujemy, aż będziesz w pełni zadowolony.",
    image: "/assets/images/process-card-3-73ac24.png",
  },
];

export type TickerItem =
  | { type: "light"; text: string }
  | { type: "dark"; text: string }
  | { type: "icon"; src: string };

export const industries: { row1: TickerItem[]; row2: TickerItem[]; row3: TickerItem[] } = {
  row1: [
    { type: "light", text: "Restaurants" },
    { type: "light", text: "Homebuilders" },
    { type: "light", text: "Medical tech" },
    { type: "light", text: "SaaS" },
    { type: "dark", text: "Automotive" },
    { type: "icon", src: "/assets/images/ticker-icon-1-3123b7.png" },
  ],
  row2: [
    { type: "light", text: "Influencers" },
    { type: "dark", text: "Real estate" },
    { type: "light", text: "Web3 / Crypto" },
    { type: "light", text: "Micro SaaS" },
    { type: "light", text: "Hardwaare" },
  ],
  row3: [
    { type: "light", text: "Agencies" },
    { type: "light", text: "Agriculture" },
    { type: "dark", text: "Courses" },
    { type: "light", text: "Developer tools" },
    { type: "light", text: "Legal" },
    { type: "icon", src: "/assets/images/ticker-icon-2-73723b.png" },
  ],
};

export const logoTickerImages = [
  "https://framerusercontent.com/images/zq7QtP9hFr1YoxwqvyBK347hmOU.png",
  "https://framerusercontent.com/images/zZWP01APQrzMSjsmbsEQ7gmlMc.png",
  "https://framerusercontent.com/images/zuEM7Xh9zaRwQ45Lt9zb4TQ7nmA.png",
  "https://framerusercontent.com/images/Ka93pnMawHbTEI3Xk0jbAEMGA.png",
  "https://framerusercontent.com/images/PY8ILFxjRQqfBhycPaJ0bfXXM.png",
  "https://framerusercontent.com/images/R0WVtWCpzNL81eNF5wrZjUj7s0k.png",
];
