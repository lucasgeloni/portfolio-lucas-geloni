// Carrega a base CSV e transforma cada linha em um registro.
async function carregarDados(){
  const resposta = await fetch("dados.csv");
  if(!resposta.ok) throw new Error("Não foi possível carregar dados.csv");
  const texto = await resposta.text();
  const linhas = texto.trim().split(/\r?\n/).slice(1);
  return linhas.map(linha=>{
    const [mes,produto,quantidade,preco] = linha.split(",");
    return {mes,produto,quantidade:Number(quantidade),preco:Number(preco)};
  });
}

// Formata valores como moeda brasileira.
const moeda = valor => valor.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

carregarDados().then(dados=>{
  const total = dados.reduce((soma,item)=>soma+item.quantidade*item.preco,0);
  const unidades = dados.reduce((soma,item)=>soma+item.quantidade,0);
  const porProduto = {};
  const porMes = {};
  dados.forEach(item=>{
    porProduto[item.produto] = (porProduto[item.produto]||0) + item.quantidade*item.preco;
    porMes[item.mes] = (porMes[item.mes]||0) + item.quantidade*item.preco;
  });
  const melhorProduto = Object.entries(porProduto).sort((a,b)=>b[1]-a[1])[0];
  const melhorMes = Object.entries(porMes).sort((a,b)=>b[1]-a[1])[0];

  document.getElementById("metrics").innerHTML = `
    <article><span>Faturamento total</span><strong>${moeda(total)}</strong></article>
    <article><span>Unidades vendidas</span><strong>${unidades}</strong></article>
    <article><span>Registros analisados</span><strong>${dados.length}</strong></article>`;
  document.getElementById("insights").innerHTML = `
    <p>O produto com maior faturamento foi <strong>${melhorProduto[0]}</strong>, com ${moeda(melhorProduto[1])}.</p>
    <p>O mês com maior faturamento foi <strong>${melhorMes[0]}</strong>, com ${moeda(melhorMes[1])}.</p>
    <p>O faturamento médio por registro foi de <strong>${moeda(total/dados.length)}</strong>.</p>`;
  document.getElementById("data-table").innerHTML = dados.map(item=>`
    <tr><td>${item.mes}</td><td>${item.produto}</td><td>${item.quantidade}</td>
    <td>${moeda(item.preco)}</td><td>${moeda(item.quantidade*item.preco)}</td></tr>`).join("");
}).catch(erro=>{
  document.getElementById("insights").textContent = erro.message + ". Abra a página com Live Server ou pelo GitHub Pages.";
  document.getElementById("metrics").innerHTML = "";
});
