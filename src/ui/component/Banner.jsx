export default function Banner() {
  return (
    <section className="relative px-16 py-28 bg-[url('/src/assets/1_1.png')] bg-cover">
      <div className="max-w-xl">
        <h1 className="text-5xl leading-tight mb-6">
          Крупнейшая коллекция природных артефактов
        </h1>
        <p className="opacity-70 text-sm mb-8">
          Являясь всего лишь частью общей картины, интерактивные прототипы...
        </p>
        <button className="flex items-center gap-2 text-lime-400 border-b border-lime-400">
          Исследовать →
        </button>
      </div>
    </section>
  )
}