import { useState } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'

export default function Checkout({ carrinhoVazio, onFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()

    if (!nome.trim()) {
      setErro('Informe seu nome.')
      return
    }

    if (carrinhoVazio) {
      setErro('')
      onFinalizar(null)
      return
    }

    onFinalizar(nome.trim())
    setNome('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <Input
        label="Nome"
        value={nome}
        erro={erro}
        onChange={(e) => {
          setNome(e.target.value)
          setErro('')
        }}
      />
      <Button type="submit">Finalizar compra</Button>
    </form>
  )
}
