export type Guide = {
  slug: string;
  title: string;
  subtitle: string;
  fish: string;
  region: string;
  season: string;
  distance: number;
  duration: string;
  difficulty: number;
  transport: string;
  format: string;
  price: number;
  budgetMin: number;
  budgetMax: number;
  image: string;
  featured?: boolean;
  vip?: boolean;
};

export const guides: Guide[] = [
  {
    slug: "paliya",
    title: "Палия",
    subtitle: "Система из четырёх труднодоступных озёр",
    fish: "Палия",
    region: "Мурманская область",
    season: "Июль — сентябрь",
    distance: 13.56,
    duration: "2–3 дня",
    difficulty: 6,
    transport: "Легковой автомобиль + пешком",
    format: "Озёра · берег",
    price: 3490,
    budgetMin: 35000,
    budgetMax: 70000,
    image: "/kola-hero.png",
    featured: true,
    vip: true,
  },
  {
    slug: "kumzha",
    title: "Кумжа",
    subtitle: "Тундровая река и озёрные плёсы",
    fish: "Кумжа",
    region: "Центральный Кольский",
    season: "Июнь — сентябрь",
    distance: 8.2,
    duration: "1–2 дня",
    difficulty: 4,
    transport: "Внедорожник + пешком",
    format: "Река · озеро",
    price: 2990,
    budgetMin: 25000,
    budgetMax: 60000,
    image: "/kola-hero.png",
  },
  {
    slug: "harius",
    title: "Хариус",
    subtitle: "Маршрут выходного дня по каменистой реке",
    fish: "Хариус",
    region: "Южный Кольский",
    season: "Июнь — октябрь",
    distance: 5.8,
    duration: "1 день",
    difficulty: 3,
    transport: "Легковой автомобиль",
    format: "Река · берег",
    price: 1990,
    budgetMin: 5000,
    budgetMax: 20000,
    image: "/kola-hero.png",
  },
];
