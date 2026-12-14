export default function Card({ titulo, descricao, children }) {
  return (
    <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold">{titulo}</h2>
      {descricao && <p className="text-slate-600">{descricao}</p>}
      {children}
    </section>
  )
}
