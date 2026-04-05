// import card_5  from "../assets/card_5.png";

export default function NewArtifacts() {
    return (
        <section className="px-16 py-20">
            <h2 className="text-3xl mb-10">Новые артефакты</h2>

            <div className="grid grid-cols-3 gap-10">
                <div className="col-span-2 grid grid-cols-3 gap-6">
                    <img src="/src/assets/Frame.svg" />
                </div>
                <div className="bg-lime-400 text-black p-8">
                    <h3 className="mb-4">Kurische Nehrung 24</h3>
                    <p className="text-sm mb-6">
                       Вот вам яркий пример современных тенденций - начало повседневной работы по формированию позиции выявляет срочную потребность методов управления процессами. 
Есть над чем задуматься: представители современных социальных резервов своевременно верифицированы.
                    </p>
                    <button className="border-b border-black">Читать далее →</button>
                </div>
            </div>
        </section>
    )
}