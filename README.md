# The Tavernkeeper — Web

Aplicação web (landing page) do **The Tavernkeeper**, um bot do Discord criado para **organizar raids/eventos de Neverwinter** de forma simples e visual.

Este repositório é **somente o site**: ele existe para apresentar o bot, explicar como usar, e publicar páginas de **Termos** e **Privacidade** (um requisito comum para listagens/uso público).

## Por que esse site existe

No Discord, bots podem ser excelentes em automação, mas usuários novos precisam de:

- Uma página clara explicando o que o bot faz
- Um “manual rápido” dos comandos
- Termos de Serviço e Política de Privacidade acessíveis
- Um site estável e fácil de hospedar

Este projeto resolve exatamente isso.

## O que você encontra aqui

- Home com descrição do bot e como usar
- Conteúdo **bilíngue (PT-BR/EN)** com seletor de idioma
- Rotas públicas:
	- `/` (Home)
	- `/privacy` (Política de Privacidade)
	- `/terms` (Termos de Serviço)

## Visão geral do bot (conforme descrito no site)

O site descreve o The Tavernkeeper como um bot que:

- Cria eventos (ex.: Trial 10 / Dungeon 5) a partir de um formulário
- Controla vagas por função **Tank / Healer / DPS**
- Mantém listas de **Bench** (reserva) e **Absence** (ausência)
- Tenta criar um **Discord Scheduled Event** com horário
- Publica e mantém um **Overview** de eventos em um canal
- Oferece painel **Manage** para admins (mover usuários, editar detalhes e realocar evento)

## Links

- Discord (convite): https://discord.gg/cbxHaygjmD
- Autor (GitHub): https://github.com/lucascanluiz

## Stack

- React
- TypeScript
- Vite
- React Router

## Requisitos

- Node.js (recomendado usar uma versão LTS)
- npm

## Como rodar localmente

Na raiz do projeto:

```bash
npm install
npm run dev
```

O Vite vai imprimir a URL local (ex.: `http://localhost:5173`).

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção (TypeScript + Vite)
- `npm run preview` — roda o build localmente (simula produção)
- `npm run lint` — executa ESLint

## Rotas

- `/` — página inicial (apresentação do bot e como usar)
- `/privacy` — política de privacidade
- `/terms` — termos de serviço

## Idioma (i18n)

- Idiomas: `pt-BR` e `en`
- Idioma padrão: `pt-BR`
- Preferência persistida no navegador via `localStorage` (chave `ttk.lang`)

As traduções ficam centralizadas em [src/i18n.ts](src/i18n.ts).

## Configuração

As constantes do projeto ficam em [src/config.ts](src/config.ts) (por exemplo: link do Discord e GitHub do autor).

### Variáveis de ambiente

Você pode configurar o avatar exibido na Home por variável `VITE_*`.

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_BOT_AVATAR_URL=https://sua-url-publica-do-avatar.png
```

Se não for definido, o projeto usa um fallback.

## Estrutura de pastas (resumo)

- `src/pages` — páginas (Home, Privacy, Terms)
- `src/components` — componentes reutilizáveis (Layout)
- `src/i18n.ts` — dicionário de traduções e chaves
- `src/LanguageProvider.tsx` — provider do idioma
- `src/config.ts` — configurações (URLs e avatar)
- `public/` — assets públicos

## Deploy (produção)

Este projeto é um site estático gerado pelo Vite e pode ser hospedado em qualquer lugar que sirva arquivos estáticos.

Build:

```bash
npm run build
```

O resultado fica em `dist/`.

Opções comuns de hospedagem:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- Qualquer servidor/serviço de static hosting

## Contribuição

Sugestões e melhorias são bem-vindas.

Fluxo recomendado:

1. Faça um fork
2. Crie uma branch
3. Rode `npm run lint` antes de abrir PR

## Créditos

Criado por **Lucas** (Irmão do Edu).

- GitHub: https://github.com/lucascanluiz

## Licença

Este projeto é distribuído sob a **Licença MIT**. Veja o arquivo [LICENSE](LICENSE).

