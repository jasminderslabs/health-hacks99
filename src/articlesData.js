const article = {
  title: "what is long covid?",
  read: false,
  type: "article",
  src: "/card-image.png",
};
export const categories = [
  {
    name: "general",
    articles: Array.from({ length: 3 }, () => article),
    completed: 0,
  },
  {
    name: "my care",
    articles: Array.from({ length: 10 }, () => article),
    completed: 0,
  },
];
