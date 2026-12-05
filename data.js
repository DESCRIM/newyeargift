const TASKS = [
  { id: 't1', type: 'start', title: 'Подпишись на канал', desc: 'Будь в курсе всех новостей комьюнити', xp: 30, steps: ['Найди ссылку в закрепе', 'Подпишись'], status: 'not-started' },
  { id: 't2', type: 'start', title: 'Вступи в чат', desc: 'Присоединись к общему чату для общения', xp: 20, steps: ['Перейди по ссылке', 'Нажми "Вступить"'], status: 'not-started' },
  { id: 't3', type: 'start', title: 'Заполни профиль', desc: 'Укажи ник и аватар, чтобы тебя видели', xp: 20, steps: ['Открой настройки профиля', 'Заполни поля'], status: 'not-started' },
  { id: 't4', type: 'start', title: 'Подтверди почту', desc: 'Проверь почту и подтверди регистрацию', xp: 10, steps: ['Открой письмо', 'Нажми кнопку подтверждения'], status: 'not-started' },
  
  { id: 't5', type: 'activity', title: 'Напиши в чат', desc: 'Расскажи о своих планах на год', xp: 40, steps: ['Зайди в общий чат', 'Напиши пост'], status: 'not-started' },
  { id: 't6', type: 'activity', title: 'Помоги участнику', desc: 'Ответь на чей-то вопрос', xp: 50, steps: ['Найди вопрос в чате', 'Дай полезный ответ'], status: 'not-started' },
  { id: 't7', type: 'activity', title: 'Поставь 10 реакций', desc: 'Поддержи других участников реакциями', xp: 40, steps: ['Листай ленту', 'Ставь реакции'], status: 'not-started' },
  { id: 't8', type: 'activity', title: 'Обсуждение недели', desc: 'Выскажи мнение в теме недели', xp: 60, steps: ['Найди тему недели', 'Оставь комментарий'], status: 'not-started' },

  { id: 't9', type: 'friends', title: 'Пригласи друга', desc: 'Один друг по ссылке', xp: 50, steps: ['Скопируй свою ссылку', 'Отправь другу'], status: 'not-started' },
  { id: 't10', type: 'friends', title: 'Пригласи 3 друзей', desc: 'Собери небольшую компанию', xp: 80, steps: ['Скопируй ссылку', 'Отправь 3 людям'], status: 'not-started' },
  { id: 't11', type: 'friends', title: 'Пригласи 5 друзей', desc: 'Собери большую компанию', xp: 100, steps: ['Скопируй ссылку', 'Отправь 5 людям'], status: 'not-started' },
  { id: 't12', type: 'friends', title: 'Поделись квестом', desc: 'Сделай пост с отметкой проекта', xp: 40, steps: ['Создай пост', 'Добавь хэштег'], status: 'not-started' },

  { id: 't13', type: 'projects', title: 'Расскажи о проекте', desc: 'Короткий пост в чате о том, что делаешь', xp: 50, steps: ['Опиши идею', 'Добавь фото'], status: 'not-started' },
  { id: 't14', type: 'projects', title: 'Отправь на разбор', desc: 'Мини-ревью твоего проекта', xp: 70, steps: ['Подготовь скриншоты', 'Отправь в канал'], status: 'not-started' },
  { id: 't15', type: 'projects', title: 'Дай фидбек', desc: 'Оцени чужой проект', xp: 60, steps: ['Открой ветку проектов', 'Оставь комментарий'], status: 'not-started' },
  { id: 't16', type: 'projects', title: 'Покажи апдейт', desc: 'Выложи прогресс по проекту', xp: 80, steps: ['Сделай скриншот', 'Опубликуй'], status: 'not-started' },

  { id: 't17', type: 'series', title: 'Заходи 3 дня подряд', desc: 'Начало серии', xp: 50, steps: ['Заходи каждый день'], status: 'not-started' },
  { id: 't18', type: 'series', title: 'Заходи 5 дней подряд', desc: 'Золотая серия', xp: 100, steps: ['Не пропускай дни'], status: 'not-started' },
  { id: 't19', type: 'series', title: 'Заходи 7 дней подряд', desc: 'Недельная серия', xp: 150, steps: ['Будь активен всю неделю'], status: 'not-started' },
  { id: 't20', type: 'series', title: '5 заданий дня', desc: 'Выполни 5 ежедневных заданий', xp: 120, steps: ['Следи за таймером'], status: 'not-started' }
];

const AWARDS = [
  { id: 'a1', name: 'Префикс в чате', desc: 'Рядом с ником', xp: 100, claimed: false },
  { id: 'a2', name: 'Скидка 30% на комьюнити', desc: 'Для участников', xp: 200, claimed: false },
  { id: 'a3', name: 'Разбор проекта', desc: 'Мини-ревью', xp: 300, claimed: false },
  { id: 'a4', name: 'Завалено подарками (Ур. 4)', desc: 'Секретный набор', xp: 400, locked: true },
  { id: 'a5', name: 'Завалено подарками (Ур. 5)', desc: 'Элитный набор', xp: 500, locked: true }
];

const LEVELS = [
  { level: 1, xp: 0 },
  { level: 2, xp: 100 },
  { level: 3, xp: 250 },
  { level: 4, xp: 400 },
  { level: 5, xp: 600 }
];
