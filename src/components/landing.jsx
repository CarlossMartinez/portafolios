export default function Landing() {
  return (
    <section className="max-w-5xl mx-auto py-16 px-4 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-4xl font-bold mb-4">
          Hola, soy Carlos Martínez Serrano
        </h2>
        <p className="text-lg mb-4 text-gray-700">
          Desarrollador Frontend en DigitalEvolution S.A.
        </p>
        <p className="mb-6">
          Aquí encontraras mi portafolio con los proyectos, como contactar via
          mail y un newsletter mensual.
        </p>
        <a
          href="/projects"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg mr-3"
        >
          Ver proyectos
        </a>
        <a href="/contact" className="border px-4 py-2 rounded-lg">
          Contacte
        </a>
      </div>
    </section>
  );
}
