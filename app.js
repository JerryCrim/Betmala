/* ===========================
   BETMART - APP.JS
   Logique complète du site de paris sportifs
   =========================== */

// ========================
// COMPTE À REBOURS
// ========================
function startCountdown() {
  const targetDate = new Date();
  targetDate.setMinutes(targetDate.getMinutes() + 15);
  targetDate.setSeconds(targetDate.getSeconds() + 24);

  function updateTimer() {
    const now = new Date();
    const diff = targetDate - now;
    if (diff <= 0) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('mins').textContent = '00';
      document.getElementById('secs').textContent = '00';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('days').textContent  = String(d).padStart(2,'0');
    document.getElementById('hours').textContent = String(h).padStart(2,'0');
    document.getElementById('mins').textContent  = String(m).padStart(2,'0');
    document.getElementById('secs').textContent  = String(s).padStart(2,'0');
  }
  updateTimer();
  setInterval(updateTimer, 1000);
}

// ========================
// TABS ACTIFS
// ========================
function initTabs() {
  document.querySelectorAll('.sport-tabs').forEach(container => {
    container.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  // Betslip tabs
  document.querySelectorAll('.bs-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.bs-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('.bs-sub').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.bs-sub').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Outright tabs
  document.querySelectorAll('.out-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.out-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

// ========================
// COTES - SÉLECTION
// ========================
function initOddsSelection() {
  document.querySelectorAll('.odd-btn, .upcoming-odd, .bod-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      // Toggle selected state
      const parent = this.closest('.match-odds, .upcoming-odds, .bottom-odds-row');
      if (parent) {
        parent.querySelectorAll('button').forEach(b => b.classList.remove('selected', 'active'));
      }
      this.classList.toggle('selected');
      this.classList.toggle('active');

      // Animation flash
      this.style.transform = 'scale(1.05)';
      setTimeout(() => { this.style.transform = ''; }, 150);

      // Update betslip si sélectionné
      if (this.classList.contains('selected') || this.classList.contains('active')) {
        const oddVal = this.querySelector('.odd-val, span')?.textContent || '2.0';
        updateBetslip(oddVal);
      }
    });
  });
}

// ========================
// BETSLIP DYNAMIQUE
// ========================
function updateBetslip(odd) {
  const stake = parseFloat(document.querySelector('.bs-stake-input')?.value || 100);
  const potentialWin = (stake * parseFloat(odd)).toFixed(2);
  const potEl = document.querySelector('.bs-potential strong');
  if (potEl) {
    potEl.textContent = `€${potentialWin}`;
    potEl.style.color = '#22c55e';
    potEl.style.transition = 'color .3s';
    setTimeout(() => { potEl.style.color = ''; }, 500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const stakeInput = document.querySelector('.bs-stake-input');
  if (stakeInput) {
    stakeInput.addEventListener('input', function() {
      const val = parseFloat(this.value) || 0;
      const odd = 12.3;
      const win = (val * odd).toFixed(2);
      const potEl = document.querySelector('.bs-potential strong');
      if (potEl) potEl.textContent = `€${win}`;
    });
  }

  // Quick stakes
  document.querySelectorAll('.qs-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.qs-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const val = this.textContent.replace('€','');
      if (stakeInput) {
        stakeInput.value = val;
        stakeInput.dispatchEvent(new Event('input'));
      }
    });
  });
});

// ========================
// PLACE BET
// ========================
function placeBet() {
  showToast('✅ Pari placé avec succès!');
  // Reset betslip visual
  document.querySelectorAll('.odd-btn, .upcoming-odd, .bod-btn').forEach(b => {
    b.classList.remove('selected','active');
  });
}

function showToast(message) {
  let toast = document.querySelector('.bet-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'bet-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========================
// PLACE BET BUTTONS (tous)
// ========================
function initPlaceBetBtns() {
  document.querySelectorAll('.place-bet-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('✅ Pari placé avec succès!');
    });
  });
}

// ========================
// SPORT ICON BAR
// ========================
function initSportIcons() {
  document.querySelectorAll('.sport-icon-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.sport-icon-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

// ========================
// SIDEBAR SPORTS
// ========================
function initSidebarSports() {
  document.querySelectorAll('.sport-item').forEach(item => {
    item.addEventListener('click', function() {
      document.querySelectorAll('.sport-item').forEach(i => i.style.color = '');
      this.style.color = '#f5c518';
    });
  });
}

// ========================
// OUTRIGHT ITEMS
// ========================
function initOutrightItems() {
  document.querySelectorAll('.outright-item').forEach(item => {
    item.addEventListener('click', function() {
      this.style.borderColor = '#f5c518';
      this.style.background = 'rgba(245,197,24,.08)';
      const odd = this.querySelector('.out-odd')?.textContent;
      if (odd) updateBetslip(odd);
      setTimeout(() => {
        this.style.borderColor = '';
        this.style.background = '';
      }, 2000);
    });
  });
}

// ========================
// CHAT SIMULATION
// ========================
const chatMessages = [
  { user: 'Alex', color: 'accent-blue', msg: 'Qui va gagner ce soir? 🤔' },
  { user: 'Maria', color: 'green-user', msg: 'Chelsea sans hésiter! 💪' },
  { user: 'Sam', color: 'orange-user', msg: 'Je mise sur Sassuolo!' },
  { user: 'Pro99', color: 'purple-user', msg: 'Mes cotes favorites sur Betmart 🔥' },
  { user: 'Kevin', color: '', msg: 'Good luck everyone! 🍀' },
  { user: 'Luka', color: 'green-user', msg: 'J\'ai gagné 500€ hier 😁' },
  { user: 'Anna', color: 'orange-user', msg: 'Incroyable cette cote!' },
];

let chatIdx = 0;
function addChatMessage() {
  const chatEl = document.getElementById('chatMessages');
  if (!chatEl) return;
  const m = chatMessages[chatIdx % chatMessages.length];
  chatIdx++;
  const div = document.createElement('div');
  div.className = 'chat-msg';
  div.style.opacity = '0';
  div.style.transform = 'translateY(10px)';
  div.style.transition = 'all .3s';
  div.innerHTML = `
    <div class="chat-user ${m.color}">${m.user} <span class="chat-time">${new Date().toLocaleTimeString('fr',{hour:'2-digit',minute:'2-digit'})}</span></div>
    <div class="chat-bubble">${m.msg}</div>
  `;
  chatEl.appendChild(div);
  requestAnimationFrame(() => {
    div.style.opacity = '1';
    div.style.transform = 'translateY(0)';
  });
  chatEl.scrollTop = chatEl.scrollHeight;
  // Limit messages
  while (chatEl.children.length > 12) {
    chatEl.removeChild(chatEl.firstChild);
  }
}

// ========================
// LIVE ODDS UPDATE
// ========================
function updateLiveOdds() {
  document.querySelectorAll('.match-card.live .odd-val').forEach(el => {
    const current = parseFloat(el.textContent);
    if (isNaN(current)) return;
    const delta = (Math.random() - 0.5) * 0.1;
    const newVal = Math.max(1.01, current + delta).toFixed(2);
    const changed = parseFloat(newVal) !== current;
    if (changed) {
      el.textContent = newVal;
      el.style.color = parseFloat(newVal) > current ? '#22c55e' : '#ef4444';
      setTimeout(() => { el.style.color = ''; el.style.transition = 'color .5s'; }, 800);
    }
  });
}

// ========================
// HERO SLIDER
// ========================
function initHeroSlider() {
  const dots = document.querySelectorAll('.dot');
  let currentDot = 0;
  const colors = [
    'linear-gradient(135deg, #0d2340 0%, #0a3d62 40%, #1a1a2e 100%)',
    'linear-gradient(135deg, #1a1a0d 0%, #3d3a0a 40%, #1a1a2e 100%)',
    'linear-gradient(135deg, #0d1a1a 0%, #0a3d3d 40%, #1a2e1a 100%)',
  ];
  setInterval(() => {
    dots[currentDot].classList.remove('active');
    currentDot = (currentDot + 1) % dots.length;
    dots[currentDot].classList.add('active');
    const hero = document.querySelector('.hero-banner');
    if (hero) hero.style.background = colors[currentDot];
  }, 4000);

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      dots[currentDot].classList.remove('active');
      currentDot = i;
      dot.classList.add('active');
      const hero = document.querySelector('.hero-banner');
      if (hero) hero.style.background = colors[i];
    });
  });
}

// ========================
// REGISTRATION FORM
// ========================
function initRegistration() {
  const btn = document.querySelector('.btn-register');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const user = document.querySelector('.reg-input[type="text"]')?.value;
    const email = document.querySelector('.reg-input[type="email"]')?.value;
    const pass = document.querySelector('.reg-input[type="password"]')?.value;
    if (!user || !email || !pass) {
      showToast('⚠️ Veuillez remplir tous les champs');
      return;
    }
    if (!email.includes('@')) {
      showToast('⚠️ Email invalide');
      return;
    }
    if (pass.length < 6) {
      showToast('⚠️ Mot de passe trop court');
      return;
    }
    showToast(`🎉 Bienvenue, ${user}!`);
  });
}

// ========================
// ANIMATIONS ON LOAD
// ========================
function initAnimations() {
  // Fade in match cards
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.match-card, .bottom-card, .upcoming-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(15px)';
    el.style.transition = `opacity .4s ease ${i * 0.06}s, transform .4s ease ${i * 0.06}s`;
    observer.observe(el);
  });
}

// ========================
// STAKE BUTTONS
// ========================
function initStakeBtns() {
  document.querySelectorAll('.stake-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const val = this.textContent.replace('$','');
      const stakeInput = document.querySelector('.bs-stake-input');
      if (stakeInput && !isNaN(val)) {
        stakeInput.value = val;
        stakeInput.dispatchEvent(new Event('input'));
      }
      // Visual feedback
      this.style.background = 'rgba(34,197,94,.2)';
      this.style.borderColor = '#22c55e';
      setTimeout(() => {
        this.style.background = '';
        this.style.borderColor = '';
      }, 500);
    });
  });
}

// ========================
// SCROLL SPORT ICONS
// ========================
function initSportIconsScroll() {
  const bar = document.querySelector('.sport-icons-bar');
  if (!bar) return;
  bar.addEventListener('wheel', (e) => {
    e.preventDefault();
    bar.scrollLeft += e.deltaY;
  });
}

// ========================
// INIT ALL
// ========================
document.addEventListener('DOMContentLoaded', () => {
  startCountdown();
  initTabs();
  initOddsSelection();
  initPlaceBetBtns();
  initSportIcons();
  initSidebarSports();
  initOutrightItems();
  initHeroSlider();
  initRegistration();
  initStakeBtns();
  initSportIconsScroll();

  // Délai pour les animations
  setTimeout(initAnimations, 100);

  // Chat live simulation
  setTimeout(() => {
    setInterval(addChatMessage, 5000);
  }, 2000);

  // Live odds update
  setInterval(updateLiveOdds, 4000);

  console.log('✅ Betmart chargé avec succès!');
});
