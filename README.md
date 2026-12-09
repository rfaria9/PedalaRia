# PedalaRia

Projeto final da unidade curricular de **Tecnologias Web**, integrado no CTESP de Desenvolvimento de Software.

PedalaRia é uma loja online demonstrativa de bicicletas, acessórios, equipamento e oficina.

**Equipa:** Rui Faria e Francisco Ferreira.

**Tecnologias:** React 19, Vite, React Router e JSON Server.

## Como correr

São precisos **dois terminais** na pasta do projeto:

```bash
npm install

npm run servidor     # terminal 1: JSON Server em http://localhost:3001
npm run dev          # terminal 2: aplicação React em http://localhost:5173
```

Outros comandos:

```bash
npm run build
npm run preview
npm run lint
```

Se o JSON Server estiver desligado, os dados e as operações que dependem da API ficam indisponíveis.

## Funcionalidades

### Bicicletas

- Catálogo geral agrupado por categoria.
- Páginas próprias para **Estrada**, **BTT** e **Gravel**.
- Cada página apresenta apenas as bicicletas da respetiva categoria.
- Página de detalhe com imagens, características, tamanhos, stock e carrinho.

### Acessórios e equipamento

- Catálogos organizados por tipo de acessório e equipamento.
- Páginas de detalhe dos produtos.

### Oficina

- Página principal com apresentação da oficina.
- Ligação direta para a consulta dos serviços.
- Ligação direta para a página de marcações.
- Serviços com descrição, duração e preço.
- Formulário de marcação com serviço, data e horário.

## Estrutura

```
db.json                 dados: bicicletas, acessorios, equipamentos, servicos, clientes,
                        carrinhos, encomendas, marcacoes
public/                 fotos dos produtos (fotos/...), favicon, montra
src/main.jsx            rotas
src/pages/              uma página por opção do menu (+ 404)
src/components/         Navbar, ModalAuth, PaginaCatalogo, PaginaDetalhe, DetalheProduto...
src/context/            login (AuthProvider, useAuth) e carrinho (CarrinhoProvider, useCarrinho)
src/hooks/              useDados (carrega dados do json-server)
src/services/           pedidos ao json-server
```

## Dados

- Cada produto tem `caracteristicas` (lista) e `stock`.
- `stock` das bicicletas é um objeto por tamanho (`{ "M": 2, "L": 0 }`); nos restantes produtos é um número.
- Os valores de stock são **dados de exemplo**.
- A página do produto mostra logo se está Disponível / Últimas unidades (1 a 3) / Esgotado; nas bicicletas muda com o tamanho escolhido.

## Carrinho e compra

- Sem login, o carrinho fica no browser. Com login, fica guardado em `carrinhos` (id = id do cliente), por isso continua depois de sair e voltar a entrar.
- Ao entrar, o carrinho do visitante junta-se ao da conta.
- "Finalizar compra" pede só uma confirmação ("Confirmas o pagamento de X?"). O pagamento é simulado e não pede dados.
- Ao confirmar, o stock é descontado e a compra fica em `encomendas`.

## Oficina

- `/oficina`: apresentação da oficina e acesso a serviços e marcações.
- `/oficina/servicos`: grelha com os 9 serviços (coleção `servicos`).
- `/oficina/marcacoes`: escolha do serviço, descrição opcional, data e horário (9h–12h e 14h–19h, de hora a hora). As marcações ficam em `marcacoes` e os horários ocupados aparecem desativados.

## Rotas principais

| Endereço | Conteúdo |
|---|---|
| `/` | Página inicial |
| `/bicicletas` | Todas as bicicletas |
| `/estrada` | Bicicletas de estrada |
| `/btt` | Bicicletas de BTT |
| `/gravel` | Bicicletas gravel |
| `/bicicletas/:id` | Detalhe de uma bicicleta |
| `/acessorios` | Catálogo de acessórios |
| `/equipamento` | Catálogo de equipamento |
| `/produto/:id` | Detalhe de um acessório/equipamento |
| `/oficina` | Apresentação da oficina |
| `/oficina/servicos` | Serviços disponíveis |
| `/oficina/marcacoes` | Marcação de serviços |
| `/contactos` | Contactos |
| `/carrinho` | Carrinho de compras |

## Antes de fazer push

`clientes`, `carrinhos`, `encomendas` e `marcacoes` devem estar vazios (`[]`). Os registos feitos nos testes ficam gravados no `db.json`. Palavras-passe com hash SHA-256 — apenas para fins escolares.
