let dados = [];
const containerPrincipal = document.querySelector('main');
const caixaBusca = document.getElementById('caixa-busca');
const botaoBusca = document.getElementById('botao-busca');

/**
 * Renderiza os artigos na tela a partir de uma lista de dados.
 * @param {Array} listaDados - A lista de linguagens a ser exibida.
 */
function renderizarArtigos(listaDados) {
  // Limpa o conteúdo atual do container principal
  containerPrincipal.innerHTML = '';

  if (listaDados.length === 0) {
    containerPrincipal.innerHTML = '<p>Nenhum resultado encontrado.</p>';
    return;
  }

  listaDados.forEach(item => {
    const article = document.createElement('article');
    article.innerHTML = `
      <h2>${item.nome}</h2>
      <p><strong>Criador:</strong> ${item.criador} | <strong>Ano:</strong> ${item.data_criacao}</p>
      <p>${item.descricao}</p>
      <a href="${item.link}" target="_blank">Saiba mais</a>
    `;
    containerPrincipal.appendChild(article);
  });
}

/**
 * Filtra os dados com base no termo de busca e renderiza o resultado.
 */
function iniciarBusca() {
  const termoBusca = caixaBusca.value.toLowerCase();
  const resultados = dados.filter(item => 
    item.nome.toLowerCase().includes(termoBusca) ||
    item.descricao.toLowerCase().includes(termoBusca)
  );
  renderizarArtigos(resultados);
}

/**
 * Carrega os dados iniciais do arquivo JSON.
 */
async function carregarDados() {
  const resposta = await fetch("data.json");
  dados = await resposta.json();
  renderizarArtigos(dados); // Exibe todos os dados inicialmente
}

// Adiciona os eventos aos elementos da página
botaoBusca.addEventListener('click', iniciarBusca);
caixaBusca.addEventListener('keyup', iniciarBusca); // Busca enquanto digita
document.addEventListener('DOMContentLoaded', carregarDados); // Carrega os dados quando a página é carregada