const App = {
  user: null,
  tasks: ,
  awards: ,

  init() {
    this.checkAuth();
    this.renderTasks();
    this.startDailyTimer();
  },

  checkAuth() {
    const saved = localStorage.getItem('quest_user');
    if (saved) {
      this.user = JSON.parse(saved);
      this.showScreen('screen-dashboard');
    } else {
      this.showScreen('screen-register');
    }
  },

  register(username, email) {
    this.user = { username, email, xp: 0, level: 1, completedTasks: , awards:  };
    localStorage.setItem('quest_user', JSON.stringify(this.user));
    this.showScreen('screen-dashboard');
  },

  login(username) {
    const saved = localStorage.getItem('quest_user');
    if (saved) {
      const user = JSON.parse(saved);
      if (user.username === username) {
        this.user = user;
        this.showScreen('screen-dashboard');
      } else {
        alert('Неверный никнейм');
      }
    } else {
      alert('Пользователь не найден');
    }
  },

  showScreen(id, data = null) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    if (id === 'screen-task-detail' && data) {
      this.renderTaskDetail(data.id);
    }
    if (id === 'screen-profile') this.renderProfile();
    if (id === 'screen-pass') this.renderPass();
  },

  renderTasks() {
    const container = document.getElementById('tasks-list');
    container.innerHTML = '';
    
    // Группировка по типам (как на фото)
    const groups = {
      'start': , 'activity': , 'friends': , 'projects': , 'series': 
    };

    TASKS.forEach(task => {
      const userTask = this.user.completedTasks.find(t => t.id === task.id);
      const status = userTask ? 'completed' : 'not-started';
      
      const card = document.createElement('div');
      card.className = 'task-card';
      card.innerHTML = `
        <div class="task-header">
          <div class="task-icon-wrapper">\${this.getIcon(task.type)}</div>
          <div class="task-info">
            <span class="task-category">\${this.getTypeLabel(task.type)}</span>
            <h3>\${task.title}</h3>
          </div>
        </div>
        <div class="task-body">
          <div class="status-badge status-${status}">${status === 'completed' ? 'Выполнено' : 'Не начато'}</div>
          <div class="task-reward">+\${task.xp} XP</div>
        </div>
        <button class="btn-primary" onclick="App.completeTask('${task.id}', ${task.xp})">\${status === 'completed' ? 'Награда получена' : 'Выполнить'}</button>
      `;
      groups[task.type].push(card);
    });

    // Рендер групп
    const sections = [
      { key: 'start', title: 'Старт' },
      { key: 'activity', title: 'Активность' },
      { key: 'friends', title: 'Друзья' },
      { key: 'projects', title: 'Проекты' },
      { key: 'series', title: 'Серии' }
    ];

    sections.forEach(sec => {
      if (groups[sec.key].length > 0) {
        const h = document.createElement('h3');
        h.textContent = sec.title;
        container.appendChild(h);
        groups[sec.key].forEach(c => container.appendChild(c));
      }
    });
  },

  getIcon(type) {
    const icons = {
      'start': '🚀', 'activity': '🔥', 'friends': '👥', 'projects': '🛠️', 'series': '📅'
    };
    return icons[type] || '✨';
  },

  getTypeLabel(type) {
    const labels = {
      'start': 'Старт', 'activity': 'Активность', 'friends': 'Друзья', 'projects': 'Проекты', 'series': 'Серии'
    };
    return labels[type] || 'Другое';
  },

  completeTask(id, xp) {
    const task = TASKS.find(t => t.id === id);
    if (!task) return;

    // Проверка на дубликат
    if (this.user.completedTasks.find(t => t.id === id)) {
      alert('Задание уже выполнено!');
      return;
    }

    this.user.completedTasks.push({ id, completedAt: new Date() });
    this.user.xp += xp;
    this.saveUser();
    
    this.showToast(`+\${xp} XP ✨`);
    this.renderTasks();
    this.renderProfile();
    this.renderPass();
    
    // Если это экран детали - закрыть его
    if (document.getElementById('screen-task-detail').classList.contains('active')) {
      this.showScreen('screen-dashboard');
    }
  },

  claimBonusXP() {
    if (this.user.xp >= 100) {
      alert('Бонус уже получен!');
      return;
    }
    this.user.xp += 100;
    this.saveUser();
    this.showToast('+100 XP ✨');
    this.renderProfile();
    this.renderPass();
  },

  renderTaskDetail(id) {
    const task = id === 'daily' ? { title: 'Новогоднее пожелание', desc: 'Напиши пожелание себе на год', xp: 50, type: 'activity' } : TASKS.find(t => t.id === id);
    if (!task) return;

    document.getElementById('task-title').textContent = task.title;
    document.getElementById('task-desc').textContent = task.desc;
    document.getElementById('task-xp').textContent = '+' + task.xp + ' XP';
    document.getElementById('task-type-badge').textContent = this.getTypeLabel(task.type);
    
    const stepsContainer = document.getElementById('task-steps');
    stepsContainer.innerHTML = '';
    if (task.steps) {
      task.steps.forEach(step => {
        const li = document.createElement('div');
        li.className = 'task-step';
        li.innerHTML = `• \${step}`;
        stepsContainer.appendChild(li);
      });
    }

    const btn = document.getElementById('task-action-btn');
    if (id === 'daily') {
      btn.onclick = () => { alert('Задание дня выполнено! +50 XP'); this.claimBonusXP(); this.showScreen('screen-dashboard'); };
    } else {
      btn.onclick = () => this.completeTask(task.id, task.xp);
    }
  },

  renderProfile() {
    if (!this.user) return;
    document.getElementById('profile-name').textContent = this.user.username;
    document.getElementById('stat-tasks').textContent = this.user.completedTasks.length;
    document.getElementById('stat-xp').textContent = this.user.xp;
    
    const level = this.getCurrentLevel();
    document.getElementById('stat-awards').textContent = this.user.awards.length;
    document.getElementById('xp-current').textContent = this.user.xp;
    document.getElementById('xp-next').textContent = level.nextXp || 0;
    document.getElementById('next-level').textContent = level.level + 1;
    
    const progress = ((this.user.xp - level.xp) / (level.nextXp - level.xp)) * 100;
    document.getElementById('xp-bar').style.width = Math.min(progress, 100) + '%';

    // Награды
    const list = document.getElementById('awards-list');
    list.innerHTML = '';
    AWARDS.forEach(a => {
      const claimed = this.user.awards.includes(a.id);
      const li = document.createElement('div');
      li.className = 'award-item';
      li.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          <div class="award-icon">\${claimed ? '✅' : '📦'}</div>
          <div>
            <div style="font-weight:bold;">\${a.name}</div>
            <div style="font-size:12px; color:#aaa;">\${a.desc}</div>
          </div>
        </div>
        \${claimed ? '<span class="award-status">Получено</span>' : ''}
      `;
      list.appendChild(li);
    });
  },

  renderPass() {
    if (!this.user) return;
    const level = this.getCurrentLevel();
    document.getElementById('pass-name').textContent = this.user.username;
    document.getElementById('pass-level').textContent = level.level;
    document.getElementById('pass-xp-current').textContent = this.user.xp;
    document.getElementById('pass-xp-next').textContent = level.nextXp || 0;
    document.getElementById('pass-next-level').textContent = level.level + 1;
    
    const progress = ((this.user.xp - level.xp) / (level.nextXp - level.xp)) * 100;
    document.getElementById('pass-xp-bar').style.width = Math.min(progress, 100) + '%';

    const list = document.getElementById('pass-awards-list');
    list.innerHTML = '';
    AWARDS.forEach((a, index) => {
      const claimed = this.user.awards.includes(a.id);
      const unlocked = this.user.xp >= a.xp;
      
      const li = document.createElement('div');
      li.className = 'award-item';
      
      // Чекбокс слева
      const check = claimed ? '<span style="color:#4caf50; font-size:20px;">✓</span>' : (unlocked ? '<span style="color:#ff9800; font-size:20px;">⚠</span>' : '<span style="color:#888; font-size:20px;">○</span>');
      
      li.innerHTML = `
        <div style="display:flex; align-items:center; gap:15px; width:100%;">
          <div>\${check}</div>
          <div style="flex:1;">
            <div style="font-weight:bold;">\${a.name}</div>
            <div style="font-size:12px; color:#aaa;">\${a.desc}</div>
          </div>
          <button class="btn-primary" style="padding:4px 12px; font-size:12px;" ${claimed || !unlocked ? 'disabled' : ''} onclick="App.claimAward('${a.id}')">\${claimed ? 'Забрано' : 'Забрать'}</button>
        </div>
      `;
      list.appendChild(li);
    });
  },

  getCurrentLevel() {
    let lvl = LEVELS;
    for (let i = 0; i < LEVELS.length - 1; i++) {
      if (this.user.xp >= LEVELS[i].xp && this.user.xp < LEVELS[i+1].xp) {
        return { level: LEVELS[i].level, xp: LEVELS[i].xp, nextXp: LEVELS[i+1].xp };
      }
    }
    return { level: LEVELS[LEVELS.length-1].level, xp: LEVELS[LEVELS.length-1].xp, nextXp: 99999 };
  },

  claimAward(id) {
    if (!this.user.awards.includes(id)) {
      this.user.awards.push(id);
      this.saveUser();
      this.renderProfile();
      this.renderPass();
      this.showToast('Награда получена! 🎉');
    }
  },

  saveUser() {
    localStorage.setItem('quest_user', JSON.stringify(this.user));
  },

  startDailyTimer() {
    const timerEl = document.getElementById('daily-timer');
    const now = new Date();
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const distance = endOfDay - now;

    const x = setInterval(function() {
      const now = new Date().getTime();
      const distance = endOfDay - now;
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      timerEl.innerHTML = `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:\${String(seconds).padStart(2,'0')}`;
      
      if (distance < 0) {
        clearInterval(x);
        timerEl.innerHTML = "00:00:00";
        timerEl.style.color = "var(--warning)";
      }
    }, 1000);
  },

  showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 3000);
  }
};

// Event Listeners
document.getElementById('reg-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  App.register(username, email);
});

document.getElementById('login-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('login-username').value;
  App.login(username);
});

// Init
document.addEventListener('DOMContentLoaded', () => App.init());
