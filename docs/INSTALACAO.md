# Instalação e execução

Tutorial para instalar e executar a PedalaRia a partir do zero. No fim, a loja deve abrir no browser com os produtos carregados.

## 1. Requisitos

| Requisito | Versão | Como verificar |
|---|---|---|
| Node.js | 20.19 ou superior, ou 22.12 ou superior | `node -v` |
| npm | vem com o Node.js | `npm -v` |
| Git | qualquer versão recente (só para clonar) | `git --version` |
| Browser | Chrome, Edge, Firefox ou Safari atual | — |

Se não tiver o Node.js, descarregue a versão LTS em <https://nodejs.org>. Se não tiver o Git, pode descarregar o repositório em ZIP no GitHub (botão **Code**, depois **Download ZIP**) e extrair a pasta.

A porta **3001** (API) e a porta **5173** (aplicação) têm de estar livres.

## 2. Obter o código

1. Abra um terminal (Terminal no macOS e Linux; PowerShell ou Terminal no Windows).
2. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/rfaria9/PedalaRia.git
   cd PedalaRia
   ```

## 3. Instalar as dependências

1. Dentro da pasta do projeto, execute:

   ```bash
   npm install
   ```

2. Espere que termine sem erros. Cria a pasta `node_modules`, que não faz parte do repositório.

## 4. Arrancar a API (terminal 1)

1. Na pasta do projeto, execute:

   ```bash
   npm run servidor
   ```

2. Deve ver o JSON Server a listar os recursos (`/bicicletas`, `/acessorios`, `/equipamentos`, `/servicos`, `/clientes`, `/carrinhos`, `/encomendas`, `/marcacoes`).
3. **Deixe este terminal aberto.** Se o fechar, a aplicação deixa de ter dados.

## 5. Arrancar a aplicação (terminal 2)

1. Abra um **segundo** terminal, na mesma pasta do projeto, e execute:

   ```bash
   npm run dev
   ```

2. O Vite indica o endereço, normalmente `http://localhost:5173`.
3. Abra esse endereço no browser.

## 6. Confirmar que funciona

Confirme estes três pontos:

1. **API ligada:** abra <http://localhost:3001/bicicletas> no browser. Deve ver uma lista JSON com 9 bicicletas.
2. **Aplicação aberta:** em <http://localhost:5173> aparece a página inicial com a montra da loja e o menu *Bicicletas, Acessórios, Equipamento, Oficina, Contactos*.
3. **Dados carregados:** clique em **Bicicletas**. Devem aparecer 9 bicicletas agrupadas por Estrada, BTT e Gravel, com imagem e preço.

![Catálogo de bicicletas](img/03-bicicletas.jpg)

Se os três pontos estiverem corretos, a instalação está feita.

## 7. Parar a aplicação

Em cada terminal, prima `Ctrl + C`.

## Outros comandos

| Comando | O que faz |
|---|---|
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Serve a versão gerada pelo `build` |
| `npm run lint` | Verifica o código com o ESLint |

## Problemas frequentes

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| A loja abre mas não aparecem produtos, ou surge a mensagem *Não foi possível ligar ao servidor. O json-server está ligado?* | O terminal da API não está a correr | Execute `npm run servidor` e recarregue a página |
| `npm install` falha ou o Vite não arranca | Versão do Node.js antiga | Instale o Node.js 20.19 ou superior e volte a executar `npm install` |
| `EADDRINUSE` / porta já em uso | Outro programa usa a porta 3001 ou 5173 | Feche o programa que usa a porta, ou termine instâncias antigas do `npm run servidor` e do `npm run dev` |
| `npm: command not found` | Node.js não instalado ou terminal aberto antes da instalação | Instale o Node.js e abra um terminal novo |
| Os dados de teste ficam guardados | O JSON Server grava as alterações em `db.json` | Para repor o estado inicial, restaure o ficheiro com `git checkout -- db.json` |

## Registo de teste por alguém de fora da equipa

Este tutorial deve ser testado, de ponta a ponta, por uma pessoa que não pertença à equipa. Preencha depois do teste:

| Data | Pessoa que testou | Sistema operativo e versão do Node.js | Resultado (passos que falharam, se houver) |
|---|---|---|---|
|  |  |  |  |
