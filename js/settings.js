const i18n = {
  "pt-br": {
    ajustes: "Ajustes",
    modoCalmo: "Modo calmo",
    coresVibrantes: "Cores vibrantes",
    som: "Som",
    idioma: "Idioma:",
    voltar: "Voltar",
    balao: "Você pode mudar tudo aqui quando quiser!",
    trocarAvatar: "Trocar avatar"
  },
  "en": {
    ajustes: "Settings",
    modoCalmo: "Calm mode",
    coresVibrantes: "Vibrant colors",
    som: "Sound",
    idioma: "Language:",
    voltar: "Back",
    balao: "You can change everything here whenever you want!",
    trocarAvatar: "Change avatar"
  }
};

function setLang(lang) {
  document.documentElement.lang = lang;
  document.getElementById('titulo-ajustes').textContent = i18n[lang].ajustes;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = i18n[lang][el.getAttribute('data-i18n')];
  });
  document.getElementById('balao-ajustes').textContent = i18n[lang].balao;
  document.getElementById('btnTrocarAvatar').setAttribute('aria-label', i18n[lang].trocarAvatar);
  document.getElementById('btnVoltar').setAttribute('aria-label', i18n[lang].voltar);
}

function saveSetting(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function loadSetting(key, def) {
  const v = localStorage.getItem(key);
  return v !== null ? JSON.parse(v) : def;
}

// Avatar
const avatarAtual = document.getElementById('avatarAtual');
const avatarOptions = document.getElementById('avatarOptions');
const btnTrocarAvatar = document.getElementById('btnTrocarAvatar');
let avatarSelecionado = loadSetting('avatar', 'avatar1.png');
avatarAtual.src = 'assets/' + avatarSelecionado;

btnTrocarAvatar.onclick = () => {
  avatarOptions.style.display = avatarOptions.style.display === 'flex' ? 'none' : 'flex';
  // Seleciona visualmente o avatar atual
  document.querySelectorAll('.avatar-option').forEach(opt => {
    opt.classList.toggle('selected', opt.dataset.avatar === avatarSelecionado);
  });
};
document.querySelectorAll('.avatar-option').forEach(opt => {
  opt.onclick = () => {
    avatarSelecionado = opt.dataset.avatar;
    avatarAtual.src = 'assets/' + avatarSelecionado;
    saveSetting('avatar', avatarSelecionado);
    avatarOptions.style.display = 'none';
  };
  opt.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') {
      opt.click();
    }
  };
});

// Switches
['modoCalmo', 'coresVibrantes', 'som'].forEach(id => {
  const el = document.getElementById(id);
  el.checked = loadSetting(id, false);
  el.addEventListener('change', (e) => {
    saveSetting(id, el.checked);
    document.body.classList.toggle(id, el.checked);
    // Exemplo: aplicar efeito visual
    if (id === 'modoCalmo') document.body.style.filter = el.checked ? 'saturate(0.7) brightness(1.1)' : '';
    if (id === 'coresVibrantes') document.body.style.filter = el.checked ? 'saturate(1.5) brightness(1.1)' : '';
    if (id === 'som') {
      // Aqui você pode ativar/desativar sons do app
    }
  });
  // Aplica classe no body ao carregar
  if (el.checked) document.body.classList.add(id);
});

// Idioma
const idiomaSel = document.getElementById('idioma');
const lang = loadSetting('idioma', 'pt-br');
idiomaSel.value = lang;
setLang(lang);
idiomaSel.addEventListener('change', e => {
  saveSetting('idioma', idiomaSel.value);
  setLang(idiomaSel.value);
  // Atualize também o dashboard, se desejar
});

// Animação de entrada cartoon
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.switch').forEach((el, i) => {
    el.style.opacity = 0;
    setTimeout(() => {
      el.style.transition = 'opacity 0.6s cubic-bezier(.68,-0.55,.27,1.55)';
      el.style.opacity = 1;
    }, 200 + i * 200);
  });
});