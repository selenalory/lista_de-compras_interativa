/* ===================================================
   1. CAPTURANDO OS ELEMENTOS DO HTML
   O JavaScript precisa encontrar os elementos da página
   para conseguir ler, alterar ou criar conteúdo dentro deles.
=================================================== */
const formulario = document.querySelector("#formulario");
const input = document.querySelector("#produto");
const lista = document.querySelector("#lista");
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");
const listaVazia = document.querySelector("#listaVazia");
const botaoLimparComprados = document.querySelector("#limparComprados");

/* ===================================================
   2. VARIÁVEL DE CONTROLE
   "let" é usado porque o total de produtos muda
   conforme produtos são adicionados ou removidos.
=================================================== */
let total = 0;

/* ===================================================
   3. FUNÇÃO: ATUALIZAR CONTADOR
   Atualiza o número exibido na tela e também decide
   se a mensagem de "lista vazia" deve aparecer ou não.
=================================================== */
function atualizarContador() {
    contador.textContent = total;

    // Mostra a mensagem de lista vazia apenas quando não há produtos
    if (total === 0) {
        listaVazia.style.display = "block";
    } else {
        listaVazia.style.display = "none";
    }
}

/* ===================================================
   4. FUNÇÃO: CRIAR ITEM DA LISTA
   Recebe o texto do produto e devolve um elemento <li>
   já configurado, com checkbox, texto e botão de remover.
=================================================== */
function criarItem(texto) {

    // Cria o elemento <li> que vai representar o produto
    const item = document.createElement("li");

    // Cria o checkbox circular decorativo (uma div estilizada)
    const checkbox = document.createElement("div");
    checkbox.classList.add("checkbox-circulo");

    // Cria o texto do produto
    const textoProduto = document.createElement("span");
    textoProduto.classList.add("texto-produto");
    textoProduto.textContent = texto;

    // Cria o botão de remover o produto individualmente
    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "🗑";

    /* -----------------------------------------------
       MARCAR COMO COMPRADO
       Clicar no checkbox OU no texto alterna a classe
       "comprado" (risca o texto) e "marcado" (preenche o círculo).
    ----------------------------------------------- */
    function alternarComprado() {
        textoProduto.classList.toggle("comprado");
        checkbox.classList.toggle("marcado");
    }

    checkbox.addEventListener("click", alternarComprado);
    textoProduto.addEventListener("click", alternarComprado);

    /* -----------------------------------------------
       REMOVER PRODUTO INDIVIDUALMENTE
       Remove o item da lista e atualiza o contador.
    ----------------------------------------------- */
    botaoRemover.addEventListener("click", function (evento) {
        // Impede que o clique no botão também acione
        // o evento de clique do item (marcar como comprado)
        evento.stopPropagation();

        item.remove();

        total = total - 1;
        atualizarContador();
    });

    // Insere checkbox, texto e botão dentro do item da lista
    item.appendChild(checkbox);
    item.appendChild(textoProduto);
    item.appendChild(botaoRemover);

    return item;
}

/* ===================================================
   5. FUNÇÃO: CADASTRAR PRODUTO
   Executa todo o fluxo de validação e cadastro
   quando o formulário é enviado.
=================================================== */
function cadastrarProduto(evento) {

    // 5.1 Impede o recarregamento padrão da página
    evento.preventDefault();

    // 5.2 Lê o texto digitado e remove espaços nas extremidades
    const texto = input.value.trim();

    // 5.3 Verifica se o campo está vazio
    if (texto === "") {
        mensagem.textContent = "Digite um produto antes de adicionar.";
        return;
    }

    // 5.4 Cria o item da lista já configurado
    const item = criarItem(texto);

    // 5.5 Insere o item dentro da lista (<ul>)
    lista.appendChild(item);

    // 5.6 Atualiza o contador de produtos
    total = total + 1;
    atualizarContador();

    // 5.7 Limpa o campo de entrada
    input.value = "";

    // 5.8 Limpa a mensagem de erro, caso exista
    mensagem.textContent = "";
}

/* ===================================================
   6. FUNÇÃO: REMOVER TODOS OS PRODUTOS COMPRADOS
   Desafio extra — percorre todos os itens da lista
   e remove apenas os que possuem a classe "comprado".
=================================================== */
function removerComprados() {

    // Pega todos os <li> que estão dentro da lista
    const itens = lista.querySelectorAll("li");

    itens.forEach(function (item) {

        // Procura, dentro do item, o texto com a classe "comprado"
        const produtoComprado = item.querySelector(".comprado");

        if (produtoComprado) {
            item.remove();
            total = total - 1;
        }
    });

    atualizarContador();
}

/* ===================================================
   7. EVENTOS PRINCIPAIS
   Liga as funções criadas acima aos eventos da página.
=================================================== */

// Quando o formulário for enviado, executa o cadastro
formulario.addEventListener("submit", cadastrarProduto);

// Quando o botão de limpar comprados for clicado, remove os marcados
botaoLimparComprados.addEventListener("click", removerComprados);

/* ===================================================
   8. ESTADO INICIAL DA PÁGINA
   Garante que a mensagem de lista vazia apareça
   corretamente assim que a página carrega.
=================================================== */
atualizarContador();