import { useState } from 'react'
import Alert from './components/Alert.jsx'
import Card from './components/Card.jsx'
import Carrinho from './components/Carrinho.jsx'
import Checkout from './components/Checkout.jsx'
import Contador from './components/Contador.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Produto from './components/Produto.jsx'

// Preços em centavos, para evitar erros de arredondamento
const produtos = [
  { id: 1, nome: 'Teclado mecânico', preco: 24990 },
  { id: 2, nome: 'Mouse sem fio', preco: 8990 },
  { id: 3, nome: 'Headset', preco: 17950 },
]

export default function App() {
  const [carrinho, setCarrinho] = useState([])
  const [aviso, setAviso] = useState(null)

  function adicionar(produto) {
    setAviso(null)
    setCarrinho((atual) => {
      const existe = atual.some((item) => item.id === produto.id)
      if (!existe) return [...atual, { ...produto, quantidade: 1 }]
      return atual.map((item) =>
        item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
      )
    })
  }

  function remover(id) {
    setCarrinho((atual) =>
      atual
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0),
    )
  }

  function finalizar(nome) {
    if (!nome) {
      setAviso({ variant: 'warning', texto: 'Adicione um produto antes de finalizar.' })
      return
    }
    setCarrinho([])
    setAviso({ variant: 'success', texto: `Pedido confirmado. Obrigado, ${nome}!` })
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <Header titulo="Carrinho de compras" />

      <main className="mx-auto w-full max-w-xl flex-1 space-y-4 p-4">
        <Card titulo="Contador" descricao="Exercício guiado com useState.">
          <Contador />
        </Card>

        <Card titulo="Produtos">
          <ul className="divide-y divide-slate-200">
            {produtos.map((produto) => (
              <Produto key={produto.id} produto={produto} onAdicionar={adicionar} />
            ))}
          </ul>
        </Card>

        <Card titulo="Carrinho">
          <Carrinho itens={carrinho} onRemover={remover} />
        </Card>

        <Card titulo="Checkout">
          <Checkout carrinhoVazio={carrinho.length === 0} onFinalizar={finalizar} />
          {aviso && <Alert variant={aviso.variant}>{aviso.texto}</Alert>}
        </Card>
      </main>

      <Footer texto="Feito por Guilherme Pinho Belém" />
    </div>
  )
}
