export interface Testimonial {
  avatar: string;
  text: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    avatar: "https://framerusercontent.com/images/1pyArhiW06CK6xkPCSZJ86VsoWQ.png",
    text: "Jestem pod ogromnym wrażeniem wyników. Zespół dostarczył projekty, które przerosły nasze oczekiwania i znacząco wpłynęły na nasze metryki biznesowe.",
    author: "Justin H.",
    role: "Szef Produktu | Apex",
  },
  {
    avatar: "https://framerusercontent.com/images/1pyArhiW06CK6xkPCSZJ86VsoWQ.png",
    text: "Design studio sprawia, że jestem bardziej produktywny. Ich podejście do designu jest wyjątkowe i przynosi realne rezultaty.",
    author: "Alex",
    role: "CEO | Copy Hero",
  },
  {
    avatar: "https://framerusercontent.com/images/1pyArhiW06CK6xkPCSZJ86VsoWQ.png",
    text: "Design studio pomogło mojemu zespołowi osiągnąć nowe cele. Profesjonalizm i kreatywność na najwyższym poziomie.",
    author: "Maria A.",
    role: "Lider Marketingu | Cars International",
  },
  {
    avatar: "https://framerusercontent.com/images/1pyArhiW06CK6xkPCSZJ86VsoWQ.png",
    text: "Design studio to przełom. Zupełnie nowa jakość designu, która przynosi wymierne efekty dla naszego biznesu.",
    author: "Mario W.",
    role: "Prezes | Earth",
  },
];
