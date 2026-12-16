# Changelog

Todas as alterações relevantes deste projeto são registadas neste ficheiro.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-PT/1.1.0/) e as versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Acrescentado
- Documentação do projeto: `README.md`, `docs/INSTALACAO.md`, `docs/MANUAL-UTILIZADOR.md`, `docs/DECISOES.md`, `CHANGELOG.md` e `LICENSE` (MIT).

## [1.0.0] - 2026-12-09

### Acrescentado
- Página `/oficina` com apresentação da oficina e ligações para os serviços e para as marcações.
- Páginas próprias por categoria de bicicleta: `/estrada`, `/btt` e `/gravel` (componente `PaginaCategoriaBicicletas`).

### Alterado
- Ajustes à barra de navegação, à secção «Sobre nós» e aos estilos do catálogo e da oficina.
- README com a descrição completa de funcionalidades, dados, carrinho, oficina e rotas.

## [0.3.1] - 2026-12-07

### Alterado
- Correções nos dados de `db.json` e nos contactos.

## [0.3.0] - 2026-12-06

### Acrescentado
- Carrinho de compras (`/carrinho`) com `CarrinhoProvider`: guardado no browser para visitantes e no JSON Server para clientes, com fusão ao iniciar sessão.
- Finalização de compra com pagamento simulado, desconto de stock e registo em `encomendas`.
- Marcação de serviços na oficina, com horários de hora a hora e horários ocupados desativados.
- Estado do stock no detalhe do produto (disponível, últimas unidades, esgotado), por tamanho nas bicicletas.
- Página de contactos com os fundadores, página 404 e hook `useDados`.
- Favicon e novos estilos (carrinho, contactos, oficina).

### Alterado
- `AuthContext` passou a `AuthProvider`, com hooks `useAuth` e `useCarrinho`.
- Imagens do logótipo e da montra otimizadas.
- `db.json` ampliado com stock, características e as coleções de clientes, carrinhos, encomendas, marcações e serviços.

## [0.2.1] - 2026-12-05

### Corrigido
- CSS do logótipo na barra de navegação.

### Removido
- Ficheiro `Detalhes.jsx`, que já não era usado.

## [0.2.0] - 2026-12-03

### Acrescentado
- Registo e entrada de clientes numa janela (`ModalAuth`) com `AuthContext`.
- Fotografias dos produtos, logótipo e fundo da página inicial.
- Componentes `CartaoProduto`, `DetalheProduto`, `PaginaDetalhe`, `PaginaProduto` e `PaginaTodos`.

### Alterado
- Dados passam de `src/data/produtos.json` para `db.json`, servido pelo JSON Server.
- A pasta `src/paginas` passou a `src/pages` e `MainPage.jsx` a `Site.jsx`.

### Corrigido
- Erro de apresentação do logótipo e do fundo da página inicial.

### Removido
- `Layout.jsx` e `Listagem.jsx` e as páginas de opções de bicicletas (`EstradaOpcao1`, `BttOpcao1`, etc.), substituídas por páginas genéricas.

## [0.1.0] - 2026-12-02

### Acrescentado
- Primeira estrutura da aplicação com React e Vite, ESLint e React Router.
- Barra de navegação, página inicial e catálogo de produtos a partir de um ficheiro JSON local.
- Página de detalhe de bicicleta.
