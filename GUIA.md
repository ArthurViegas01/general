# General 🎲

**Placar digital** para o jogo de dados **General** — construído com Vue 3, Pinia e Vue Router.

Os dados são físicos; o app registra categorias, calcula pontos e acompanha o placar de todos os jogadores.

---

## Pré-requisitos

| Ferramenta | Versão mínima |
|------------|---------------|
| Node.js    | 18+           |
| npm        | 9+            |

---

## Instalação e execução

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd general

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Abra o navegador em `http://localhost:5173` (ou o endereço exibido no terminal).

Para testar no celular conectado na mesma rede Wi-Fi, use o IP exibido no terminal (ex.: `http://192.168.x.x:5173`).

### Build para produção

```bash
npm run build       # gera a pasta dist/
npm run preview     # serve a build localmente para verificação
```

A pasta `dist/` pode ser publicada em qualquer hospedagem estática: **GitHub Pages**, Netlify, Vercel, etc.

---

## Estrutura do projeto

```
general/
├── index.html              # Entry HTML do Vite
├── vite.config.js          # Configuração do Vite + alias @/
├── package.json
├── .gitignore
│
└── src/
    ├── main.js             # Entry point — cria app, registra Pinia e Router
    ├── App.vue             # Root component — RouterView + transições de página
    │
    ├── assets/
    │   └── main.css        # Design tokens (CSS vars), reset e classes globais (.btn)
    │
    ├── constants/
    │   └── game.js         # Categorias, cores dos jogadores, constantes do jogo
    │
    ├── composables/        # Lógica reutilizável (sem componente)
    │   ├── useScoring.js   # Cálculo de pontuação — funções puras, testáveis
    │   ├── useModal.js     # Modal global com API baseada em Promise
    │   └── useToast.js     # Notificação toast global
    │
    ├── stores/
    │   └── game.js         # Pinia store — estado completo da partida
    │
    ├── router/
    │   └── index.js        # Vue Router — rotas e navigation guards
    │
    ├── components/
    │   ├── ui/             # Componentes de interface genéricos
    │   │   ├── AppModal.vue
    │   │   └── AppToast.vue
    │   │
    │   └── game/           # Componentes específicos do jogo
    │       ├── PlayerHeader.vue      # Cabeçalho com nome e rodada do jogador ativo
    │       ├── CategoryItem.vue      # Item de uma categoria (disponível / pontuada / ✕)
    │       ├── CategoryList.vue      # Lista completa das 11 categorias agrupadas
    │       ├── ScoringModal.vue      # Bottom-sheet para registrar pontos da jogada
    │       └── ScoreboardOverlay.vue # Overlay com placar de todos os jogadores
    │
    └── views/              # Páginas (conectadas ao Router)
        ├── HomeView.vue    # Tela inicial e regras
        ├── SetupView.vue   # Configuração de jogadores
        ├── GameView.vue    # Tela principal do jogo
        └── EndView.vue     # Resultados finais e pódio
```

---

## Stack e decisões técnicas

### Vue 3 + Composition API (`<script setup>`)
Toda a lógica usa a Composition API com a sintaxe `<script setup>` — a forma moderna e recomendada de escrever componentes Vue. Permite melhor organização, reutilização via composables e tipagem mais fácil com TypeScript futuramente.

### Pinia (gerenciamento de estado)
O store em `src/stores/game.js` usa a **Setup Store API** do Pinia (estilo Composition API), que é mais flexível e idiomática que a Options Store. O store expõe apenas o que precisa ser público — o que é privado (`_resetTurn`, `_saveToStorage`) permanece encapsulado.

### Vue Router com Hash History
Usa `createWebHashHistory()` para que a aplicação funcione em qualquer hospedagem estática sem configuração de servidor. URLs ficam no formato `/#/game`.

### Composables como singletons
`useModal` e `useToast` usam estado em nível de módulo (fora da função), o que cria um singleton global. Isso permite que qualquer componente consuma o mesmo estado sem precisar de `provide/inject` ou Pinia.

### Modal com Promise
`useModal.open()` retorna uma `Promise<boolean>`, permitindo escrever fluxos assíncronos de forma natural:
```js
const confirmed = await modal.open({ title: 'Confirmar?' })
if (confirmed) { /* ... */ }
```

### Fluxo de pontuação (sem dados virtuais)
O jogador joga os dados físicos e o app registra o resultado. `GameView` abre o `ScoringModal` ao tocar em uma categoria disponível. O modal calcula os pontos finais (com bônus de 1º arremesso) e chama `store.scoreCategory()`, que persiste a entrada e avança o turno.

### Separação de responsabilidades
- **`useScoring.js`** — lógica de pontuação pura (sem reatividade), fácil de testar unitariamente.
- **`stores/game.js`** — estado reativo e ações, sem lógica de navegação.
- **Views** — coordenam store + router + modal/toast; sem lógica de domínio.
- **Componentes** — recebem dados via props e emitem eventos; sem acesso direto ao store (exceto ScoreboardOverlay, por design).

---

## Regras do jogo

| Categoria           | Pontuação                          |
|---------------------|------------------------------------|
| Uns a Seis          | Soma dos dados com o valor indicado |
| Sequência     | 1-2-3-4-5 → 20 pts                       |
| Full House          | Trio + Par → 40 pts                |
| Quadra              | 4 dados iguais → 50 pts            |
| General             | 5 dados iguais → 60 pts            |

**Bônus:** qualquer combinação feita no **1º arremesso** vale **pontos em dobro**.

Se após 3 arremessos nenhuma categoria combinar, marque **✕** (zero pontos) em uma categoria disponível.

O jogo dura **11 rodadas**. Vence quem tiver o maior total.

---

## Segurança

O app é 100% client-side, sem backend e sem nenhuma chamada de rede em runtime, então a superfície de ataque é mínima. Os controles abaixo cobrem o que resta (estado persistido, headers e cadeia de dependências).

**Validação do estado persistido.** `loadFromStorage` valida o shape do que vem do `localStorage` antes de confiar nele: tipos dos campos, cor de cada jogador restrita à paleta oficial (uma allowlist, o que fecha o canal de um valor de cor virar um beacon de rede via CSS custom property), e `round`/`currentIndex` dentro dos limites da partida. Estado inválido ou corrompido é recusado em vez de quebrar a tela de jogo. A leitura na tela inicial também é defensiva (try/catch) para contextos com storage bloqueado.

**Security headers.** `public/_headers` aplica CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` e `frame-ancestors 'none'` em Netlify/Vercel; para GitHub Pages (sem headers HTTP) o `index.html` traz a mesma CSP via `<meta http-equiv>`. A política é `default-src 'self'`, coerente com um app sem chamadas externas.

**Cadeia de dependências.** O `package-lock.json` é versionado e populado (com hashes de integridade), então builds reprodutíveis devem usar `npm ci`. A toolchain do Vite foi atualizada para a linha 7.x, resolvendo o advisory do esbuild que afetava o servidor de desenvolvimento (`npm audit` limpo). O `.gitignore` cobre todas as variantes de `.env` (exceto `.env.example`).

Não há sinks de XSS (a renderização usa apenas interpolação de texto do Vue), segredos ou requisições de rede no código.

---

## Comandos disponíveis

| Comando            | Descrição                              |
|--------------------|----------------------------------------|
| `npm run dev`      | Servidor de desenvolvimento com HMR   |
| `npm run build`    | Build de produção em `dist/`           |
| `npm run preview`  | Serve a build local para verificação   |
