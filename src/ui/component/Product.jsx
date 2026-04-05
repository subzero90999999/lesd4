const items = [
    { img: 'Layer 11.svg', title: 'Fig. 1 (plant)' },
    { img: 'Layer 2.svg', title: 'Fig. 2 (flower)' },
    { img: 'Layer 3.svg', title: 'Fig. 3 (leaf)' },
    { img: 'Layer 4.svg', title: 'Fig. 4 (wood)' },
]


export default function Product() {
    return (
        <section className="px-16 py-20">
            <div className="grid grid-cols-4 gap-8">
                {items.map((i, idx) => (
                    <div key={idx} className="bg-[#223838] p-6">
                        <img src={`/src/assets/${i.img}`} className="mb-6" />
                        <h3 className="mb-4">{i.title}</h3>
                        <p className="text-xs opacity-60 mb-6">Описание элемента...</p>
                        <button className="border border-lime-400 text-lime-400 px-4 py-2 text-xs">
                            Подробнее
                        </button>
                    </div>
                ))}
            </div>
        </section>
    )
}