# 🎲 Sorteador de Números

Aplicação web para sortear números únicos dentro de um intervalo definido pelo usuário. Desenvolvida como projeto de estudo para praticar **TypeScript** com **React**.

---

## 📋 Deploy

Acesse o projeto em produção:
**[sorteador-numeros-indol-ten.vercel.app](https://sorteador-numeros-indol-ten.vercel.app/)**

---

## ✨ Funcionalidades

- Definir valor **mínimo** e **máximo** do intervalo
- Escolher a **quantidade** de números a sortear
- Garante números **únicos** (sem repetição) no resultado
- Opção para **ordenar** os resultados em ordem crescente
- **Validações** de entrada com mensagens de erro amigáveis
- Botão de **reset** para reiniciar o sorteio

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| [React](https://react.dev/) | 19 | Biblioteca de UI |
| [TypeScript](https://www.typescriptlang.org/) | 5.9 | Tipagem estática |
| [Vite](https://vite.dev/) | 7 | Bundler e dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Estilização utilitária |
| [shadcn/ui](https://ui.shadcn.com/) | — | Componentes de UI prontos |
| [Lucide React](https://lucide.dev/) | — | Ícones |

---

## 📁 Estrutura do Projeto

```
src/
├── App.tsx
├── main.tsx
├── components/
│   ├── Sorteador/
│   │   ├── Sorteador.tsx   # Componente raiz com toda a lógica de estado
│   │   ├── Inputs.tsx      # Campos de mínimo, máximo e quantidade
│   │   ├── Resultado.tsx   # Exibição dos números sorteados
│   │   ├── Botoes.tsx      # Botões de sortear e resetar
│   │   └── Options.tsx     # Opção de ordenação
│   └── ui/                 # Componentes de UI reutilizáveis (shadcn/ui)
│       ├── button.tsx
│       ├── card.tsx
│       ├── checkbox.tsx
│       ├── field.tsx
│       ├── input.tsx
│       ├── label.tsx
│       └── separator.tsx
└── lib/
    └── utils.ts
```

---

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- npm, yarn ou pnpm

### Passos

```bash
# Clone o repositório
git clone https://github.com/CrepaldiK/sorteador-numeros.git

# Acesse a pasta do projeto
cd sorteador-numeros

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Visualiza o build de produção localmente |
| `npm run lint` | Executa o linter (ESLint) |

---

## 🧠 Conceitos Praticados

Este projeto foi desenvolvido com foco em aprendizado. Os principais conceitos explorados foram:

**TypeScript**
- Tipagem de `props` de componentes com `interface`
- Tipagem de estado com generics (`useState<number[] | string>`)
- Tipagem de funções e callbacks (`(value: number) => void`)

**React**
- Gerenciamento de estado com `useState`
- Composição de componentes
- Passagem de estado e funções via props
- Renderização condicional

---

## 📋 Regras de Validação

| Condição | Mensagem de erro |
|---|---|
| Quantidade ≤ 0 | "A quantidade de números a sortear deve ser maior do que zero." |
| Mínimo > Máximo | "O número mínimo não pode ser maior do que o número máximo." |
| Quantidade > intervalo disponível | "A quantidade de números a sortear é maior do que o intervalo disponível." |

---
