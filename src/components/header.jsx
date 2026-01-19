import { Link } from "react-router-dom"

const Header = ({ data }) => {
    return (
        <header className='w-full h-24 py-2'>
            <div className="w-full h-full border-b flex justify-between items-center px-5 pb-2 border-slate-300 shadow-md">
                <Link to='/' className="h-full block ">
                    <span className="h-full block ">
                        <img
                            src='/logo.png'
                            alt="health-hack-logo"
                            width={600}
                            className=" h-full w-full object-fill "

                        />
                    </span></Link>
                <div className="h-full ">
                    <ul className="h-full gap-20 flex items-center px-5 font-bold text-lg">
                        {
                            data.map(({ name, id }) => {
                                return <li key={id} className=" capitalize rounded-lg hover:text-blue-500 cursor-pointer border border-white hover:border-blue-500 p-2">
                                    <a href={`/category?id=${id}`}>{name}</a>
                                </li>
                            })
                        }

                    </ul>
                </div>
            </div>
        </header>
    )
}

export default Header