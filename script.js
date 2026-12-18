const raiz = document.documentElement;

/* Ano no rodapé */
const ano = document.getElementById('ano');
if (ano) ano.textContent = new Date().getFullYear();

/* ---------- Tema claro/escuro (data-tema + localStorage) ---------- */
const temaBtn = document.querySelector('.tema-btn');
function aplicarTema(tema) {
  raiz.setAttribute('data-tema', tema);
  temaBtn.setAttribute('aria-pressed', String(tema === 'escuro'));
}
aplicarTema(raiz.dataset.tema || 'claro');
temaBtn.addEventListener('click', () => {
  const novo = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  aplicarTema(novo);
  try { localStorage.setItem('tema', novo); } catch (e) { /* modo privado */ }
});

/* ---------- Menu responsivo (aria-expanded + hidden) ---------- */
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const celular = window.matchMedia('(max-width: 44rem)');
function fecharMenu() {
  menu.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
}
function ajustarMenu() {
  if (celular.matches) fecharMenu();
  else menu.hidden = false;
}
celular.addEventListener('change', ajustarMenu);
ajustarMenu();
menuBtn.addEventListener('click', () => {
  const aberto = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!aberto));
  menu.hidden = aberto;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && celular.matches && !menu.hidden) {
    fecharMenu();
    menuBtn.focus();
  }
});

/* ---------- Calendário: busca em tempo real (funcionalidade extra) ---------- */
const busca = document.getElementById('busca');
if (busca) {
  const linhas = document.querySelectorAll('#jogos tbody tr');
  const aviso = document.getElementById('aviso');
  busca.addEventListener('input', () => {
    const q = busca.value.trim().toLowerCase();
    let n = 0;
    linhas.forEach((tr) => {
      const ok = tr.textContent.toLowerCase().includes(q);
      tr.hidden = !ok;
      if (ok) n++;
    });
    aviso.textContent = n ? n + ' jogo(s) encontrado(s).' : 'Nenhum jogo encontrado. Tente outro nome de time.';
  });
}

/* ---------- Times: cards do JSON, filtros e <dialog> ---------- */
const lista = document.getElementById('lista-times');
if (lista) {
  const status = document.getElementById('status-times');
  const botoes = document.querySelectorAll('.filtro-btn');
  const dialogo = document.getElementById('detalhe');
  const nomes = { adulto: 'Adulto', veterano: 'Veterano', feminino: 'Feminino' };
  let times = [];

  function criarCard(t) {
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.id = t.id;
    card.dataset.categoria = t.categoria;

    const img = document.createElement('img');
    img.setAttribute('src', t.escudo);
    img.setAttribute('alt', '');
    img.setAttribute('width', '80');
    img.setAttribute('height', '96');
    img.setAttribute('loading', 'lazy');

    const h3 = document.createElement('h3');
    h3.textContent = t.nome;
    const bairro = document.createElement('p');
    bairro.textContent = 'Bairro ' + t.bairro;
    const selo = document.createElement('span');
    selo.className = 'selo';
    selo.textContent = nomes[t.categoria];

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn';
    btn.dataset.id = t.id;
    btn.textContent = 'Ver detalhes';
    btn.setAttribute('aria-label', 'Ver detalhes do ' + t.nome);

    card.append(img, h3, bairro, selo, btn);
    return card;
  }

  function filtrar(filtro) {
    let n = 0;
    lista.querySelectorAll('.card').forEach((card) => {
      const mostra = filtro === 'todos' || card.dataset.categoria === filtro;
      card.hidden = !mostra;
      if (mostra) n++;
    });
    status.textContent = n + ' time(s) exibido(s).';
  }

  botoes.forEach((b) => {
    b.addEventListener('click', () => {
      botoes.forEach((x) => {
        x.classList.remove('ativo');
        x.setAttribute('aria-pressed', 'false');
      });
      b.classList.add('ativo');
      b.setAttribute('aria-pressed', 'true');
      filtrar(b.dataset.filtro);
    });
  });

  function abrirDetalhe(id) {
    const t = times.find((x) => x.id === id);
    if (!t) return;
    const img = document.getElementById('detalhe-img');
    img.setAttribute('src', t.escudo);
    img.setAttribute('alt', 'Escudo do ' + t.nome);
    document.getElementById('detalhe-nome').textContent = t.nome;
    document.getElementById('detalhe-bairro').textContent = t.bairro;
    document.getElementById('detalhe-categoria').textContent = nomes[t.categoria];
    document.getElementById('detalhe-fundacao').textContent = t.fundacao;
    document.getElementById('detalhe-campo').textContent = t.campo;
    document.getElementById('detalhe-descricao').textContent = t.descricao;
    dialogo.showModal();
  }

  lista.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-id]');
    if (btn) abrirDetalhe(btn.dataset.id);
  });
  document.getElementById('fechar').addEventListener('click', () => dialogo.close());
  dialogo.addEventListener('click', (e) => {
    if (e.target === dialogo) dialogo.close(); /* clique fora do conteúdo */
  });

  fetch('data/times.json')
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then((dados) => {
      times = dados;
      times.forEach((t) => lista.append(criarCard(t)));
      filtrar('todos');
    })
    .catch(() => {
      status.textContent = 'Não foi possível carregar os times. Abra o site por um servidor (GitHub Pages ou Live Server).';
    });
}

/* ---------- Formulário de inscrição ---------- */
const form = document.getElementById('form-inscricao');
if (form) {
  const campos = form.querySelectorAll('input, select');
  const statusForm = document.getElementById('form-status');

  function mensagem(c) {
    const v = c.validity;
    if (v.valueMissing) return c.type === 'checkbox' ? 'Marque esta opção para continuar.' : 'Preencha este campo.';
    if (v.tooShort) return 'Use pelo menos ' + c.minLength + ' caracteres.';
    if (v.typeMismatch) return 'Digite um e-mail válido, como nome@exemplo.com.';
    if (v.patternMismatch) return c.dataset.msg || 'Formato inválido.';
    if (v.badInput) return 'Digite apenas números.';
    if (v.rangeUnderflow) return 'O mínimo é ' + c.min + '.';
    if (v.rangeOverflow) return 'O máximo é ' + c.max + '.';
    return '';
  }

  function validar(c) {
    const msg = mensagem(c);
    c.setAttribute('aria-invalid', msg ? 'true' : 'false');
    document.getElementById(c.id + '-erro').textContent = msg;
    return !msg;
  }

  campos.forEach((c) => {
    c.addEventListener('blur', () => validar(c));
    c.addEventListener('input', () => {
      if (c.getAttribute('aria-invalid') === 'true') validar(c);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let primeiroErro = null;
    campos.forEach((c) => {
      if (!validar(c) && !primeiroErro) primeiroErro = c;
    });
    if (primeiroErro) {
      statusForm.className = '';
      statusForm.textContent = 'Corrija os campos destacados antes de enviar.';
      primeiroErro.focus();
      return;
    }
    const time = form.elements.time.value.trim();
    form.reset();
    campos.forEach((c) => c.setAttribute('aria-invalid', 'false'));
    statusForm.className = 'ok';
    statusForm.textContent = 'Inscrição do ' + time + ' enviada. Entraremos em contato pelo e-mail informado.';
  });
}
