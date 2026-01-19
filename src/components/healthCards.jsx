
import { Link } from "react-router-dom";
import HealthCardSkeleton from "./healthCardSkeleton";
import { use, useState } from "react";
// import CategorySkeleton from "./categorySkeleton";

const HealthCards = ({ cards }) => {

    return (
        <section className='w-full  p-5 '>
            <div className='flex items-center gap-10'>
                {/* Card Component */}
                {
                    cards.length
                        ? cards?.map((data, index) => {
                            return <Card key={index} {...data} />
                        })
                        : <HealthCardSkeleton />
                }

            </div>


        </section>
    )
}

export default HealthCards;


const Card = ({ url, name, id }) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    return (
        <Link to={`/category?id=${id}`}>
            <div className=" bg-[#0057B7] w-100  rounded-xl cursor-pointer">
                <div className="w-full flex gap-10  justify-evenly items-center p-5">
                    <img src={url} alt="covid-image" className={`${imageLoaded ? 'block' : 'hidden'} aspect-square`} onLoad={() => setImageLoaded(true)} />
                    {
                        imageLoaded
                            ? null
                            : <span className="bg-slate-300 skeleton-shimmer h-21.75 w-21.75 rounded-2xl block"></span>

                    }

                    <h2 className="text-xl text-white font-extrabold capitalize">{name}</h2>
                </div>
            </div>
        </Link>
    )
}


