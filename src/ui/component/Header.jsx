export default function Header() {
  return (
    <header className="flex items-center justify-between px-16 py-6 border-b border-[#2f4444]">
      <div className="text-xl font-bold">F & B</div>
      <nav className="flex gap-10 text-sm opacity-80">
        <a>Каталог</a>
        <a>Галерея</a>
        <a>О лаборатории</a>
        <a>Контакты</a>
      </nav>
      <div className="flex gap-6">
        <img src="/src/assets/search.svg" className="w-4" />
        <img src="/src/assets/logIn.svg" className="w-4" />
      </div>
    </header>
  )
}