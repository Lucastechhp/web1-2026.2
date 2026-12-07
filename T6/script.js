
const nome = document.getElementById('nome');
const lanche = document.getElementById('lanche');
const quantidade = document.getElementById('quantidade');
const pimenta = document.getElementById('pimenta');
const valorPimenta = document.getElementById('valor-pimenta');
const horario = document.getElementById('horario');
const observacoes = document.getElementById('observacoes');
const mensagens = document.getElementById('mensagens');
const listaPedidos = document.getElementById('lista-pedidos');

function obterRadioMarcado(nomeDoGrupo) {
  const opcoes = document.querySelectorAll('input[name="' + nomeDoGrupo + '"]');
  for (const opcao of opcoes) {
    if (opcao.checked) {
      return opcao;
    }
  }
  return null;
}

function obterAdicionais() {
  const marcados = document.querySelectorAll('input[name="adicional"]:checked');
  const nomes = [];
  let soma = 0;
  marcados.forEach(function (item) {
    nomes.push(item.value);
    soma = soma + Number(item.dataset.preco);
  });
  return { nomes: nomes, soma: soma };
}

function criar(tag, texto) {
  const elemento = document.createElement(tag);
  elemento.textContent = texto;
  return elemento;
}

function mostrarErro(campo, texto) {
  mensagens.appendChild(criar('p', texto));
  campo.classList.add('erro');
}

function atualizarResumo() {
  const cartoes = document.querySelectorAll('.card-pedido');
  let total = 0;
  cartoes.forEach(function (cartao) {
    total = total + Number(cartao.dataset.subtotal);
  });
  if (cartoes.length === 0) {
    document.getElementById('contador').textContent = 'Nenhum pedido registrado';
  } else {
    document.getElementById('contador').textContent = cartoes.length + ' pedido(s) registrado(s)';
  }
  document.getElementById('total-geral').textContent = 'Total geral: R$ ' + total.toFixed(2);
}

function limparFormulario() {
  document.getElementById('form-pedido').reset();
  valorPimenta.textContent = 0;
  nome.focus();
}

pimenta.addEventListener('input', function () {
  valorPimenta.textContent = pimenta.value;
});

document.getElementById('btn-adicionar').addEventListener('click', function () {
  mensagens.textContent = '';
  document.querySelectorAll('.erro').forEach(function (el) {
    el.classList.remove('erro');
  });

  const tamanho = obterRadioMarcado('tamanho');
  const entrega = obterRadioMarcado('entrega');

  if (nome.value.trim() === '') {
    mostrarErro(nome, 'Informe o nome do cliente.');
  }
  if (lanche.value === '') {
    mostrarErro(lanche, 'Selecione um lanche.');
  }
  if (tamanho === null) {
    mostrarErro(document.getElementById('grupo-tamanho'), 'Escolha o tamanho.');
  }
  if (entrega === null) {
    mostrarErro(document.getElementById('grupo-entrega'), 'Escolha a entrega.');
  }
  if (horario.value === '') {
    mostrarErro(horario, 'Informe o horário.');
  }
  if (mensagens.children.length > 0) {
    return; 
  }

  const opcaoEscolhida = lanche.options[lanche.selectedIndex]; 
  const precoLanche = Number(opcaoEscolhida.dataset.preco);
  const adicionais = obterAdicionais();
  const subtotal = (precoLanche + Number(tamanho.dataset.preco) + adicionais.soma) * Number(quantidade.value);

  const cartao = document.createElement('article');
  cartao.classList.add('card-pedido');
  cartao.dataset.subtotal = subtotal;

  cartao.appendChild(criar('h3', nome.value + ' - ' + lanche.value + ' (' + tamanho.value + ')'));
  cartao.appendChild(criar('p', 'Qtd: ' + quantidade.value + ' | ' + entrega.value + ' às ' + horario.value));
  cartao.appendChild(criar('p', 'Pimenta: ' + pimenta.value + '/5'));

  if (adicionais.nomes.length > 0) {
    const ul = document.createElement('ul'); // Trecho D
    adicionais.nomes.forEach(function (nomeAdicional) {
      ul.appendChild(criar('li', nomeAdicional));
    });
    cartao.appendChild(ul);
  }

  if (observacoes.value.trim() !== '') {
    cartao.appendChild(criar('p', 'Obs.: ' + observacoes.value));
  }

  const linhaSubtotal = criar('p', 'Subtotal: R$ ' + subtotal.toFixed(2));
  linhaSubtotal.classList.add('subtotal');
  cartao.appendChild(linhaSubtotal);

  const botaoPronto = criar('button', 'Pronto');
  botaoPronto.addEventListener('click', function () {
    cartao.classList.toggle('pronto');
  });
  cartao.appendChild(botaoPronto);

  const botaoRemover = criar('button', 'Remover');
  botaoRemover.classList.add('btn-remover');
  botaoRemover.addEventListener('click', function () {
    cartao.remove();
    atualizarResumo();
  });
  cartao.appendChild(botaoRemover);

  listaPedidos.appendChild(cartao);
  atualizarResumo();
  limparFormulario(); 
});

document.getElementById('btn-limpar').addEventListener('click', function () {
  mensagens.textContent = '';
  limparFormulario();
});