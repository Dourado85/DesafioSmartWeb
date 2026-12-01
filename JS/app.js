var produtos = [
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

var carrinho = [];
var linhaAtual = "todas";

function mostraAba(aba) {
  document.getElementById("empresa").style.display = "none";
  document.getElementById("produtos").style.display = "none";
  document.getElementById("contato").style.display = "none";
  document.getElementById("faq").style.display = "none";
  document.getElementById(aba).style.display = "block";
}

function montaCatalogo() {
  var html = "";
  var termo = document.getElementById("busca").value.toLowerCase().trim();

  for (var i = 0; i < produtos.length; i++) {

    var correspondeCategoria =
      linhaAtual == "todas" || produtos[i].linha == linhaAtual;

    var textoProduto = (
      produtos[i].nome + " " +
      produtos[i].desc + " " +
      produtos[i].sku
    ).toLowerCase();

    var correspondePesquisa = textoProduto.indexOf(termo) !== -1;

    if (correspondeCategoria && correspondePesquisa) {

      var preco = Number(produtos[i].preco);

      html += "<div class='card'>";
      html += "<div class='card-imagem'>";
      html += "<img src='IMG/" + produtos[i].sku + ".png' alt='" + produtos[i].nome + "'>";
      html += "</div>";

      html += "<div class='card-conteudo'>";
      html += "<span class='card-sku'>" + produtos[i].sku + "</span>";
      html += "<h4>" + produtos[i].nome + "</h4>";
      html += "<p class='card-descricao'>" + produtos[i].desc + "</p>";

      html += "<div class='card-preco'>";
      html += "<strong>" + preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }) + "</strong>";
      html += "<small>ou 10x de " + (preco / 10).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }) + "</small>";
      html += "</div>";

      html += "<div class='botao' onclick='adiciona(" + i + ", this)'>Adicionar ao pedido</div>";
      html += "</div></div>";
    }
  }

  if (html === "") {
    html = "<p>Nenhum produto encontrado.</p>";
  }

  document.getElementById("catalogo").innerHTML = html;
}

function filtra(l) {
  linhaAtual = l;
  montaCatalogo();
}
function busca() {
  var termo = document.getElementById("busca").value;
  var resultado = document.getElementById("resultadoBusca");

  resultado.textContent = "Você digitou: " + termo;

  montaCatalogo();
}

function adiciona(i, botao) {
  var produto = produtos[i];

  var existente = carrinho.find(function (item) {
    return item.sku === produto.sku;
  });

  if (existente) {
    existente.quantidade++;
  } else {
    carrinho.push({
      ...produto,
      quantidade: 1
    });
  }

  atualizaCarrinho();

  botao.textContent = "Adicionado";
  botao.style.background = "#198754";

  setTimeout(function () {
    botao.textContent = "Adicionar ao pedido";
    botao.style.background = "";
  }, 1200);
}
function limpar() {
  carrinho = [];
  atualizaCarrinho();
}
function alterarQuantidade(sku, variacao) {
  var produto = carrinho.find(function (item) {
    return item.sku === sku;
  });

  if (!produto) return;

  produto.quantidade += variacao;

  if (produto.quantidade <= 0) {
    carrinho = carrinho.filter(function (item) {
      return item.sku !== sku;
    });
  }
  atualizaCarrinho();
}
function atualizaCarrinho() {
  var html = "";

  var quantidadeTotal = carrinho.reduce(function (soma, item) {
    return soma + item.quantidade;
  }, 0);

  var total = carrinho.reduce(function (soma, item) {
    return soma + Number(item.preco) * item.quantidade;
  }, 0);

  carrinho.forEach(function (item) {
    var subtotal = Number(item.preco) * item.quantidade;

    html += `
      <div class="item-pedido">
        <div class="item-info">
          <strong>${item.nome}</strong>
          <small>${item.sku}</small>
        </div>

        <div class="item-controle">
          <button onclick="alterarQuantidade('${item.sku}', -1)">−</button>
          <span>${item.quantidade}</span>
          <button onclick="alterarQuantidade('${item.sku}', 1)">+</button>
        </div>

        <strong>
          ${subtotal.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    })}
        </strong>
      </div>
    `;
  });
  document.getElementById("itensPedido").innerHTML = html;
  document.getElementById("qtdPedido").textContent = quantidadeTotal;
  document.getElementById("qtd").textContent = quantidadeTotal;

  document.getElementById("total").textContent =
    total.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
}
function enviar() {
  var nome = document.getElementById("nome").value;
  var email = document.getElemetById("email").value;
  var msg = document.getElementById("msg").value;
  if (nome == "") {
    alert("ERRO!!!");
  }
  if ((email.indexOf("@") = -1)) {
    alert("ERRO NO EMAIL");
  }
  if (msg == "") alert("ERRO");
  document.getElementById("resultado").innerHTML =
    "Nome: " + nome + "<br>Email: " + email + "<br>Mensagem: " + msg;
}

function copiar(id) {
  document.execCommand("copy");
  alert("copiado");
}

window.onload = montaCatalogo();
document.getElementById("anoAtual").textContent =
  "© " + new Date().getFullYear();