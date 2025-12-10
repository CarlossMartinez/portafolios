export default function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white p-6">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold">DigitalEvolution — Portafolio</h1>
        <nav className="space-x-4">
          <a href="/" className="hover:underline">
            Inicio
          </a>
          <a href="/projects" className="hover:underline">
            Proyectos
          </a>
          <a href="/contact" className="hover:underline">
            Contacto
          </a>
          <a href="/newsletter" className="hover:underline">
            Newsletter
          </a>
        </nav>
      </div>
    </header>
  );
}
