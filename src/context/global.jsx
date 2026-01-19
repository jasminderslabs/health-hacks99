import { createContext, useState } from "react";

export const GlobalData = createContext(null);

const ContextProvider = ({ children }) => {
    const [articles, setArticles] = useState([]);
    const [currentArticle, setCurrentArticle] = useState({});


    return (
        <GlobalData.Provider value={{
            articles, setArticles,
            currentArticle, setCurrentArticle
        }}>
            {children}
        </GlobalData.Provider>
    )
}

export default ContextProvider;