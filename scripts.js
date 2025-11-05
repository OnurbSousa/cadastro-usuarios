// Função para buscar o endereço via API do ViaCEP
async function buscarEndereco(cep) {
  if (cep.length !== 8) return; // só busca se o CEP tiver 8 dígitos

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resposta.json();

    if (dados.erro) {
      alert("CEP não encontrado!");
      return;
    }

    document.getElementById('rua').value = dados.logradouro || '';
    document.getElementById('bairro').value = dados.bairro || '';
    document.getElementById('cidade').value = dados.localidade || '';
    document.getElementById('estado').value = dados.uf || '';

  } catch (erro) {
    console.error("Erro ao buscar o CEP:", erro);
  }
}

// Função para salvar no localStorage
function salvarDados() {
  const usuario = {
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value,
    cep: document.getElementById('cep').value,
    rua: document.getElementById('rua').value,
    bairro: document.getElementById('bairro').value,
    cidade: document.getElementById('cidade').value,
    estado: document.getElementById('estado').value,
  };

  localStorage.setItem('usuario', JSON.stringify(usuario));
  document.getElementById('mensagem').innerText = "Dados salvos com sucesso!";
}

// Função para restaurar dados do localStorage
function restaurarDados() {
  const dados = localStorage.getItem('usuario');
  if (dados) {
    const usuario = JSON.parse(dados);
    document.getElementById('nome').value = usuario.nome || '';
    document.getElementById('email').value = usuario.email || '';
    document.getElementById('cep').value = usuario.cep || '';
    document.getElementById('rua').value = usuario.rua || '';
    document.getElementById('bairro').value = usuario.bairro || '';
    document.getElementById('cidade').value = usuario.cidade || '';
    document.getElementById('estado').value = usuario.estado || '';
  }
}

// Eventos
document.getElementById('cep').addEventListener('blur', (e) => buscarEndereco(e.target.value));

document.getElementById('formCadastro').addEventListener('submit', (e) => {
  e.preventDefault();
  salvarDados();
});

window.addEventListener('load', restaurarDados);
