export default function Header({ titulo }) {
  return (
    <header className="bg-slate-900 p-6 text-center text-white">
      <h1 className="text-2xl font-bold">{titulo}</h1>
    </header>
  )
}
