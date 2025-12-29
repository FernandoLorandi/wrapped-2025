import {ChevronDown} from "lucide-react";

export default function HomePage() {
    return (
        <div className="flex flex-col justify-center w-full min-h-screen bg-pink-200 rounded-4xl relative">
            <div className="flex flex-col gap-4 py-32 px-16 sm:items-start">
                <p className="uppercase w-full text-center italic font-mono">#mmtechwrapped</p>
                <h1 className="w-full text-center text-5xl font-semibold leading-14 tracking-tight text-black dark:text-zinc-50">
                    A retrospectiva de 2025 está pronta!
                </h1>
                <p className="text-center w-full text-lg leading-8 px-14 text-zinc-600 dark:text-zinc-400">
                    Descubra abaixo quais foram nossos principais números do ano.
                </p>
            </div>
            <div className="flex flex-col items-center content-center pb-32 absolute left-1/2 bottom-0 -translate-x-1/2">
                <p className="max-w-md text-lg leading-8 text-zinc-600"> Role para iniciar</p>
                <ChevronDown className="" />
            </div>
        </div>
    )
}