export type CatalogItem = {
  id: string;
  title: string;
  type: "game" | "movie";
  genre: string;
  rating: number;
  summary: string;
};

export const catalog: CatalogItem[] = [
  {
    id: "hades-ii",
    title: "Hades II",
    type: "game",
    genre: "Action · Adventure",
    rating: 9.2,
    summary: "Battle mythical foes in a fast-paced journey through the Underworld.",
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    type: "game",
    genre: "Adventure · Simulation",
    rating: 9.4,
    summary: "Build a new life on a farm while making friends in a charming small town.",
  },
  {
    id: "forza-horizon-5",
    title: "Forza Horizon 5",
    type: "game",
    genre: "Sports · Racing",
    rating: 9.0,
    summary: "Race hundreds of cars across the vibrant landscapes of an open-world Mexico.",
  },
  {
    id: "hollow-knight",
    title: "Hollow Knight",
    type: "game",
    genre: "Action · Adventure",
    rating: 9.1,
    summary: "Explore a mysterious underground kingdom in a hand-drawn action adventure.",
  },
  {
    id: "spider-verse",
    title: "Spider-Man: Across the Spider-Verse",
    type: "movie",
    genre: "Animation · Action",
    rating: 9.0,
    summary: "Miles Morales swings through the multiverse in a colorful superhero adventure.",
  },
  {
    id: "dune-part-two",
    title: "Dune: Part Two",
    type: "movie",
    genre: "Sci-Fi · Adventure",
    rating: 8.8,
    summary: "Paul Atreides joins the Fremen on a sweeping quest across the desert planet Arrakis.",
  },
  {
    id: "the-batman",
    title: "The Batman",
    type: "movie",
    genre: "Action · Crime",
    rating: 8.3,
    summary: "Batman follows a trail of riddles through the crime-ridden streets of Gotham City.",
  },
  {
    id: "everything-everywhere",
    title: "Everything Everywhere All at Once",
    type: "movie",
    genre: "Sci-Fi · Comedy",
    rating: 8.7,
    summary: "A laundromat owner discovers she must connect with alternate versions of herself to save the multiverse.",
  },
];
