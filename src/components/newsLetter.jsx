export default function Newsletter() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-6">Newsletter mensual</h2>
      <p className="text-gray-600 mb-6">
        Suscríbete para recibir nuestro boletín mensual.
      </p>
      <div className="mb-8">
        <details className="border rounded-lg p-4 bg-gray-50 cursor-pointer">
          <summary className="font-semibold text-lg">
            ¿Por qué deberías elegirnos?
          </summary>
          <ul className="mt-4 list-disc pl-6 text-gray-700 space-y-2">
            <li>Experiencia profesional y demostrable en el sector.</li>
            <li>Atención personalizada en cada proyecto.</li>
            <li>Transparencia total durante el proceso de trabajo.</li>
            <li>Entrega rápida con altos estándares de calidad.</li>
            <li>Soporte continuo y compromiso real con el cliente.</li>
          </ul>
        </details>
      </div>

      <form className="flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          placeholder="email@example.com"
          className="border p-2 flex-1 rounded"
        />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">
          Suscribirse
        </button>
      </form>
    </section>
  );
}
