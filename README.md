# PedalaRia

Loja online demonstrativa de bicicletas, acessórios, equipamento e oficina, feita em React.

![Página inicial da PedalaRia](docs/img/01-inicio.jpg)

## O que é, para quem e porquê

**O que é.** A PedalaRia é uma aplicação web de uma loja de ciclismo fictícia de Estarreja, no tema da Ria de Aveiro. Tem catálogo de produtos, conta de cliente, carrinho de compras e marcação de serviços na oficina.

**Para quem.** Para quem queira ver ou experimentar um exemplo completo de uma aplicação React com várias rotas e dados vindos de uma API. Os utilizadores finais da loja são clientes que querem consultar produtos, comprar e marcar serviços (ver o [manual do utilizador](docs/MANUAL-UTILIZADOR.md)).

**Porquê.** É o projeto final da unidade curricular de **Tecnologias Web** do CTeSP em Desenvolvimento de Software. Serve para aplicar React, React Router, os hooks `useState` e `useEffect`, Context API, `localStorage` e acesso a dados através de uma API (JSON Server).

## Estado do projeto

Versão **1.0.0** (9 de dezembro de 2026): funcional e concluída para efeitos de avaliação. Não está pensada para produção: o pagamento é simulado e a segurança das contas é apenas escolar (ver [decisões técnicas](docs/DECISOES.md)). O histórico de alterações está no [CHANGELOG](CHANGELOG.md).

## Como instalar e executar

Precisa de [Node.js](https://nodejs.org) 20.19 ou superior (ou 22.12 ou superior) e de **dois terminais** na pasta do projeto.

```bash
git clone https://github.com/rfaria9/PedalaRia.git
cd PedalaRia
npm install
```

```bash
npm run servidor     # terminal 1: API (JSON Server) em http://localhost:3001
npm run dev          # terminal 2: aplicação em http://localhost:5173
```

Abra <http://localhost:5173> no browser. Instruções detalhadas, com a forma de confirmar que tudo funciona e a resolução de problemas, em [docs/INSTALACAO.md](docs/INSTALACAO.md).

## Como usar

- **Comprar:** escolha uma bicicleta, acessório ou peça de equipamento, adicione ao carrinho e finalize a compra com a conta criada.
- **Marcar um serviço:** em *Oficina*, escolha o serviço, o dia e um horário livre.

O passo a passo, com capturas de ecrã, está em [docs/MANUAL-UTILIZADOR.md](docs/MANUAL-UTILIZADOR.md).

## Estrutura

```
db.json                 dados: bicicletas, acessorios, equipamentos, servicos, clientes,
                        carrinhos, encomendas, marcacoes
public/                 fotos dos produtos (fotos/...), favicon, montra
src/main.jsx            rotas
src/pages/              uma página por opção do menu (+ 404)
src/components/         Navbar, ModalAuth, PaginaCatalogo, PaginaDetalhe, DetalheProduto...
src/context/            login (AuthProvider, useAuth) e carrinho (CarrinhoProvider, useCarrinho)
src/hooks/              useDados (carrega dados do JSON Server)
src/services/           pedidos ao JSON Server
docs/                   instalação, manual do utilizador e decisões técnicas
```

## Equipa e contactos

- **Rui Faria** — [@rfaria9](https://github.com/rfaria9)
- **Francisco Ferreira**

Para dúvidas, erros ou sugestões, abra uma [issue](https://github.com/rfaria9/PedalaRia/issues) no repositório.

## Licença

Este projeto usa a licença **MIT**, ver o ficheiro [LICENSE](LICENSE). Escolhemos a MIT por ser curta e permissiva: é um trabalho académico sem componente comercial, e esta licença permite que qualquer pessoa o use, estude e adapte, desde que mantenha o aviso de autoria.

As imagens dos produtos e o logótipo são usados apenas para fins escolares e **não** estão cobertos pela licença MIT.
