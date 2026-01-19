import { useNavigate, useSearchParams } from "react-router-dom"
import { categories } from "../articlesData"
import { MdArrowBack } from "react-icons/md";
import { useContext } from "react";
import { GlobalData } from "../context/global";

const Article = () => {
    const [params, setParams] = useSearchParams();
    const [category, id] = [params.get('category'), params.get('id')];
    const navigate = useNavigate();
    const { currentArticle } = useContext(GlobalData)

    return (
        <div className="w-full p-5">
            <MdArrowBack onClick={() => navigate(-1)} className="text-blue-400 cursor-pointer" size={25} />
            <h1 className="text-2xl font-bold my-5 capitalize">{currentArticle?.title}</h1>
            <span className="text-sm text-slate-300">Source: https://www.yourcovidrecovery.nhs.uk/what-is-covid-19/long-covid/</span>
            <p className="p-2 font-semibold text-md">COVID-19 is the name of the disease caused by the novel coronavirus, SARS-CoV-2, and is short
                for Coronavirus Disease 2019 (COVID-19). SARS stands for Severe Acute Respiratory Syndrome.
                COVID-19 disease is an infection caused by a coronavirus.
            </p>
            <h2 className="font-bold text-lg capitalize">{currentArticle?.title}</h2>
            <p className="p-2 font-semibold text-md">Most infections with COVID resolve within the first 4 weeks.
                “Long COVID” is an informal term that is commonly used to describe signs and symptoms that
                continue or develop after an acute infection of COVID. Depending on how long you have ongoing
                symptoms for, it can be called one of 2 things:
            </p>
            <ul className="p-5 list-disc space-y-4">
                <li>Ongoing symptomatic COVID</li>
                <span>This is where your symptoms continue for more than 4 weeks. If your symptoms last for longer than 12 weeks, it will then be called;</span>
                <li>Post-COVID Syndrome</li>
                <span>This is where your ongoing symptoms continue for longer than 12 weeks and cannot be explained by any other condition.</span>
            </ul>
            <h3>Respiratory & Cardiovascular symptoms</h3>
            <ul className="p-5 list-disc space-y-4">
                <li>Breathlessness</li>
                <li>Cough</li>
                <li>Chest tightness</li>
                <li>Chest pain</li>
            </ul>

            <h3 className="font-bold text-lg">What should I expect during my recovery from COVID?</h3>
            <p className="p-2 text-md">The recovery time is different for everyone. The length of
                your recovery is not necessarily related to the severity of your initial illness
                or whether you were in hospital. If new or ongoing symptoms do occur and they are
                causing you concern, you should always seek medical advice and support. For additional
                information please see our When Do I Need To Seek Help page.
            </p>
        </div>
    )
}

export default Article