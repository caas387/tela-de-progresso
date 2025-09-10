// Simulação de dados
const progresso = {
  jogos: 12,
  conquistas: 5,
  atividade: "Hoje",
  tempo: "2h 30min",
  estrelas: 18
};

// Atualiza valores dos cards
document.getElementById('jogosValor').textContent = progresso.jogos;
document.getElementById('conquistasValor').textContent = progresso.conquistas;
document.getElementById('atividadeValor').textContent = progresso.atividade;
document.getElementById('tempoValor').textContent = progresso.tempo;

// Gráfico de barras cartoon
const ctx = document.getElementById('progressChart').getContext('2d');
const progressChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Jogos', 'Conquistas', 'Tempo', 'Estrelas'],
    datasets: [{
      label: 'Progresso',
      data: [progresso.jogos, progresso.conquistas, 2.5, progresso.estrelas],
      backgroundColor: [
        '#2193b0', '#e1ad01', '#2ecc40', '#f7b731'
      ],
      borderRadius: 18,
      borderSkipped: false
    }]
  },
  options: {
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true }
    },
    scales: {
      y: { beginAtZero: true, ticks: { font: { size: 18 } } },
      x: { ticks: { font: { size: 18 } } }
    }
  }
});

// Animação de estrelas ao bater meta
function animarEstrelas() {
  const conquistas = document.querySelector('.card-conquistas');
  conquistas.classList.add('brilho');
  setTimeout(() => conquistas.classList.remove('brilho'), 1500);

  // Estrelas animadas
  for (let i = 0; i < 8; i++) {
    const estrela = document.createElement('i');
    estrela.className = 'bi bi-star-fill estrela-animada';
    estrela.style.left = `${50 + Math.random() * 100}px`;
    estrela.style.top = `${-20 + Math.random() * 40}px`;
    estrela.style.animationDelay = `${Math.random()}s`;
    conquistas.appendChild(estrela);
    setTimeout(() => estrela.remove(), 1800);
  }
}
if (progresso.conquistas >= 5) animarEstrelas();

// Acessibilidade: navegação por teclado nos cards
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      card.classList.add('brilho');
      setTimeout(() => card.classList.remove('brilho'), 800);
    }
  });
});

// Tooltips acessíveis (usando title)
cards.forEach(card => {
  card.setAttribute('title', card.querySelector('.card-label').textContent);
});

// Animação de entrada
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card').forEach((el, i) => {
    el.style.opacity = 0;
    setTimeout(() => {
      el.style.transition = 'opacity 0.6s cubic-bezier(.68,-0.55,.27,1.55)';
      el.style.opacity = 1;
    }, 200 + i * 150);
  });
});

const i18n = {
  "pt-br": {
    titulo: "Seu Progresso!",
    jogos: "Jogos jogados",
    conquistas: "Conquistas",
    atividade: "Última atividade",
    tempo: "Tempo total",
    balao: "Parabéns! Olhe suas conquistas!",
    ajustes: "Ajustes"
  },
  "en": {
    titulo: "Your Progress!",
    jogos: "Games played",
    conquistas: "Achievements",
    atividade: "Last activity",
    tempo: "Total time",
    balao: "Congratulations! Check your achievements!",
    ajustes: "Settings"
  }
};

function setLangDashboard(lang) {
  document.documentElement.lang = lang;
  document.title = i18n[lang].titulo;
  document.getElementById('titulo-dashboard').textContent = i18n[lang].titulo;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = i18n[lang][el.getAttribute('data-i18n')];
  });
  document.getElementById('balao-dashboard').textContent = i18n[lang].balao;
  document.getElementById('btnAjustes').setAttribute('aria-label', i18n[lang].ajustes);
}

// Ao carregar, aplica o idioma salvo
const lang = JSON.parse(localStorage.getItem('idioma')) || 'pt-br';
setLangDashboard(lang);