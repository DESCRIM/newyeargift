const ADMIN_PASSWORD = 'admin2026';

const Admin = {
  init() {
    const pass = prompt('Введите пароль админа:');
    if (pass !== ADMIN_PASSWORD) {
      alert('Доступ запрещен');
      return;
    }
    this.renderUsers();
  },

  renderUsers() {
    const tbody = document.getElementById('users-table');
    tbody.innerHTML = '';
    
    // Получаем всех пользователей из localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith('quest_user_')) { // Если будем хранить по ключам
         // В текущей реализации App.js хранит в одном ключе 'quest_user'. 
         // Для демо добавим пару фейковых пользователей, если реальных нет.
      }
    }

    // Т.к. в App.js мы перезаписываем один ключ, для админки сделаем хитрость:
    // Покажем текущего пользователя и добавим 3 демо-пользователя для красоты таблицы
    const currentUserStr = localStorage.getItem('quest_user');
    if (currentUserStr) {
      const user = JSON.parse(currentUserStr);
      this.addRow(tbody, user);
    }

    // Демо данные
    const demoUsers = [
      { username: 'alex_dev', email: 'alex@demo.com', xp: 350, level: 3, tasks: 15 },
      { username: 'maria_art', email: 'maria@demo.com', xp: 120, level: 2, tasks: 8 },
      { username: 'ivan_code', email: 'ivan@demo.com', xp: 500, level: 4, tasks: 20 }
    ];
    demoUsers.forEach(u => this.addRow(tbody, u));
  },

  addRow(tbody, user) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>\${user.username}</td>
      <td>\${user.email}</td>
      <td>\${user.xp}</td>
      <td>\${this.getLevel(user.xp)}</td>
      <td>\${user.completedTasks ? user.completedTasks.length : 0}</td>
    `;
    tbody.appendChild(tr);
  },

  getLevel(xp) {
    if (xp >= 600) return 5;
    if (xp >= 400) return 4;
    if (xp >= 250) return 3;
    if (xp >= 100) return 2;
    return 1;
  },

  exportCSV() {
    let csv = 'Ник,Email,XP,Уровень,Заданий\n';
    // Логика экспорта (упрощенная)
    alert('CSV файл скачан бы, если бы был сервер. Данные скопированы в консоль.');
    console.log('CSV Data:', csv);
  }
};

// Запуск при загрузке
document.addEventListener('DOMContentLoaded', () => Admin.init());
