export interface Product {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: { label: string; value: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: { headline: string; body: string };
  textureSection: { headline: string; body: string };
  experienceSection: { headline: string; body: string };
  buyNowSection: { benefits: string[]; ml: string };
}

export const products: Product[] = [
  {
    id: "novidades",
    name: "NOVIDADES",
    subName: "Descubra as inovações em beleza para esta temporada.",
    price: "Coleção Exclusiva",
    description: "Explore as novas adições que vão transformar a sua rotina de beleza.",
    folderPath: "/images/novidades",
    themeColor: "#000000",
    gradient: "from-[#FDFBF7] to-[#F5EEDC]",
    features: ["Alta Performance", "Tecnologia de Ponta", "Ingredientes Raros", "Resultados Imediatos"],
    stats: [
      { label: "Inovação", value: "Máxima" },
      { label: "Qualidade", value: "Premium" },
      { label: "Design", value: "Exclusivo" }
    ],
    section1: { title: "FUTURO", subtitle: "A próxima geração de cuidados de beleza." },
    section2: { title: "CIÊNCIA", subtitle: "Fórmulas desenvolvidas por especialistas." },
    section3: { title: "LUXO", subtitle: "O toque premium que você merece." },
    section4: { title: "DESCOBERTA", subtitle: "Experimente algo totalmente novo hoje." },
    detailsSection: { headline: "Lançamentos Especiais", body: "Reunimos as mais recentes inovações tecnológicas e ingredientes raros para criar uma linha que redefine o que é possível na cosmética." },
    textureSection: { headline: "Experiência Sensorial", body: "Cada novo produto foi desenvolvido para oferecer texturas surpreendentes e resultados imediatos, elevando a sua rotina a um novo patamar." },
    experienceSection: { headline: "Coleção Limitada", body: "Não perca a chance de experimentar as novidades antes de todo mundo." },
    buyNowSection: { benefits: ["Acesso Antecipado", "Kits Especiais", "Edição Limitada"], ml: "Diversos" }
  },
  {
    id: "gloss-radiance",
    name: "Gloss Radiance",
    subName: "Mirror shine with weightless comfort.",
    price: "$38",
    description: "Experience the ultimate hydration and brilliant glow in a single swipe.",
    folderPath: "/images/gloss-radiance",
    themeColor: "#D4AF37",
    gradient: "from-[#FDFBF7] to-[#F5EEDC]",
    features: ["Non-sticky formula", "24H Hydration", "Vegan & Cruelty-free", "Peptide-infused"],
    stats: [
      { label: "Shine", value: "High" },
      { label: "Wear", value: "8 Hrs" },
      { label: "Finish", value: "Glass" }
    ],
    section1: { title: "MIRROR SHINE", subtitle: "A finish that reflects light from every angle." },
    section2: { title: "WEIGHTLESS", subtitle: "Comfort that lasts, without the stickiness." },
    section3: { title: "HYDRATION", subtitle: "Infused with peptides for plump, healthy lips." },
    section4: { title: "RADIANCE", subtitle: "Your signature glow, amplified." },
    detailsSection: { headline: "The Science of Shine", body: "Formulated with an advanced blend of squalane and hyaluronic acid." },
    textureSection: { headline: "Silky Smooth", body: "Glides effortlessly across your lips, leaving a veil of color and care." },
    experienceSection: { headline: "A Ritual of Beauty", body: "Elevate your daily routine with a touch of pure luxury." },
    buyNowSection: { benefits: ["Free Shipping", "Complimentary Engraving", "30-Day Returns"], ml: "8 ml / 0.27 oz" }
  },
  {
    id: "haircare-3in1",
    name: "CAPILAR",
    subName: "Cuide dos seus fios com tecnologia de ponta.",
    price: "Linha Completa",
    description: "Descubra a linha capilar Garoyal Beauty: tratamentos de alta performance para cabelos radiantes e saudáveis.",
    folderPath: "/images/haircare-3in1",
    themeColor: "#C0A080",
    gradient: "from-[#FAFAFA] to-[#EAEAEA]",
    features: ["Proteção Térmica", "Nutrição Profunda", "Sem Resíduos", "Filtro UV"],
    stats: [
      { label: "Reparação", value: "Profunda" },
      { label: "Proteção", value: "Alta" },
      { label: "Sensação", value: "Leve" }
    ],
    section1: { title: "REPARAÇÃO", subtitle: "Reconstrói pontas e restaura a vitalidade dos fios." },
    section2: { title: "PROTEÇÃO", subtitle: "Escudo contra o calor e agressões externas." },
    section3: { title: "BRILHO", subtitle: "Adiciona luminosidade intensa e duradoura." },
    section4: { title: "TRANSFORMAÇÃO", subtitle: "Cabelos que parecem completamente renovados." },
    detailsSection: { headline: "Infusão Botânica", body: "Rico em óleos de argan e camélia para nutrir de dentro para fora." },
    textureSection: { headline: "Névoa Ultra-Fina", body: "Dispersa uniformemente sem pesar nos fios." },
    experienceSection: { headline: "Perfeição de Salão", body: "Cuidado profissional no conforto da sua casa." },
    buyNowSection: { benefits: ["Entrega Expressa", "Amostras Exclusivas", "Reposição Automática"], ml: "150 ml / 5.0 oz" }
  }
];
