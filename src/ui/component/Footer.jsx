export default function Footer() {
    return (
        <footer className="px-16 py-20 bg-[#2b3f3f]">
            <h3 className="text-2xl mb-6">Помочь проекту</h3>
            <p className="text-sm opacity-70 max-w-xl mb-6">
                Экономическая повестка сегодняшнего дня...
            </p>
            <div className="flex gap-4">
                <input placeholder="Имя" className="px-4 py-2 bg-white text-black" />
                <input placeholder="Email" className="px-4 py-2 bg-white text-black" />
                <button className="bg-lime-400 text-black px-6">Отправить</button>
            </div>
        </footer>
    )
}