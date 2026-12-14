import { useEffect, useState } from 'react'
import Button from './Button.jsx'
import { formatar } from '../formatar.js'

export default function Produto({ produto, onAdicionar }) {
  const [adicionado, setAdicionado] = useState(false)

  // Volta o botão ao normal; o retorno cancela o timer se o componente sair da tela
  useEffect(() => {
    if (!adicionado) return
    const timer = setTimeout(() => setAdicionado(false), 1000)
    return () => clearTimeout(timer)
  }, [adicionado])

  function handleClick() {
    onAdicionar(produto)
    setAdicionado(true)
  }

  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <div>
        <p className="font-semibold">{produto.nome}</p>
        <p className="text-slate-600">{formatar(produto.preco)}</p>
      </div>
      <Button onClick={handleClick} className={adicionado ? '!bg-green-600' : undefined}>
        {adicionado ? 'Adicionado ✓' : 'Adicionar'}
      </Button>
    </li>
  )
}
