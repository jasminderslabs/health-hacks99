const CategorySkeleton = () => {
    const skeletonArray = Array.from({ length: 10 }, (_, index) => index + 1);
    const parenSkeleton = Array.from({ length: 2 }, (_, index) => index + 1);
    return (<>
        {
            parenSkeleton.map(() => {
                return (<div className="flex flex-col justify-between py-2 items-center w-full gap-5 mb-5">
                    <div className="w-full flex justify-between">
                        <span className="skeleton-shimmer  capitalize text-xl block w-32 h-10  rounded-full bg-slate-100"></span>
                        <span className=" skeleton-shimmer  w-32 h-10 rounded-full bg-slate-100 block">

                        </span>
                    </div>
                    <div className="flex flex-wrap gap-5">
                        {
                            skeletonArray.map((num) => {
                                return <CategoryCardSkeleton key={num} />
                            })
                        }
                    </div>
                </div>)
            })
        }
    </>
    )
}

const CategoryCardSkeleton = () => {

    return (

        <div className=" shadow-md min-h-56 rounded-xl flex flex-col gap-5 items-start border border-slate-100 max-w-52">
            <div className="skeleton-shimmer h-30 w-full rounded-2xl bg-slate-100">

            </div>
            <div className="flex gap-5 px-2 flex-col ">
                <span className="skeleton-shimmer  block w-20 h-5 rounded-full bg-slate-100"></span>
                <span className="skeleton-shimmer  block w-44 h-5 rounded-full bg-slate-100"></span>
            </div>
        </div>

    )
}

export default CategorySkeleton;