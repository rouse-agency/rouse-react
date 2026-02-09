export interface Testimonial {
  avatar: string;
  text: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    avatar: "/assets/images/testimonial-1.png",
    text: "Jestem pod ogromnym wrażeniem wyników i gorąco polecam Design Studio każdemu, kto chce podnieść poziom swojej marki i obecności online.",
    author: "Justin H.",
    role: "Szef Produktu | Apex",
  },
  {
    avatar: "/assets/images/testimonial-2.png",
    text: "Design studio sprawia, że jestem bardziej produktywny i realizuje zadania w ułamku czasu. Cieszę się, że znalazłem Design studio.",
    author: "Alex",
    role: "CEO | Copy Hero",
  },
  {
    avatar: "/assets/images/testimonial-3.png",
    text: "Design studio pomogło mojemu zespołowi i mnie trzymać się jednej linii. Wcześniej byliśmy wszędzie. Korzystanie z Design studio zdecydowanie zaoszczędziło nam czas i pieniądze.",
    author: "Maria A.",
    role: "Lider Marketingu | Cars International",
  },
  {
    avatar: "/assets/images/testimonial-4.png",
    text: "Design studio to przełom. Zamiast tonąć w niekończącym się łańcuchu maili, jest jasna i prosta odpowiedzialność, co oznacza, że zadania naprawdę są realizowane!",
    author: "Mario W.",
    role: "Prezes | Earth",
  },
];
