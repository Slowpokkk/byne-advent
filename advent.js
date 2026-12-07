'use strict';

const surprises = [
  ['Начало декабря', 'Начни этот адвент с чашки горячего шоколада и одного маленького желания на декабрь.'],
  ['Оттенок тёмной вишни', 'Добавь к привычному образу глубокий вишнёвый оттенок. Даже одной детали достаточно.'],
  ['Золотой штрих', 'Выбери одно украшение или аксессуар с тёплым металлическим блеском.'],
  ['Вечер для себя', 'Выключи уведомления, зажги свечу и включи фильм, который давно хотела пересмотреть.'],
  ['Подарок с подписью', 'Напиши пару строк от руки и спрячь записку под ленту на подарке.'],
  ['Мягкий свет', 'Пройдись вечером по знакомой улице и посмотри, как изменили её праздничные огни.'],
  ['Фактура декабря', 'Собери образ вокруг одной любимой фактуры. Пусть это будет шерсть, кожа или бархат.'],
  ['Сладкая пауза', 'Оставь несколько минут на любимый десерт и кофе. Сядь у окна и никуда не спеши.'],
  ['Маленькая традиция', 'Достань старую ёлочную игрушку и вспомни, откуда она у тебя появилась.'],
  ['Один акцент', 'Попробуй сочетание молочного и шоколадного и добавь одну деталь цвета золота.'],
  ['Декабрьский плейлист', 'Собери пять песен, которые хочется услышать в последний вечер года.'],
  ['Встреча без повода', 'Позови близкого человека на кофе или короткую прогулку среди огней.'],
  ['Подарочная лента', 'Оберни подарок однотонной бумагой и перевяжи его тонкой золотой лентой.'],
  ['Праздничный образ', 'Примерь наряд заранее и выбери деталь, которую особенно хочется надеть на праздник.'],
  ['До встречи, декабрь', 'Вспомни самый тёплый момент этого месяца и запиши его одной строкой.']
];

const firstDay = 9;
const lastDay = firstDay + surprises.length - 1;
const doors = new Map([
  [2, ['Тестовое окошко', 'Проверка открытия окошка на 2 декабря.']],
  [3, ['Тестовое окошко', 'Проверка открытия окошка на 3 декабря.']],
  [4, ['Тестовое окошко', 'Проверка открытия окошка на 4 декабря.']],
  ...surprises.map((surprise, index) => [firstDay + index, surprise])
]);
const isPreview = new URLSearchParams(location.search).get('preview') === '1';
const storageKey = isPreview ? 'byne-advent-2026-preview' : 'byne-advent-2026';
const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit'
});

const calendar = document.querySelector('#calendar');
const activeRelief = document.querySelector('#active-relief-path');
const testCalendar = document.querySelector('#test-calendar');
const testWindows = document.querySelector('#test-windows');
const dialog = document.querySelector('#day-dialog');
const dialogDate = document.querySelector('#dialog-date');
const dialogTitle = document.querySelector('#dialog-title');
const dialogCopy = document.querySelector('#dialog-copy');

document.querySelector('#preview').hidden = !isPreview;

function readOpenedDays() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return new Set(Array.isArray(saved)
      ? saved.filter(day => doors.has(day))
      : []);
  } catch {
    return new Set();
  }
}

let opened = readOpenedDays();
let openedEarly = false;

function localDate() {
  const parts = dateFormatter.formatToParts(new Date());
  return Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
}

function calendarDay({ year, month, day } = localDate()) {
  if (isPreview) return 14;
  if (year < 2026 || (year === 2026 && month < 12)) return 0;
  return year > 2026 ? lastDay + 1 : day;
}

// Allow the first door to be tested until the campaign starts in Moscow.
function campaignDay(today) {
  return today > 0 && today < firstDay ? firstDay : today;
}

const buttons = new Map([...doors.keys()].map(day => {
  const item = document.createElement('li');
  const button = document.createElement('button');
  button.className = 'piece';
  button.type = 'button';
  button.setAttribute('aria-haspopup', 'dialog');

  if (day < firstDay) {
    const number = document.createElement('span');
    number.className = 'number';
    number.textContent = day;
    const indicator = document.createElement('span');
    indicator.className = 'indicator';
    indicator.setAttribute('aria-hidden', 'true');
    button.append(number, indicator);
  }

  item.append(button);
  (day < firstDay ? testCalendar : calendar).append(item);
  button.addEventListener('click', () => showDay(day));
  return [day, button];
}));

function refresh() {
  const today = calendarDay();
  const activeDay = campaignDay(today);
  testWindows.hidden = !isPreview && today > 4;
  if (activeDay >= firstDay && activeDay <= lastDay) {
    activeRelief.setAttribute('href', '#relief-' + activeDay);
  } else {
    activeRelief.removeAttribute('href');
  }

  buttons.forEach((button, day) => {
    const availableDay = day < firstDay ? today : activeDay;
    const state = day < availableDay ? 'past' : day === availableDay ? 'today' : 'future';
    const alreadyOpened = day === firstDay && today < firstDay ? openedEarly : opened.has(day);
    const labels = {
      past: 'дата прошла',
      today: alreadyOpened ? 'открыто, посмотреть снова' : 'открыть окошко',
      future: 'пока закрыто'
    };
    button.dataset.state = state;
    button.setAttribute('aria-label', `${day} декабря, ${isPreview ? 'посмотреть в предпросмотре' : labels[state]}`);
  });
}

function showDay(day) {
  dialogDate.textContent = `${day} декабря`;
  const actualDay = calendarDay();
  const today = day < firstDay ? actualDay : campaignDay(actualDay);
  if (!isPreview && day > today) {
    dialogTitle.textContent = 'Ещё немного';
    dialogCopy.textContent = `Это окошко откроется ${day} декабря в полночь по московскому времени.`;
  } else if (!isPreview && day < today) {
    dialogTitle.textContent = 'Этот день уже прошёл';
    dialogCopy.textContent = doors.has(today)
      ? 'Сюрприз дня ждёт тебя в сегодняшнем окошке.'
      : 'Основной адвент проходит с 9 по 23 декабря.';
  } else {
    const [title, copy] = doors.get(day);
    dialogTitle.textContent = title;
    dialogCopy.textContent = copy;
    if (day === firstDay && actualDay < firstDay) {
      openedEarly = true;
    } else {
      opened.add(day);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...opened]));
      } catch {
        // The current tab keeps progress when browser storage is unavailable.
      }
    }
  }
  refresh();
  dialog.showModal();
}

dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    dialog.close();
  }
});
window.addEventListener('storage', event => {
  if (event.key === storageKey || event.key === null) {
    opened = readOpenedDays();
    refresh();
  }
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refresh();
});



document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href="#calendar-section"]')
    .forEach(link => {
      link.addEventListener('click', (e) => {
        const target = document.getElementById('calendar-section');
        if (!target) return;

        e.preventDefault();

        const start = window.scrollY;
        const end = target.getBoundingClientRect().top + start;
        const distance = end - start;
        const duration = 1600;
        const startTime = performance.now();

        function animate(currentTime) {
          const elapsed = currentTime - startTime;
          const t = Math.min(elapsed / duration, 1);

          const ease = t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;

          window.scrollTo({
            top: start + distance * ease,
            behavior: 'instant'
          });

          if (t < 1) {
            requestAnimationFrame(animate);
          }
        }

        requestAnimationFrame(animate);
      });
    });
});
