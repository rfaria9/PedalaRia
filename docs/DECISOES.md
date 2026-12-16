# Decisões técnicas

Registo das principais decisões técnicas do projeto, no formato de Michael Nygard (2011): título, contexto, decisão, estado e consequências. Cada decisão tem um número que não muda, mesmo que seja substituída mais tarde.

| N.º | Decisão | Estado |
|---|---|---|
| 001 | Aplicação React de página única criada com Vite | Aceite |
| 002 | JSON Server como API, com os dados em `db.json` | Aceite |
| 003 | Context API para a autenticação e para o carrinho | Aceite |
| 004 | Carrinho no `localStorage` (visitante) e no JSON Server (cliente) | Aceite |
| 005 | Palavras-passe guardadas com SHA-256 feito no browser | Aceite, só para fins escolares |
| 006 | Páginas genéricas e o hook `useDados` para evitar código repetido | Aceite |
| 007 | Stock confirmado outra vez no momento da compra | Aceite |

---

## 001. Aplicação React de página única criada com Vite

**Estado:** Aceite (2 de dezembro de 2026)

**Contexto.** O enunciado da unidade curricular pede uma aplicação em React criada com a ferramenta Vite, com componentes em funções e várias rotas. A loja tem muitas páginas (catálogos, detalhes, carrinho, oficina), que partilham a barra de navegação e o estado de sessão.

**Decisão.** Construímos uma aplicação de página única (SPA) com React 19 e Vite, e usamos o React Router para as rotas (`/bicicletas`, `/bicicletas/:id`, `/oficina/marcacoes`, entre outras). Todos os componentes são funções.

**Consequências.**
- A navegação é rápida, sem recarregar a página, e a barra de navegação e o estado de sessão mantêm-se entre páginas.
- O servidor de desenvolvimento do Vite é simples de arrancar (`npm run dev`).
- Como todas as rotas são tratadas no browser, um servidor de produção tem de devolver sempre o `index.html`.
- Não há renderização no servidor, por isso o conteúdo só aparece depois de o JavaScript carregar.

## 002. JSON Server como API, com os dados em `db.json`

**Estado:** Aceite (3 de dezembro de 2026). Substitui a primeira versão, em que os produtos estavam num ficheiro `src/data/produtos.json` lido diretamente.

**Contexto.** O enunciado aceita dados em ficheiro local, em JSON Server ou numa API. Na primeira versão lemos um JSON local, mas a loja precisa de **escrever** dados: contas, carrinhos, encomendas, marcações e stock. Um ficheiro lido pelo código não permite isso.

**Decisão.** Passamos os dados para `db.json` e servimo-los com o JSON Server (`npm run servidor`, porta 3001). A aplicação usa `fetch` para pedir e gravar dados (GET, POST, PATCH), sempre através de funções em `src/services/`.

**Consequências.**
- Temos uma API REST completa sem escrever um servidor.
- Os pedidos feitos pela aplicação ficam gravados em `db.json`, o que facilita as demonstrações.
- É preciso arrancar **dois** processos (API e aplicação). Se a API estiver desligada, a aplicação mostra erro.
- Os dados de teste ficam no `db.json`. Antes de cada `push`, as coleções `clientes`, `carrinhos`, `encomendas` e `marcacoes` devem estar vazias.
- Não há autenticação nem validação no servidor: qualquer pessoa com acesso à API pode ler e alterar tudo.

## 003. Context API para a autenticação e para o carrinho

**Estado:** Aceite (3 de dezembro de 2026, autenticação; 6 de dezembro de 2026, carrinho)

**Contexto.** A barra de navegação, o carrinho, o detalhe de produto e a marcação de serviços precisam de saber quem tem sessão iniciada e o que está no carrinho. Passar isso por props, de componente em componente, seria trabalhoso e frágil. O enunciado indica Context API ou Redux como tópico avançado.

**Decisão.** Usamos dois contextos do React: `AuthProvider` (cliente, entrar, registar, sair, janela de entrada) e `CarrinhoProvider` (itens, adicionar, mudar quantidade, remover). Cada um tem o seu hook (`useAuth`, `useCarrinho`). Não usamos Redux.

**Consequências.**
- Qualquer componente acede à sessão e ao carrinho com uma linha.
- O `CarrinhoProvider` depende do `AuthProvider` (o carrinho muda quando muda o cliente), pelo que a ordem dos *providers* em `main.jsx` importa.
- A Context API é mais simples do que o Redux e chega para o tamanho do projeto. Se o estado crescer muito, pode justificar-se uma biblioteca de estado.

## 004. Carrinho no `localStorage` (visitante) e no JSON Server (cliente)

**Estado:** Aceite (6 de dezembro de 2026)

**Contexto.** Queremos que qualquer pessoa possa pôr produtos no carrinho sem criar conta, e que quem tem conta encontre o carrinho ao voltar noutro momento. O enunciado sugere usar `localStorage` com React.

**Decisão.** Quem não tem sessão tem o carrinho no `localStorage` do browser. Quem tem sessão tem o carrinho na coleção `carrinhos` do JSON Server (o `id` do carrinho é o `id` do cliente). Ao iniciar sessão, o carrinho do visitante junta-se ao da conta e o do visitante é esvaziado.

**Consequências.**
- O visitante não perde o que escolheu ao criar conta ou entrar.
- O carrinho de um cliente acompanha-o entre sessões e browsers.
- O acesso ao `localStorage` pode falhar (por exemplo, em navegação privada), por isso é feito dentro de `try/catch`; nesse caso o carrinho dura só até recarregar a página.
- Há dois sítios onde o carrinho pode estar, o que obriga a código de fusão (`juntarCarrinhos`) e a mais testes.

## 005. Palavras-passe guardadas com SHA-256 feito no browser

**Estado:** Aceite, **apenas para fins escolares**

**Contexto.** O enunciado pede autenticação/login. Com um JSON Server não existe lógica de servidor onde tratar palavras-passe de forma segura. Guardar a palavra-passe em texto simples seria pior.

**Decisão.** No registo e na entrada, o browser calcula o SHA-256 de `email:palavra-passe` (com `crypto.subtle`) e guarda ou compara só esse valor. A palavra-passe nunca é guardada em texto e o cliente devolvido à aplicação não inclui o campo `password`. A sessão fica no `localStorage` (`pedalaria-cliente`).

**Consequências.**
- A palavra-passe não fica legível em `db.json`.
- **Não é segurança real.** O cálculo é feito no cliente, quem lê o `db.json` ou a API vê os hashes, e um SHA-256 simples sem *salt* secreto nem custo computacional é fraco contra ataques de dicionário. Usar o email como parte do texto só evita que duas pessoas com a mesma palavra-passe tenham o mesmo hash.
- Numa versão real, a autenticação teria de ser feita num servidor, com um algoritmo próprio para palavras-passe (como bcrypt ou Argon2), HTTPS e sessões ou tokens com expiração.

## 006. Páginas genéricas e o hook `useDados` para evitar código repetido

**Estado:** Aceite (de 2 a 6 de dezembro de 2026)

**Contexto.** Há muitos catálogos parecidos (capacetes, sapatos, pedais, luzes, bolsas, as três categorias de bicicletas...) e todos fazem o mesmo: pedir dados à API, mostrar «a carregar», tratar erros e desenhar uma grelha de cartões. Escrever cada página à mão repetiria dezenas de linhas.

**Decisão.** Criamos componentes genéricos configurados por props: `PaginaCatalogo` (lista, categoria, grupo, título), `CartaoProduto`, `PaginaDetalhe` e `DetalheProduto`. Cada página em `src/pages/` reduz-se a uma chamada, por exemplo `<PaginaCatalogo lista="equipamentos" categoria="Capacetes" ... />`. O hook `useDados` trata do pedido com `useEffect` e cancela o resultado se a página mudar antes de a resposta chegar.

**Consequências.**
- Acrescentar um novo tipo de produto custa uma página com poucas linhas e uma rota.
- O comportamento (carregar, erro, vazio) é igual em toda a loja.
- Os componentes genéricos têm muitas opções por props, o que os torna mais difíceis de ler do que uma página simples.
- Algumas páginas antigas (`PaginaCatalogo`, `PaginaDetalhe`) ainda repetem o padrão de `useState` + `useEffect` em vez de usarem o `useDados`. Convém uniformizar.

## 007. Stock confirmado outra vez no momento da compra

**Estado:** Aceite (6 de dezembro de 2026)

**Contexto.** O stock mostrado na página do produto e guardado no carrinho pode já estar desatualizado quando o cliente finaliza a compra, por exemplo se outra pessoa comprou o último exemplar. O JSON Server não tem transações.

**Decisão.** Em `finalizarCompra`, a aplicação volta a pedir cada produto à API, confirma que a quantidade pedida existe, só depois desconta o stock (PATCH) e por fim grava a encomenda em `encomendas`. Se faltar stock, lança um erro com o nome do produto e as unidades que restam. Na marcação de serviços, faz-se a mesma verificação para o horário.

**Consequências.**
- O cliente nunca compra mais unidades do que as que existem, no uso normal.
- As mensagens de erro dizem exatamente o que ajustar.
- Os passos (ler, descontar, gravar) não são atómicos: com dois clientes a comprar no mesmo instante, ainda pode haver uma corrida. Um servidor real teria de fazer isto numa transação.
