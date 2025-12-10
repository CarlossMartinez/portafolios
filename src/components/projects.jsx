import { useEffect, useState } from "react";

//JSON de pruebas
export default function Projects() {
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    fetch("/JSON/projects.json")
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error("Error cargando JSON:", error));
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Proyectos</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p) => (
          <article key={p.id} className="bg-white shadow p-4 rounded-lg">
            <div className="h-40 bg-gray-200 rounded-lg mb-3 flex items-center justify-center">
              <img
                src={p.url}
                alt="Proyecte"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{p.desc}</p>
            <a className="text-indigo-600 text-sm" href="#">
              Ver más
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
