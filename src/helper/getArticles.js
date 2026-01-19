import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "../fireabaseConfig";

export const getArticles = async (id) => {
  try {
    if (!id) {
      alert("Please provide ID");
      return;
    }
    const categoriesRef = collection(db, "health-hacks", id, "categories");
    const docs = await getDocs(categoriesRef);
    const docId = [];
    docs.forEach((doc) =>
      docId.push({ ID: doc.id, categoryName: doc.data().name })
    );

    const articles = docId.map(async ({ ID, categoryName }) => {
      const articlesRef = collection(
        db,
        "health-hacks",
        id,
        "categories",
        ID,
        "articles"
      );

      const docs = await getDocs(articlesRef);
      const obj = { categoryName, articles: [] };
      docs.docs.forEach((article) => {
        obj.articles.push({ ...article.data(), id: article.id });
        obj.categoryID = ID;
      });
      return obj;
    });

    const data = await Promise.all(articles);
    return data;
  } catch (error) {
    console.log(error.code);
    alert(error.code.replace(/-/g, " "));
  }
};
