import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault(); // evita que el navegador recargue la página
    alert("✅ Mail enviado correctamente"); // muestra el alert
    // Aquí podrías añadir la lógica real de envío (API, backend, etc.)
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-6">Contacto</h2>
      <p className="text-gray-600 mb-6">Escríbeme completando el formulario.</p>
      <form className="grid gap-6" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm mb-1">Nombre</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            value={formData.nombre}
            onChange={(e) =>
              setFormData({ ...formData, nombre: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            className="w-full border p-2 rounded"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Mensaje</label>
          <textarea
            className="w-full border p-2 rounded h-32"
            value={formData.mensaje}
            onChange={(e) =>
              setFormData({ ...formData, mensaje: e.target.value })
            }
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Enviar
        </button>
      </form>
    </section>
  );
}
