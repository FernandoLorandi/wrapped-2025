export default function SquadStats() {
    return (
        <div className="grid grid-cols-2 gap-x-6 w-full mt-6">
            <div className="flex flex-col bg-[#503658] justify-between p-11 rounded-4xl relative">
                <span>
                    <img src="/aspas.svg" alt="Aspas de texto"/>
                <p className="text-end pl-32 text-xl text-[#E5ABBA]">
                    Chegou o momento de olhar para trás e ver o que construímos. Foram X projetos entregues em grande
                    estilo!
                    Não foi só quantidade, foi qualidade e muito empenho.</p>
                </span>
                <div className="flex flex-row items-baseline-last justify-end gap-4">
                    <h2 className="text-[#CFF469] text-[144px] leading-10 font-semibold">102</h2>
                    <p className="text-[#E5ABBA] text-xl leading-5">Projetos <br/> finalizados</p>
                </div>
                <img src="/stats-asset.svg" alt="imagem de apoio do card"
                     className="absolute bottom-0 left-0"/>
            </div>
            <div className="grid grid-cols-2 grid-rows-2 gap-x-6 gap-y-6 w-full">
                <div className="flex flex-col bg-[#503658] p-11 gap-8 rounded-4xl">
                    <p className="text-[#E5ABBA] text-xl">Pró Venda (Supply)</p>
                    <h2 className="text-[#CFF469] text-[144px] leading-36 font-semibold">19</h2>
                </div>

                <div className="flex flex-col bg-[#503658] p-11 gap-8 rounded-4xl">
                    <p className="text-[#E5ABBA] text-xl">MMTech</p>
                    <h2 className="text-[#CFF469] text-[144px] leading-36 font-semibold">19</h2>
                </div>

                <div className="flex flex-col bg-[#503658] p-11 gap-8 rounded-4xl">
                    <p className="text-[#E5ABBA] text-xl">Venda</p>
                    <h2 className="text-[#CFF469] text-[144px] leading-36 font-semibold">29</h2>
                </div>

                <div className="flex flex-col bg-[#503658] p-11 gap-8 rounded-4xl">
                    <p className="text-[#E5ABBA] text-xl">Projetos finalizados</p>
                    <h2 className="text-[#CFF469] text-[144px] leading-36 font-semibold">102</h2>
                </div>
            </div>
        </div>
    )
}
