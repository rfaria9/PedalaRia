# Manual do utilizador

Este manual explica como usar a loja PedalaRia, tarefa a tarefa. Parte do princípio de que a aplicação já está a correr (ver [INSTALACAO.md](INSTALACAO.md)) e de que abriu <http://localhost:5173>.

**Índice**

1. [Como criar uma conta](#1-como-criar-uma-conta)
2. [Como entrar e sair](#2-como-entrar-e-sair)
3. [Como consultar as bicicletas](#3-como-consultar-as-bicicletas)
4. [Como ver acessórios e equipamento](#4-como-ver-acessórios-e-equipamento)
5. [Como ver os detalhes e o stock de um produto](#5-como-ver-os-detalhes-e-o-stock-de-um-produto)
6. [Como adicionar um produto ao carrinho](#6-como-adicionar-um-produto-ao-carrinho)
7. [Como alterar a quantidade ou remover um produto](#7-como-alterar-a-quantidade-ou-remover-um-produto)
8. [Como finalizar a compra](#8-como-finalizar-a-compra)
9. [Como marcar um serviço na oficina](#9-como-marcar-um-serviço-na-oficina)
10. [Como contactar a loja](#10-como-contactar-a-loja)
11. [Mensagens de erro frequentes](#11-mensagens-de-erro-frequentes)

## Navegação geral

A barra no topo tem o logótipo (leva à página inicial), o menu **Bicicletas, Acessórios, Equipamento, Oficina, Contactos**, o carrinho e os botões **Entrar** e **Registar**. Ao passar o rato por *Bicicletas*, abre-se um menu com as bicicletas por categoria.

![Página inicial](img/01-inicio.jpg)

## 1. Como criar uma conta

Precisa de conta para finalizar compras e para marcar serviços.

1. Na barra do topo, clique em **Registar**.
2. Preencha **Nome**, **Email**, **Palavra-passe** (pelo menos 6 caracteres) e **Confirmar palavra-passe**.
3. Clique em **Criar conta**.
4. Se tudo estiver correto, a janela fecha e a barra passa a mostrar *Olá, o seu nome*.

![Janela de criar conta](img/02-registar.jpg)

Se já existir uma conta com o mesmo email, a aplicação avisa. Use outro email ou [entre na conta existente](#2-como-entrar-e-sair).

## 2. Como entrar e sair

**Entrar**

1. Clique em **Entrar** na barra do topo.
2. Escreva o email e a palavra-passe.
3. Clique no botão de confirmar da janela.

Se não tiver conta, na mesma janela escolha o separador **Registar**.

**Sair**

1. Clique em **Sair**, ao lado do seu nome, na barra do topo.

A sessão fica guardada no browser, por isso continua aberta se recarregar a página.

## 3. Como consultar as bicicletas

1. Clique em **Bicicletas** para ver todas, agrupadas por categoria.
2. Para ver só uma categoria, passe o rato por *Bicicletas* e escolha **Estrada**, **BTT** ou **Gravel**.
3. Cada cartão mostra a marca, o modelo, uma descrição e o preço.

![Catálogo de bicicletas](img/03-bicicletas.jpg)

## 4. Como ver acessórios e equipamento

1. Clique em **Acessórios** ou **Equipamento** para ver todos os produtos, agrupados por tipo.
2. Para ver só um tipo, passe o rato pelo menu e escolha-o: GPS / ciclocomputador, pedais de encaixe, luzes e bolsas nos acessórios; capacetes, sapatos, roupa e óculos no equipamento.

## 5. Como ver os detalhes e o stock de um produto

1. Clique no cartão de um produto.
2. Na página do produto vê a imagem, a descrição, as características e o preço.
3. Veja o estado do stock, que aparece de imediato:
   - **Disponível:** há mais de 3 unidades.
   - **Últimas unidades:** restam 1 a 3 unidades.
   - **Esgotado:** não há unidades. Nas bicicletas, a mensagem indica em que tamanhos ainda há stock.
4. Nas bicicletas, o estado muda com o **tamanho** escolhido. Os tamanhos esgotados aparecem a cinzento.

![Página de detalhe de uma bicicleta](img/04-detalhe.jpg)

## 6. Como adicionar um produto ao carrinho

Pode juntar produtos ao carrinho sem ter conta.

1. Abra a página do produto.
2. Nas bicicletas, escolha o **tamanho**.
3. Clique em **Adicionar ao carrinho**, por baixo do estado do stock. O botão fica desativado se o produto estiver esgotado (*Indisponível*) ou se já tiver no carrinho todas as unidades disponíveis (*Já tens todo o stock no carrinho*).
4. O número no ícone do carrinho, na barra do topo, aumenta.

O carrinho fica guardado. Sem conta, fica neste browser. Com conta, fica guardado nela e continua disponível quando voltar a entrar. Se juntar produtos antes de entrar, eles passam para o carrinho da conta quando iniciar sessão.

## 7. Como alterar a quantidade ou remover um produto

1. Clique no ícone do **carrinho** na barra do topo.
2. Para mudar a quantidade, use os botões **−** e **+** do produto. O **+** deixa de funcionar quando atinge o stock disponível.
3. Para tirar o produto, clique em **Remover**.
4. O total, à direita, atualiza-se sozinho.

![Carrinho com sessão iniciada](img/05-carrinho.jpg)

## 8. Como finalizar a compra

1. Entre na sua conta (sem sessão, o botão diz *Entrar para finalizar* e abre a janela de entrada).
2. No carrinho, clique em **Finalizar compra**.
3. Aparece a pergunta *Confirmas o pagamento de …?*. Clique em **Sim, confirmar pagamento**, ou em **Cancelar** para voltar atrás.
4. A página *Compra confirmada* mostra o número da encomenda e o valor.

![Confirmação do pagamento](img/06-confirmar.jpg)

> O pagamento é **simulado**: a aplicação não pede dados de pagamento nem cobra nada. Ao confirmar, o stock dos produtos é descontado.

Se um produto ficar sem stock entretanto, a compra não é feita e a aplicação indica qual é o produto e quantas unidades existem. Ajuste a quantidade e tente de novo.

## 9. Como marcar um serviço na oficina

Precisa de ter sessão iniciada.

1. Clique em **Oficina**.
2. Clique em **Ver serviços** para consultar os 9 serviços, com descrição, duração e preço.
3. Clique em **Marcar** no serviço que quer. O formulário abre com esse serviço escolhido. Também pode ir a **Fazer marcação** e escolher o serviço na lista.
4. Opcionalmente, escreva uma descrição mais detalhada do que precisa.
5. Escolha a **data**.
6. Escolha um **horário**. Há horários de hora a hora, das 9h às 12h e das 14h às 19h. Os horários já ocupados, e as horas que já passaram no dia de hoje, aparecem desativados como *Indisponível*.
7. Clique em **Confirmar marcação** (o botão diz *Entrar para marcar* se não tiver sessão).
8. A página *Marcação registada* mostra o serviço, a data e o horário.

![Serviços da oficina](img/07-servicos.jpg)

![Formulário de marcação](img/08-marcacao.jpg)

![Marcação registada](img/09-marcacao-feita.jpg)

Para marcar outro serviço, clique em **Fazer outra marcação**.

## 10. Como contactar a loja

1. Clique em **Contactos**.
2. Encontra a morada, os telefones, o email e o horário (segunda a sábado, 9h–12h e 14h–19h), e a apresentação dos fundadores.

![Página de contactos](img/10-contactos.jpg)

## 11. Mensagens de erro frequentes

| Mensagem | O que significa | O que fazer |
|---|---|---|
| *Não foi possível ligar ao servidor. O json-server está ligado?* | A API não está a correr | Arranque `npm run servidor` (ver [INSTALACAO.md](INSTALACAO.md)) |
| *Já existe uma conta com este email.* | Esse email já foi registado | Entre na conta ou use outro email |
| *A palavra-passe precisa de pelo menos 6 caracteres.* | Palavra-passe curta | Escolha uma mais longa |
| *As palavras-passe não coincidem.* | A confirmação é diferente | Escreva a mesma palavra-passe nos dois campos |
| *Email ou palavra-passe incorretos.* | Dados de entrada errados | Confirme o email e a palavra-passe |
| *Esse horário acabou de ser ocupado. Escolhe outro.* | Alguém marcou a mesma hora entretanto | Escolha outro horário |
