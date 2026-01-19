import { IoCheckmarkOutline } from "react-icons/io5"
import { Link, useSearchParams } from "react-router-dom"
// import { getVideos } from "../helper/getVideos";
import { useContext, useEffect, useState } from "react";
import { getArticles } from "../helper/getArticles";
import { GlobalData } from "../context/global";
import CategorySkeleton from "./categorySkeleton";



const Category = () => {
    const [params] = useSearchParams();
    const id = params.get('id');
    const { setArticles } = useContext(GlobalData)
    const [fetchedData, setFetchData] = useState([]);


    const handleGetVideos = async () => {
        // getVideos(id);
        setFetchData(await getArticles(id));
    }
    console.log(fetchedData.length)
    useEffect(() => {
        handleGetVideos();
    }, []);

    const handleSetArticles = (articles) => {
        setArticles(articles);
        sessionStorage.setItem('articles', JSON.stringify(articles));
    }

    return (
        <div className="w-full h-full p-5">
            {
                fetchedData.length
                    ? fetchedData?.map(({ categoryName, articles, categoryID }, index) => {
                        return (
                            <div key={index} className="w-full flex flex-col mb-5"
                                onClick={() => handleSetArticles(articles)}>
                                <div className="flex justify-between py-2 items-center w-full">
                                    <span className="capitalize text-xl">{categoryName}</span>
                                    <Link to={`/progress?category=${categoryName}&catid=${categoryID}&pid=${id}`}
                                        className="border rounded-full text-center border-blue-400 text-blue-400 px-5 py-1" >
                                        view all
                                    </Link>
                                </div>

                                <div className="w-full flex h-full flex-wrap gap-5">
                                    {
                                        articles.map((data, index) => {
                                            return <Card key={index} {...data}
                                                catID={categoryID}
                                                parentID={id}
                                                category={categoryName} />
                                        })

                                    }
                                </div>
                            </div>
                        )
                    })
                    : <CategorySkeleton />
            }
        </div>
    )
}

export default Category;


const Card = ({ title, src = '/card-image.png', read, type, category, catID, id, parentID }) => {

    return (
        <Link to={`/progress?category=${category}&catid=${catID}&pid=${parentID}`} >
            <div className=" shadow-md min-h-56 rounded-xl flex flex-col gap-5 items-start ">
                <div>
                    <img src={src} alt={title} className="object-contain w-full h-full rounded-xl" />
                </div>
                <div className="flex gap-5 px-2 flex-col ">
                    <span
                        className={`${read ? 'bg-green-400 text-white' : null} 
                    capitalize border border-slate-300 text-slate-400 
                    rounded-full flex gap-1 items-center  w-fit px-3 text-sm`}
                    >
                        {read && <IoCheckmarkOutline size={16} />}
                        {type}</span>
                    <span className=" capitalize text-md text-slate-900 wrap-break-word max-w-50">{title}</span>
                </div>
            </div>
        </Link>
    )
}