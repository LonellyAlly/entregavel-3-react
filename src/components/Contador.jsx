import { useState } from 'react'
import Button from './Button.jsx'

// Parte 1: cada setValor agenda uma nova renderização com o valor atualizado
export default function Contador() {
  const [valor, setValor] = useState(0)

  return (
    <div className="flex items-center gap-3">
      <Button variant="secondary" onClick={() => setValor((v) => v - 1)} disabled={valor === 0} aria-label="Diminuir">−</Button>
      <output className="w-10 text-center text-2xl font-bold">{valor}</output>
      <Button variant="secondary" onClick={() => setValor((v) => v + 1)} aria-label="Aumentar">+</Button>
    </div>
  )
}
