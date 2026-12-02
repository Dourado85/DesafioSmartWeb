"use strict";

const produtos = [
  {
    nome: 'Notebook Pro 14", i5, 16 GB, SSD 512 GB',
    sku: "NB-PRO14",
    linha: "comp",
    preco: "4290",
    desc: "Tela Full HD, teclado com numérico reduzido e bateria para o dia todo.",
  },
  {
    nome: "Desktop Office, i5, 8 GB, SSD 256 GB",
    sku: "DT-OFFICE",
    linha: "comp",
    preco: "2890",
    desc: "Torre compacta para caixa e atendimento, com Windows 11 Pro.",
  },
  {
    nome: "Mini PC Compacto, Ryzen 5, 16 GB",
    sku: "MP-R5",
    linha: "comp",
    preco: "2390",
    desc: "Cabe atrás do monitor e gasta pouca energia. Ideal para recepção.",
  },
  {
    nome: 'Monitor 24" Full HD IPS',
    sku: "MN-24IPS",
    linha: "comp",
    preco: "849",
    desc: "Ângulo de visão aberto, entradas HDMI e DisplayPort, base ajustável.",
  },
  {
    nome: "Switch gerenciável Gigabit, 24 portas",
    sku: "SW-GER24",
    linha: "rede",
    preco: "1690",
    desc: "VLANs, controle de banda e portas sobrando para a empresa crescer.",
  },
  {
    nome: "Access Point Wi-Fi 6 de teto",
    sku: "AP-W6T",
    linha: "rede",
    preco: "780",
    desc: "Rede separada para visitantes e alimentação pelo cabo de rede (PoE).",
  },
  {
    nome: "Roteador dual WAN com VLAN",
    sku: "RT-DWAN",
    linha: "rede",
    preco: "620",
    desc: "Dois links de internet com troca automática se um cair.",
  },
  {
    nome: "Cabo CAT6, caixa com 305 m",
    sku: "CB-CAT6-305",
    linha: "rede",
    preco: "690",
    desc: "Par trançado para pontos de rede Gigabit, com capa antichama.",
  },
  {
    nome: "NAS de 2 baias",
    sku: "NAS-2B",
    linha: "prot",
    preco: "2190",
    desc: "Compartilha arquivos e faz backup automático. Discos vendidos à parte.",
  },
  {
    nome: "Nobreak senoidal 1500 VA",
    sku: "UPS-1500S",
    linha: "prot",
    preco: "2450",
    desc: "Energia limpa para servidor e switch, com proteção contra queima.",
  },
  {
    nome: "SSD NVMe 1 TB",
    sku: "SSD-NV1T",
    linha: "prot",
    preco: "520",
    desc: "Troca o disco antigo e deixa o computador bem mais rápido.",
  },
  {
    nome: "HD externo 2 TB, USB 3.0",
    sku: "HD-EXT2T",
    linha: "prot",
    preco: "489",
    desc: "Segunda mídia local para a cópia de segurança diária.",
  },
];

let carrinho = [];
let linhaAtual = "todas";

const moeda = (valor) =>
  Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const obter = (id) => document.getElementById(id);

//Funcionalidade Extra - Contador de Itesn por Linha

function atualizaContadoresLinha() {
  const contagens = {
    todas: produtos.length,
    comp: produtos.filter((produto) => produto.linha === "comp").length,
    rede: produtos.filter((produto) => produto.linha === "rede").length,
    prot: produtos.filter((produto) => produto.linha === "prot").length,
  };

  Object.entries(contagens).forEach(([linha, quantidade]) => {
    const contador = document.querySelector(`[data-contador="${linha}"]`);

    if (contador) {
      contador.textContent = quantidade;
    }
  });
}
// Mantida global para compatibilidade com os controles que ainda chamam a função no HTML.
function mostraAba(aba) {
  ["empresa", "produtos", "contato", "faq"].forEach((id) => {
    const secao = obter(id);
    if (secao) secao.style.display = id === aba ? "block" : "none";
  });
}

function montaCatalogo() {
  const catalogo = obter("catalogo");
  if (!catalogo) return;

  const termo = (obter("busca")?.value || "").toLowerCase().trim();
  catalogo.replaceChildren();
  let encontrados = 0;

  produtos.forEach((produto, indice) => {
    const texto =
      `${produto.nome} ${produto.desc} ${produto.sku}`.toLowerCase();
    const correspondeCategoria =
      linhaAtual === "todas" || produto.linha === linhaAtual;
    if (!correspondeCategoria || !texto.includes(termo)) return;
    encontrados++;

    const card = document.createElement("article");
    card.className = "card";
    const imagemContainer = document.createElement("div");
    imagemContainer.className = "card-imagem";
    const imagem = document.createElement("img");
    imagem.src = `IMG/${produto.sku}.png`;
    imagem.alt = produto.nome;
    imagem.loading = "lazy";
    imagemContainer.append(imagem);

    const conteudo = document.createElement("div");
    conteudo.className = "card-conteudo";
    const sku = document.createElement("span");
    sku.className = "card-sku";
    sku.textContent = produto.sku;
    const titulo = document.createElement("h4");
    titulo.textContent = produto.nome;
    const descricao = document.createElement("p");
    descricao.className = "card-descricao";
    descricao.textContent = produto.desc;

    const precoContainer = document.createElement("div");
    precoContainer.className = "card-preco";
    const preco = document.createElement("strong");
    preco.textContent = moeda(produto.preco);
    const parcelas = document.createElement("small");
    parcelas.textContent = `ou 10x de ${moeda(Number(produto.preco) / 10)}`;
    precoContainer.append(preco, parcelas);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao";
    botao.textContent = "Adicionar ao pedido";
    botao.setAttribute("aria-label", `Adicionar ${produto.nome} ao pedido`);
    botao.addEventListener("click", () => adiciona(indice, botao));

    conteudo.append(sku, titulo, descricao, precoContainer, botao);
    card.append(imagemContainer, conteudo);
    catalogo.append(card);
  });

  if (encontrados === 0) {
    const mensagem = document.createElement("p");
    mensagem.textContent = "Nenhum produto encontrado.";
    catalogo.append(mensagem);
  }
}

function filtra(linha) {
  linhaAtual = linha;
  montaCatalogo();
}

function busca() {
  const termo = obter("busca")?.value || "";
  const resultado = obter("resultadoBusca");
  if (resultado) resultado.textContent = termo ? `Você digitou: ${termo}` : "";
  montaCatalogo();
}

function adiciona(indice, botao) {
  const produto = produtos[indice];
  if (!produto) return;
  const existente = carrinho.find((item) => item.sku === produto.sku);
  if (existente) existente.quantidade++;
  else carrinho.push({ ...produto, quantidade: 1 });
  atualizaCarrinho();

  if (botao) {
    const textoOriginal = botao.textContent;
    botao.textContent = "Adicionado";
    botao.classList.add("adicionado");
    botao.disabled = true;
    window.setTimeout(() => {
      botao.textContent = textoOriginal;
      botao.classList.remove("adicionado");
      botao.disabled = false;
    }, 1200);
  }
}

function limpar() {
  carrinho = [];
  atualizaCarrinho();
}

function alterarQuantidade(sku, variacao) {
  const produto = carrinho.find((item) => item.sku === sku);
  if (!produto) return;
  produto.quantidade += variacao;
  if (produto.quantidade <= 0)
    carrinho = carrinho.filter((item) => item.sku !== sku);
  atualizaCarrinho();
}

function atualizaCarrinho() {
  const itensPedido = obter("itensPedido");
  if (!itensPedido) return;
  itensPedido.replaceChildren();

  const quantidadeTotal = carrinho.reduce(
    (soma, item) => soma + item.quantidade,
    0,
  );
  const total = carrinho.reduce(
    (soma, item) => soma + Number(item.preco) * item.quantidade,
    0,
  );

  carrinho.forEach((item) => {
    const linha = document.createElement("div");
    linha.className = "item-pedido";
    const info = document.createElement("div");
    info.className = "item-info";
    const nome = document.createElement("strong");
    nome.textContent = item.nome;
    const sku = document.createElement("small");
    sku.textContent = item.sku;
    info.append(nome, sku);

    const controles = document.createElement("div");
    controles.className = "item-controle";
    const diminuir = document.createElement("button");
    diminuir.type = "button";
    diminuir.textContent = "−";
    diminuir.setAttribute("aria-label", `Diminuir quantidade de ${item.nome}`);
    diminuir.addEventListener("click", () => alterarQuantidade(item.sku, -1));
    const quantidade = document.createElement("span");
    quantidade.textContent = item.quantidade;
    const aumentar = document.createElement("button");
    aumentar.type = "button";
    aumentar.textContent = "+";
    aumentar.setAttribute("aria-label", `Aumentar quantidade de ${item.nome}`);
    aumentar.addEventListener("click", () => alterarQuantidade(item.sku, 1));
    controles.append(diminuir, quantidade, aumentar);

    const subtotal = document.createElement("strong");
    subtotal.textContent = moeda(Number(item.preco) * item.quantidade);
    linha.append(info, controles, subtotal);
    itensPedido.append(linha);
  });

  if (obter("qtdPedido")) obter("qtdPedido").textContent = quantidadeTotal;
  if (obter("qtd")) obter("qtd").textContent = quantidadeTotal;
  if (obter("total")) obter("total").textContent = moeda(total);
}

// SW-020 - Integração entre Carrinho e Contato
function solicitarPedido() {
  if (carrinho.length === 0) {
    mostraAba("contato");
    const resultado = obter("resultado");

    if (resultado) {
      resultado.textContent = "Adicione pelo menos um produto ao pedido.";
    }
    return;
  }

  const assunto = obter("assunto");
  const mensagem = obter("msg");

  const total = carrinho.reduce(
    (soma, item) => soma + Number(item.preco) * item.quantidade,
    0,
  );

  const itens = carrinho.map(
    (item) =>
      `${item.quantidade}x ${item.nome}\n` +
      `Descrição: ${item.desc}\n` +
      `Subtotal: ${moeda(Number(item.preco) * item.quantidade)}`,
  );

  assunto.value = "Pedido de compra";

  mensagem.value =
    "Olá! Gostaria de solicitar o seguinte pedido:\n\n" +
    itens.join("\n\n") +
    `\n\nTotal do pedido: ${moeda(total)}`;

  // Limpa o carrinho após transferir os dados.
  carrinho = [];
  atualizaCarrinho();

  mostraAba("contato");
}
function enviar(evento) {
  if (evento) evento.preventDefault();
  const nome = obter("nome")?.value.trim() || "";
  const email = obter("email")?.value.trim() || "";
  const mensagem = obter("msg")?.value.trim() || "";
  const resultado = obter("resultado");
  const erros = [];

  if (!nome) erros.push("Informe seu nome.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    erros.push("Informe um e-mail válido.");
  if (!mensagem) erros.push("Informe sua mensagem.");

  if (resultado) {
    resultado.replaceChildren();
    if (erros.length) {
      resultado.classList.add("erro-validacao");
      resultado.setAttribute("role", "alert");
      const lista = document.createElement("ul");
      erros.forEach((erro) => {
        const item = document.createElement("li");
        item.textContent = erro;
        lista.append(item);
      });
      resultado.append(lista);
      return false;
    }

    resultado.classList.remove("erro-validacao");
    resultado.setAttribute("role", "status");
    const assunto = obter("assunto")?.value || "Contato";
    const textoPedido = carrinho.length
      ? `\n\nItens do pedido:\n${carrinho.map((item) => `${item.quantidade}x ${item.nome} - ${moeda(Number(item.preco) * item.quantidade)}`).join("\n")}\nTotal: ${moeda(carrinho.reduce((soma, item) => soma + Number(item.preco) * item.quantidade, 0))}`
      : "";
    resultado.textContent = `Mensagem montada com sucesso!\nNome: ${nome}\nE-mail: ${email}\nAssunto: ${assunto}\nMensagem: ${mensagem}${textoPedido}`;
  }
  return true;
}

async function copiar(id) {
  const elemento = obter(id);
  if (!elemento) return;
  const texto = elemento.textContent.trim();
  try {
    await navigator.clipboard.writeText(texto);
    elemento.setAttribute("aria-label", `${texto} copiado`);
  } catch (erro) {
    // Fallback para ambientes sem acesso à Clipboard API.
    const temporario = document.createElement("textarea");
    temporario.value = texto;
    temporario.setAttribute("readonly", "");
    temporario.style.position = "absolute";
    temporario.style.left = "-9999px";
    document.body.append(temporario);
    temporario.select();
    document.execCommand("copy");
    temporario.remove();
  }
}

function prepararControlesTeclado() {
  // Converte elementos visuais com ações em botões reais, sem alterar seus textos.
  document
    .querySelectorAll(
      "#menu .aba, #empresa .botao, #pedido > .botao, .topo-pedido",
    )
    .forEach((elemento) => {
      if (elemento.tagName === "BUTTON") return;
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = elemento.className;
      botao.innerHTML = elemento.innerHTML;
      const acao = elemento.getAttribute("onclick") || "";

      botao.addEventListener("click", () => {
        const aba = acao.match(
          /mostraAba\(['"](empresa|produtos|contato|faq)['"]\)/,
        );

        if (botao.parentElement?.id === "pedido" && aba?.[1] === "contato") {
          solicitarPedido();
        } else if (aba) {
          mostraAba(aba[1]);
        } else if (acao.includes("limpar()")) {
          limpar();
        }
      });
      elemento.replaceWith(botao);
    });

  document.querySelectorAll(".filtro-linha").forEach((elemento) => {
    if (elemento.tagName === "BUTTON") return;
    const acao = elemento.getAttribute("onclick") || "";
    const filtro = acao.match(/filtra\(['"](todas|comp|rede|prot)['"]\)/);
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = elemento.className;
    botao.append(...elemento.childNodes);
    if (filtro) botao.addEventListener("click", () => filtra(filtro[1]));
    elemento.replaceWith(botao);
  });

  document.querySelectorAll(".copiar-contato").forEach((elemento) => {
    const acao = elemento.getAttribute("onclick") || "";
    const alvo = acao.match(/copiar\(['"]([^'"]+)['"]\)/)?.[1];
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = elemento.className;
    botao.textContent = elemento.textContent;
    botao.addEventListener("click", () => copiar(alvo));
    elemento.replaceWith(botao);
  });

  // Transforma cada pergunta do FAQ em um controle expansível por mouse e teclado.
  document.querySelectorAll("#faq h6").forEach((pergunta, indice) => {
    const resposta = pergunta.nextElementSibling;
    if (!resposta || !resposta.classList.contains("resposta")) return;
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "faq-pergunta";
    botao.textContent = pergunta.textContent.trim();
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", `faq-resposta-${indice}`);
    resposta.id = `faq-resposta-${indice}`;
    resposta.hidden = true;
    botao.addEventListener("click", () => {
      const abrir = botao.getAttribute("aria-expanded") !== "true";
      botao.setAttribute("aria-expanded", String(abrir));
      resposta.hidden = !abrir;
    });
    pergunta.replaceWith(botao);
  });

  const formulario = document.querySelector("#contato form");
  if (formulario) formulario.addEventListener("submit", enviar);
  const buscaCampo = obter("busca");
  if (buscaCampo) buscaCampo.addEventListener("input", busca);
}

function inicializar() {
  prepararControlesTeclado();
  atualizaContadoresLinha();
  montaCatalogo();
  atualizaCarrinho();
  if (obter("anoAtual"))
    obter("anoAtual").textContent = `© ${new Date().getFullYear()} `;
}
// Mantém as funções acessíveis caso algum HTML antigo ainda as invoque.
window.mostraAba = mostraAba;
window.filtra = filtra;
window.busca = busca;
window.adiciona = adiciona;
window.limpar = limpar;
window.alterarQuantidade = alterarQuantidade;
window.atualizaCarrinho = atualizaCarrinho;
window.solicitarPedido = solicitarPedido;
window.enviar = enviar;
window.copiar = copiar;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializar);
} else {
  inicializar();
}
