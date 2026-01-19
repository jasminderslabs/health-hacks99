import { useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
// import { categories } from "../articlesData";
import { IoCheckmarkOutline } from "react-icons/io5";
import { MdArrowBack } from "react-icons/md";
import { UpdateArticle } from "../helper/updateArticle";
import { GlobalData } from "../context/global";

const Progress = () => {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const [category, catID, artID, pID] = [params.get('category'), params.get('catid'), params.get('artid'), params.get('pid')];
    const { articles, setArticles } = useContext(GlobalData)
    const progressDivRef = useRef();
    const [completedArticles, setCompletedArticles] = useState(0);
    const width = progressDivRef?.current?.offsetWidth / articles?.length * completedArticles;

    useEffect(() => {
        if (articles.length) {
            const countCompletedArticles = articles.reduce((acc, { read }, index) => {

                return acc + read;
            }, 0);

            setCompletedArticles(countCompletedArticles);
        }
        const getArticlesFromStorage = JSON.parse(sessionStorage.getItem('articles') || []);
        setArticles(getArticlesFromStorage)
    }, []);

    useEffect(() => {
        if (articles.length) {
            const countCompletedArticles = articles.reduce((acc, { read }, index) => {
                return acc + read;
            }, 0);

            setCompletedArticles(countCompletedArticles);
        }
    }, [articles])


    const handleReadArticle = (ID) => {

        let isRead = false;
        const updatedArticles = articles.map((article, ind) => {
            if (ID === article.id && !article.read) {
                setCompletedArticles(prev => prev + 1);
                isRead = true;
                return {
                    ...article,
                    read: true,
                }

            }
            return article;
        });

        if (isRead) {
            setArticles(updatedArticles);
            UpdateArticle(pID, catID, ID);
            sessionStorage.setItem('articles', JSON.stringify(updatedArticles))
        }
    }




    return (
        <div className="w-full h-full ">
            <div className="relative w-full flex justify-center  items-center p-5 bg-blue-400">
                <MdArrowBack onClick={() => navigate(-1)} className="absolute left-10 text-white cursor-pointer " size={25} />
                <span className="text-2xl text-white font-extrabold capitalize">{category}</span>
            </div>
            {/*Progress bar */}
            <div className="flex flex-col p-5 gap-5">
                <div className="flex items-center gap-10">
                    <span className="text-xl text-blue-400 font-bold">Progress</span>
                    <span className="text-md font-light">({parseInt((completedArticles / articles?.length) * 100)} % completed)</span>
                </div>
                <div ref={progressDivRef} className="relative w-full border rounded-full h-5">
                    <div className="bg-blue-500 rounded-full h-full absolute left-0 top-0 overflow-hidden"
                        style={{
                            width: `${width}px`
                        }}
                    ></div>
                </div>
            </div>
            {/* Cards data shown */}
            <div className="w-full flex flex-col gap-5 overflow-hidden">
                {

                    articles?.map((obj, index) => {
                        return <Card key={index} {...obj} index={index} category={category} handleReadArticle={handleReadArticle} />
                    })
                }
            </div>
        </div>
    )
}

export default Progress;



const Card = ({ src = '/card-image.png', title, type, read, handleReadArticle, id, category }) => {
    const { setCurrentArticle } = useContext(GlobalData)

    return (
        <Link to={`/article?category=${category}&id=${id}`}
            onClick={() => {
                handleReadArticle(id);
                setCurrentArticle({
                    title,
                    read,
                    type,
                    category,
                    src
                });
            }}>
            <div className=" shadow-md h-32  rounded-xl flex gap-10 items-start ">
                <div className="h-full">
                    <img src={src} alt={title} className=" w-full h-full rounded-xl" />
                </div>
                <div className="flex gap-5 px-2 flex-col-reverse">
                    <span
                        className={`${read ? 'bg-green-400 text-white' : null} 
                    capitalize border border-slate-300 text-slate-400 
                    rounded-full flex gap-1 items-center w-fit px-3 text-sm`}
                    >
                        {read && <IoCheckmarkOutline size={16} />}
                        {type}</span>
                    <span className=" capitalize text-md text-slate-900">{title}</span>
                </div>
            </div>
        </Link >

    )
}
