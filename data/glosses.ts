export interface GlossItem {
  id: string;
  name: string;
  color: string;
  src: string;
  video: string;
  price: string;
  desc: string;
}

export const GLOSSES: GlossItem[] = [
  { id: "g1", name: "Baunilha", color: "#F3E5AB", src: "/gloss/Baunilha.png", video: "/gloss/backgroundvideo/baunilha.mp4", price: "59R$", desc: "Sabor doce e sofisticado de Baunilha para lábios irresistíveis e super hidratados." },
  { id: "g2", name: "Cereja", color: "#DE3163", src: "/gloss/Cereja.png", video: "/gloss/backgroundvideo/cereja.mp4", price: "59R$", desc: "Cor e sabor marcante da Cereja que realça a beleza natural com um brilho intenso." },
  { id: "g3", name: "Chiclete", color: "#FF69B4", src: "/gloss/Chiclete.png", video: "/gloss/backgroundvideo/chiclete.mp4", price: "59R$", desc: "Um toque divertido e nostálgico de Chiclete com muito brilho e duração prolongada." },
  { id: "g4", name: "Chocolate", color: "#7B3F00", src: "/gloss/Chocolate.png", video: "/gloss/backgroundvideo/chocolate.mp4", price: "59R$", desc: "Aromas irresistíveis de Chocolate em uma fórmula cremosa que nutre os seus lábios." },
  { id: "g5", name: "Morango", color: "#FC5A8D", src: "/gloss/Morango.png", video: "/gloss/backgroundvideo/morango.mp4", price: "59R$", desc: "Frescor e doçura do Morango, perfeito para um visual radiante em todos os momentos." },
  { id: "g6", name: "Tutifruti", color: "#9932CC", src: "/gloss/Tutifruti.png", video: "/gloss/backgroundvideo/tutifruti.mp4", price: "59R$", desc: "Uma explosão de sabor de Tutifruti, alegre, marcante e cheio de personalidade." },
];
