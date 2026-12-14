import Button from './Button.jsx'
import { formatar } from '../formatar.js'

export default function Carrinho({ itens, onRemover }) {
  // O total é calculado a partir do carrinho, sem precisar de outro estado
  const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  if (itens.length === 0) {
    return <p className="text-slate-600">O carrinho está vazio. Adicione um produto.</p>
  }

  return (
    <>
      <ul className="divide-y divide-slate-200">
        {itens.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 py-2">
            <span>{item.quantidade} × {item.nome}</span>
            <Button variant="danger" onClick={() => onRemover(item.id)} aria-label={`Remover uma unidade de ${item.nome}`}>
              Remover
            </Button>
          </li>
        ))}
      </ul>
      <p className="text-right text-xl font-bold">Total: {formatar(total)}</p>
    </>
  )
}
