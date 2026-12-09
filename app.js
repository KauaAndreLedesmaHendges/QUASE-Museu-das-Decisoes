const seedRecords = [
  { text: 'eu disse que não sentia nada', category: 'amor', date: 'há 2 dias' },
  { text: 'peguei o último trem para uma cidade desconhecida', category: 'lugar', date: 'há 4 dias' },
  { text: 'tentei acreditar que estava tudo bem', category: 'vida', date: 'há 1 semana' },
  { text: 'perguntei o nome da pessoa ao meu lado', category: 'amor', date: 'ontem' },
  { text: 'mande o projeto que dormia na gaveta', category: 'sonho', date: 'há 3 dias' },
  { text: 'liguei de volta depois da discussão', category: 'palavras', date: 'há 5 dias' },
  { text: 'troquei o roteiro pelo caminho mais longo', category: 'lugar', date: 'há 2 semanas' },
  { text: 'aceitei o convite que tinha medo de aceitar', category: 'vida', date: 'há 6 dias' },
  { text: 'tentei escrever a primeira frase do livro', category: 'sonho', date: 'há 9 dias' },
  { text: 'pedi desculpas sem esperar resposta', category: 'palavras', date: 'há 11 dias' },
  { text: 'bebi o café olhando nos olhos dele', category: 'amor', date: 'há 3 semanas' },
  { text: 'disse não sem explicar demais', category: 'vida', date: 'há 1 mês' }
];

const palettes = {
  amor: ['#df9a8c', '#b44f43'], vida: ['#b9bda3', '#70775a'], palavras: ['#d8c56f', '#817128'],
  lugar: ['#a8bdd4', '#58779a'], sonho: ['#c4b1ca', '#76607d']
};

let records = JSON.parse(localStorage.getItem('quase-records') || 'null') || seedRecords;
let activeCategory = 'todos';

const grid = document.getElementById('museumGrid');
const modal = document.getElementById('almostModal');
const textInput = document.getElementById('almostText');
const countLabel = document.getElementById('countLabel');

function render(recordsToRender = records) {
  grid.innerHTML = '';
  recordsToRender.forEach((record, index) => {
    const [color, accent] = palettes[record.category] || palettes.vida;
    const card = document.createElement('article');
    card.className = 'card entering';
    card.style.setProperty('--card-color', color);
    card.style.setProperty('--card-accent', accent);
    card.style.animationDelay = `${index * 35}ms`;
    card.innerHTML = `
      <div class="card-top"><span class="card-index">${String(index + 1).padStart(3, '0')}</span><span>${record.date}</span></div>
      <p class="card-copy">eu quase ${record.text}</p>
      <div class="card-meta"><span class="card-tag">${record.category}</span><span class="card-orb"></span></div>`;
    grid.appendChild(card);
  });
  countLabel.textContent = String(records.length).padStart(3, '0');
}

function filterCards(category) {
  activeCategory = category;
  document.querySelectorAll('.filter').forEach(btn => btn.classList.toggle('active', btn.dataset.category === category));
  render(category === 'todos' ? records : records.filter(record => record.category === category));
}

function openModal() { modal.showModal(); setTimeout(() => textInput.focus(), 100); }
function closeModal() { modal.close(); }

document.getElementById('openModal').addEventListener('click', openModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => filterCards(button.dataset.category)));
document.querySelectorAll('.nav-link').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.getElementById(button.dataset.view + 'View').classList.add('active');
}));
document.getElementById('brandButton').addEventListener('click', () => document.querySelector('[data-view="gallery"]').click());

document.querySelectorAll('.category').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.category').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
}));

document.getElementById('almostForm').addEventListener('submit', event => {
  event.preventDefault();
  const text = textInput.value.trim();
  if (!text) return;
  const category = document.querySelector('.category.active').dataset.category;
  records.unshift({ text, category, date: 'agora' });
  localStorage.setItem('quase-records', JSON.stringify(records));
  textInput.value = '';
  closeModal();
  filterCards('todos');
  document.querySelector('[data-view="gallery"]').click();
});

document.getElementById('shuffleButton').addEventListener('click', () => {
  const source = activeCategory === 'todos' ? [...records] : records.filter(record => record.category === activeCategory);
  for (let i = source.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [source[i], source[j]] = [source[j], source[i]];
  }
  render(source);
});

const canvas = document.getElementById('constellation');
const ctx = canvas.getContext('2d');
let dots = [];
function resizeCanvas() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  dots = Array.from({ length: 28 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.4 + .3 }));
}
function drawConstellation() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.fillStyle = '#74766d';
  dots.forEach((dot, i) => { ctx.beginPath(); ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2); ctx.fill(); if (i % 3 === 0) dots[i].y += .035; });
  requestAnimationFrame(drawConstellation);
}
resizeCanvas();
addEventListener('resize', resizeCanvas);
drawConstellation();
render();
