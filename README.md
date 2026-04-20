# API Transferências

Projeto desenvolvido em Node.js com Express para simular uma rota de transferências bancárias utilizando middlewares encadeados e testes automatizados.

## Funcionalidades

* Rota `POST /transferencias`
* Validação dos campos enviados
* Registro da requisição no terminal
* Verificação de limite diário
* Testes automatizados com Jest e Supertest

---

# Tecnologias utilizadas

* Node.js
* Express
* Jest
* Supertest
* Nodemon

---

# Estrutura do projeto

```text
api-transferencias/
├── middlewares/
│   ├── logger.mjs
│   ├── validarTransferencia.mjs
│   └── verificarSaldo.mjs
├── tests/
│   └── transferencias.test.mjs
├── server.mjs
├── package.json
└── README.md
```

---

# Pré-requisitos

Antes de começar, verifique se o Node.js está instalado:

```bash
node -v
npm -v
```

Se não estiver instalado, instale o Node.js no sistema.

---

# Instalação do projeto

No terminal, entre na pasta do projeto:

```bash
cd api-transferencias
```

Instale as dependências:

```bash
npm install
```

---

# Como executar o projeto

## Modo normal

```bash
npm start
```

## Modo desenvolvimento (reinicia automaticamente ao salvar arquivos)

```bash
npm run dev
```

Se tudo estiver correto, aparecerá:

```text
Servidor rodando em http://localhost:3000
```

---

# Como testar a rota manualmente

Com o servidor rodando, execute no terminal:

```bash
curl -X POST http://localhost:3000/transferencias \
-H "Content-Type: application/json" \
-d '{"valor":500,"contaOrigem":"123","contaDestino":"456"}'
```

Resposta esperada:

```json
{
  "mensagem": "Transferencia realizada com sucesso"
}
```

---

# Regras da rota

## Campos obrigatórios

* valor
* contaOrigem
* contaDestino

## Validações

* `valor` deve ser número
* `valor` deve ser maior que zero
* `contaOrigem` deve ser texto
* `contaDestino` deve ser texto
* contas devem ser diferentes
* valor máximo permitido: `1000`

---

# Erro de limite diário

Exemplo:

```bash
curl -X POST http://localhost:3000/transferencias \
-H "Content-Type: application/json" \
-d '{"valor":1500,"contaOrigem":"123","contaDestino":"456"}'
```

Resposta:

```json
{
  "erros": ["Limite diario excedido"]
}
```

---

# Como executar os testes automatizados

Os testes verificam:

* transferência válida
* limite excedido
* campo ausente
* contas iguais

Execute:

```bash
npm test
```

Resultado esperado:

```text
PASS tests/transferencias.test.mjs

✓ deve realizar transferencia com sucesso
✓ deve retornar erro ao exceder limite
✓ deve retornar erro se faltar campo
✓ deve retornar erro se contas forem iguais
```

---

# Comandos úteis

## Instalar dependências novamente

```bash
npm install
```

## Rodar servidor

```bash
npm start
```

## Rodar em modo desenvolvimento

```bash
npm run dev
```

## Rodar testes

```bash
npm test
```

---

# Observações

* O handler final da rota só executa se todos os middlewares chamarem `next()`.
* Se algum middleware retornar erro, a execução é interrompida.
* O logger imprime os dados da requisição no terminal.

---

# Autor

Gustavo Henrique Costa Pinto

Projeto acadêmico para prática de Node.js, Express, middlewares e testes automatizados.
