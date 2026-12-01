/* ==========================================================
   Nós e o Céu - JavaScript (2ª entrega)
   Funcionalidades:
   1) Contagem regressiva até o evento
   2) Menu que destaca a seção visível ao rolar a página
   3) Validação dos formulários (inscrição e contato)
   4) Contador de vagas que diminui a cada inscrição (salvo no navegador)
   5) Máscara automática no campo de telefone
   6) Modal de confirmação (Bootstrap) e lightbox (plug-in GLightbox)
   ========================================================== */

// Espera o HTML carregar por completo antes de mexer nos elementos
document.addEventListener('DOMContentLoaded', function () {
  iniciarContagem();
  iniciarMenuAtivo();
  iniciarMascaraTelefone();
  iniciarFormularios();
  iniciarLightbox();
});

/* ---------- 1) Contagem regressiva ---------- */
function iniciarContagem() {
  const caixa = document.getElementById('contagem');
  if (!caixa) return; // só existe na página inicial

  // 12/12/2026 às 19h (horário de Brasília, UTC-3)
  const alvo = new Date('2026-12-12T19:00:00-03:00').getTime();
  let relogio;

  // Coloca um zero na frente quando o número tem um dígito só (5 vira 05)
  const doisDigitos = (n) => String(n).padStart(2, '0');

  function atualizar() {
    const resto = alvo - Date.now(); // milissegundos que faltam
    if (resto <= 0) {
      caixa.textContent = 'O evento já começou!';
      clearInterval(relogio);
      return;
    }
    const segundos = Math.floor(resto / 1000);
    document.getElementById('cd-dias').textContent = doisDigitos(Math.floor(segundos / 86400));
    document.getElementById('cd-horas').textContent = doisDigitos(Math.floor((segundos % 86400) / 3600));
    document.getElementById('cd-min').textContent = doisDigitos(Math.floor((segundos % 3600) / 60));
    document.getElementById('cd-seg').textContent = doisDigitos(segundos % 60);
  }

  atualizar();                          // mostra o valor logo de início
  relogio = setInterval(atualizar, 1000); // e atualiza a cada 1 segundo
}

/* ---------- 2) Menu ativo ao rolar ---------- */
function iniciarMenuAtivo() {
  // Só os links do menu que apontam para seções da própria página (#sobre, #equipe...)
  const links = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
  if (links.length === 0) return;

  function marcar() {
    let atual = null;
    links.forEach(function (link) {
      const secao = document.querySelector(link.getAttribute('href'));
      // A seção "já passou" do topo? Então esse link é o candidato atual
      if (secao && secao.getBoundingClientRect().top <= 140) atual = link;
    });
    links.forEach(function (link) {
      link.classList.toggle('active', link === atual);
      if (link === atual) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', marcar); // evento de rolagem
  marcar();
}

/* ---------- 3) Validação dos formulários ---------- */
// Cada campo tem uma regra: devolve '' se estiver certo, ou a mensagem de erro
const regras = {
  nome: (v) => (v.trim().length >= 5 && v.trim().split(/\s+/).length >= 2)
    ? '' : 'Digite seu nome completo (nome e sobrenome).',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
    ? '' : 'Digite um e-mail válido, como nome@email.com.',
  telefone: (v) => {
    const digitos = v.replace(/\D/g, ''); // tira tudo que não é número
    return (digitos.length === 10 || digitos.length === 11)
      ? '' : 'Digite o telefone com DDD, por exemplo (62) 99999-9999.';
  },
  participantes: (v) => (Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= 10)
    ? '' : 'Informe de 1 a 10 participantes.',
  mensagem: (v) => (v.trim().length >= 5)
    ? '' : 'Escreva uma mensagem com pelo menos 5 letras.'
};

// Confere um campo e mostra (ou limpa) o erro na tela
function validarCampo(campo) {
  const regra = regras[campo.name];
  if (!regra) return true;
  const erro = regra(campo.value);

  // Cria a linha de erro embaixo do campo, se ainda não existir
  let aviso = campo.nextElementSibling;
  if (!aviso || !aviso.classList.contains('invalid-feedback')) {
    aviso = document.createElement('div');
    aviso.className = 'invalid-feedback';
    campo.after(aviso);
  }
  aviso.textContent = erro;
  campo.classList.toggle('is-invalid', erro !== ''); // classes do Bootstrap
  campo.classList.toggle('is-valid', erro === '');
  return erro === '';
}

// Mostra uma mensagem de sucesso ou de erro no fim do formulário
function mostrarAviso(form, texto, tipo) {
  let aviso = form.querySelector('.aviso-form');
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.className = 'aviso-form alert mt-3 mb-0';
    aviso.setAttribute('role', 'alert');
    form.append(aviso);
  }
  aviso.className = 'aviso-form alert mt-3 mb-0 alert-' + tipo;
  aviso.textContent = texto;
}

function iniciarFormularios() {
  document.querySelectorAll('form.formulario').forEach(function (form) {
    const campos = form.querySelectorAll('input');

    campos.forEach(function (campo) {
      campo.addEventListener('blur', () => validarCampo(campo)); // ao sair do campo
      campo.addEventListener('input', function () {              // ao digitar, corrige na hora
        if (campo.classList.contains('is-invalid')) validarCampo(campo);
      });
    });

    form.addEventListener('submit', function (evento) {
      evento.preventDefault(); // impede a página de recarregar
      let primeiroErro = null;
      campos.forEach(function (campo) {
        if (!validarCampo(campo) && !primeiroErro) primeiroErro = campo;
      });
      if (primeiroErro) {
        primeiroErro.focus();
        mostrarAviso(form, 'Confira os campos destacados.', 'danger');
        return;
      }
      if (form.id === 'form-inscricao') {
        reservarVagas(form);
      } else {
        mostrarAviso(form, 'Mensagem enviada com sucesso! Responderemos em breve.', 'success');
        form.reset();
        campos.forEach((c) => c.classList.remove('is-valid'));
      }
    });
  });
  atualizarVagas();
}

/* ---------- 4) Contador de vagas ---------- */
const VAGAS_TOTAIS = 80;
const CHAVE_VAGAS = 'noiteCeuVagas';

// Lê as vagas salvas no navegador (localStorage); se não houver, começa com 80
function lerVagasSalvas() {
  try {
    const salvo = Number(localStorage.getItem(CHAVE_VAGAS));
    if (localStorage.getItem(CHAVE_VAGAS) !== null && Number.isInteger(salvo) && salvo >= 0 && salvo <= VAGAS_TOTAIS) {
      return salvo;
    }
  } catch (e) { /* localStorage bloqueado: segue sem salvar */ }
  return VAGAS_TOTAIS;
}

let vagasRestantes = lerVagasSalvas();

// Guarda o número de vagas para não voltar a 80 ao recarregar a página
function salvarVagas() {
  try { localStorage.setItem(CHAVE_VAGAS, vagasRestantes); } catch (e) { /* ignora */ }
}

function atualizarVagas() {
  const texto = document.getElementById('vagas-restantes');
  const barra = document.getElementById('barra-vagas');
  if (!texto || !barra) return;
  texto.textContent = vagasRestantes;
  const ocupado = Math.round(((VAGAS_TOTAIS - vagasRestantes) / VAGAS_TOTAIS) * 100);
  barra.style.width = ocupado + '%';
  barra.parentElement.setAttribute('aria-valuenow', ocupado);

  // Se as vagas já acabaram (ex.: ao recarregar a página), bloqueia o formulário
  const form = document.getElementById('form-inscricao');
  if (form && vagasRestantes === 0) {
    form.querySelector('button[type="submit"]').disabled = true;
    mostrarAviso(form, 'Vagas esgotadas! Obrigada pelo interesse.', 'warning');
  }
}

function reservarVagas(form) {
  const quantidade = Number(form.elements['participantes'].value);
  if (quantidade > vagasRestantes) {
    mostrarAviso(form, 'Restam apenas ' + vagasRestantes + ' vagas.', 'danger');
    return;
  }
  const primeiroNome = form.elements['nome'].value.trim().split(/\s+/)[0];
  const antigo = form.querySelector('.aviso-form');
  if (antigo) antigo.remove(); // limpa avisos anteriores
  vagasRestantes -= quantidade; // diminui as vagas
  salvarVagas();
  atualizarVagas();             // se zerou, mostra o aviso de esgotado
  abrirModalConfirmacao(primeiroNome, quantidade);
  form.reset();
  form.querySelectorAll('input').forEach((c) => c.classList.remove('is-valid'));
}

/* ---------- 5) Máscara de telefone ---------- */
// Formata enquanto a pessoa digita: (62) 99999-9999 ou (62) 9999-9999
function iniciarMascaraTelefone() {
  const campo = document.getElementById('telefone');
  if (!campo) return; // só existe na página inicial

  campo.setAttribute('inputmode', 'numeric');
  campo.setAttribute('maxlength', '15');
  campo.setAttribute('placeholder', '(62) 99999-9999');

  campo.addEventListener('input', function () {
    const d = campo.value.replace(/\D/g, '').slice(0, 11); // só números, até 11
    let texto = d;
    if (d.length > 10)      texto = '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
    else if (d.length > 6)  texto = '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    else if (d.length > 2)  texto = '(' + d.slice(0, 2) + ') ' + d.slice(2);
    else if (d.length > 0)  texto = '(' + d;
    campo.value = texto;
  });
}

/* ---------- 6) Modal de confirmação e lightbox ---------- */
// Abre o modal do Bootstrap com o resumo da inscrição
function abrirModalConfirmacao(nome, quantidade) {
  const modal = document.getElementById('modal-inscricao');
  document.getElementById('modal-texto').textContent = 'Tudo certo, ' + nome + '! Reservamos ' + quantidade +
    (quantidade === 1 ? ' vaga' : ' vagas') + ' para a Noite de Observação Astronômica, em 12 de dezembro, às 19h.';
  bootstrap.Modal.getOrCreateInstance(modal).show();
}

// Ativa o plug-in GLightbox nas imagens dos astros (links com a classe .glightbox)
function iniciarLightbox() {
  if (typeof GLightbox !== 'function') return; // a página não carregou o plug-in
  GLightbox({ selector: '.glightbox', loop: true, touchNavigation: true });
}
