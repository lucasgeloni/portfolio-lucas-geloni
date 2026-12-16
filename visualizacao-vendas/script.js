// Lê os dados do arquivo CSV para montar os gráficos.
async function carregarDados(){
  const resposta = await fetch("dados.csv");
  if(!resposta.ok) throw new Error("Não foi possível carregar dados.csv");
  const texto = await resposta.text();
  return texto.trim().split(/\r?\n/).slice(1).map(linha=>{
    const [mes,produto,quantidade,preco] = linha.split(",");
    return {mes,produto,quantidade:Number(quantidade),preco:Number(preco)};
  });
}

// Agrupa o faturamento por mês e por produto.
function agrupar(dados,chave){
  return dados.reduce((resultado,item)=>{
    resultado[item[chave]] = (resultado[item[chave]]||0) + item.quantidade*item.preco;
    return resultado;
  },{});
}

function desenharBarras(elementoId, dados){
  const entradas = Object.entries(dados);
  const largura=720, altura=300, margem=55;
  const maximo=Math.max(...entradas.map(item=>item[1]));
  const espacamento=(largura-2*margem)/entradas.length;
  const barras=entradas.map(([nome,valor],i)=>{
    const h=(valor/maximo)*190;
    const x=margem+i*espacamento+espacamento*.2;
    const y=220-h;
    return `<rect class="bar" x="${x}" y="${y}" width="${espacamento*.6}" height="${h}" rx="5"/>
      <text x="${x+espacamento*.3}" y="${y-8}" text-anchor="middle">${Math.round(valor).toLocaleString("pt-BR")}</text>
      <text x="${x+espacamento*.3}" y="245" text-anchor="middle">${nome}</text>`;
  }).join("");
  document.getElementById(elementoId).innerHTML=`<svg viewBox="0 0 ${largura} ${altura}" role="img" aria-label="Gráfico de barras de faturamento">${barras}<line class="axis" x1="${margem}" y1="220" x2="${largura-margem/2}" y2="220"/></svg>`;
}

carregarDados().then(dados=>{
  const porMes=agrupar(dados,"mes");
  const porProduto=agrupar(dados,"produto");
  desenharBarras("monthly-chart",porMes);
  desenharBarras("product-chart",porProduto);
  const maiorMes=Object.entries(porMes).sort((a,b)=>b[1]-a[1])[0];
  document.getElementById("interpretation").textContent =
    `Na base simulada, ${maiorMes[0]} apresentou o maior faturamento (${maiorMes[1].toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}). O gráfico permite comparar os períodos e observar a participação de cada produto no faturamento.`;
}).catch(erro=>{
  document.getElementById("interpretation").textContent=erro.message+". Abra a página com Live Server ou pelo GitHub Pages.";
});
