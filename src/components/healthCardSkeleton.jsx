
const HealthCardSkeleton = () => {
    const cards = Array.from({ length: 2 }, (_, i) => i + 1)
    return (

        <>
            {
                cards.map((num) => {
                    return <div key={num} className="skeleton-shimmer bg-stone-50 border border-slate-100 h-36  w-100  rounded-xl cursor-pointer">
                        <div className="w-full flex gap-10  justify-evenly items-center p-5">
                            <span className="bg-slate-100 skeleton-shimmer h-24 w-24 rounded-2xl block"></span>
                            <span className="skeleton-shimmer w-36 h-5 rounded-full bg-slate-200"></span>
                        </div>
                    </div>
                })
            }
        </>

    )
}

export default HealthCardSkeleton