# PedalaRia

Loja de bicicletas (Estarreja / Ria de Aveiro). Projeto de grupo CTESP — Rui Faria e Francisco Ferreira.

React + Vite, `react-router-dom` e `json-server` como base de dados.

## Como correr

São precisos **dois terminais** na pasta do projeto:

```bash
npm install          # só à primeira vez

npm run servidor     # terminal 1: json-server em http://localhost:3001
npm run dev          # terminal 2: site em http://localhost:5173
```

Se o json-server estiver desligado, as páginas mostram "Não foi possível carregar os dados".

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

- `/oficina/servicos`: grelha com os 9 serviços (coleção `servicos`).
- `/oficina/marcacoes`: escolha do serviço, descrição opcional, data e horário (9h–12h e 14h–19h, de hora a hora). As marcações ficam em `marcacoes` e os horários ocupados aparecem desativados.

## Antes de fazer push

`clientes`, `carrinhos`, `encomendas` e `marcacoes` devem estar vazios (`[]`). Os registos feitos nos testes ficam gravados no `db.json`. Palavras-passe com hash SHA-256 — apenas para fins escolares.
