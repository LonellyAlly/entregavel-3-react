# Entregável 3 - Carrinho de compras

## Como rodar

```bash
npm install
npm run dev
```

## O que foi implementado

- **Parte 1:** contador com `useState` (`Contador.jsx`).
- **Parte 2:** lista de produtos, adição e remoção com spread operator, total e retorno visual no botão.
- **Parte 3:** checkout com validação do nome, borda vermelha e mensagem de erro.

## Reflexão

**Por que não devemos mutar o estado diretamente e qual a importância do spread operator?**

O React decide se precisa renderizar de novo comparando o valor anterior do estado com o novo (com `Object.is`). `carrinho.push(item)` altera o mesmo array, então a referência não muda. Se esse array for passado à função atualizadora, o React entende que nada mudou e a tela fica desatualizada. A mutação também altera o valor usado por renderizações anteriores, o que causa erros difíceis de rastrear.

`[...carrinho, item]` cria um **novo** array com os itens antigos e o novo. A referência muda, o React detecta a atualização e o estado anterior continua intacto. O mesmo vale para objetos: `{ ...item, quantidade: 2 }` cria uma cópia com o campo alterado.

O spread faz uma cópia rasa: objetos dentro do array continuam sendo os mesmos, por isso o item alterado também precisa ser copiado.
