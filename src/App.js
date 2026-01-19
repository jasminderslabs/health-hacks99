import { Route, Routes } from "react-router-dom";
import Category from "./components/category";
import Header from "./components/header";
import HealthCards from "./components/healthCards";
import Progress from "./components/progress";
import Article from "./components/article";
import { useEffect, useState } from "react";
import { categories } from "./articlesData";
import { getHealthCards } from "./helper/getHealthCards";

function App() {
  const [data, setData] = useState(categories);
  const [fetchedCards, setFetchedCards] = useState(
    JSON.parse(sessionStorage.getItem("cards")) || []
  );

  useEffect(() => {
    if (fetchedCards == false) {
      (async () => {
        const fetchedData = await getHealthCards();
        setFetchedCards(fetchedData);

        sessionStorage.setItem("cards", JSON.stringify(fetchedData));
      })();
    }
  }, []);

  return (
    <div className="">
      <Header data={fetchedCards} />
      <Routes>
        <Route path="/" element={<HealthCards cards={fetchedCards} />} />
        <Route exact path="/category" element={<Category data={data} />} />
        <Route
          exact
          path="/progress"
          element={<Progress data={data} setData={setData} />}
        />
        <Route exact path="/article" element={<Article />} />
      </Routes>
    </div>
  );
}

export default App;
