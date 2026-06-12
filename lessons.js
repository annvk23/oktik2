// ============================================================
//  ОБЩИЙ СПИСОК УРОКОВ И ФУНКЦИИ ДАТ
//  Этот файл подключают и schedule.html, и dashboard.html.
//  Меняешь урок здесь — меняется на обеих страницах.
// ============================================================

// day: 0=Пн, 1=Вт, 2=Ср, 3=Чт, 4=Пт, 5=Сб, 6=Вс
// start/end — час начала и конца урока
const LESSONS = [
  { day: 1, start: 9,  end: 10, subject: "Математика",  topic: "Производные сложных функций", teacher: "Иванова Марина Андреевна", short: "Иванова М.А." },
  { day: 1, start: 11, end: 12, subject: "Физика",       topic: "Производные сложных функций", teacher: "Козлов Дмитрий Иванович",  short: "Козлов Д.И." },
  { day: 2, start: 13, end: 14, subject: "Математика",  topic: "Производные сложных функций", teacher: "Иванова Марина Андреевна", short: "Иванова М.А." },
  { day: 2, start: 16, end: 17, subject: "Физика",       topic: "Производные сложных функций", teacher: "Козлов Дмитрий Иванович",  short: "Козлов Д.И." },
  { day: 3, start: 12, end: 13, subject: "Математика",  topic: "Производные сложных функций", teacher: "Иванова Марина Андреевна", short: "Иванова М.А." },
  { day: 4, start: 14, end: 15, subject: "Информатика", topic: "Основы алгоритмов",            teacher: "Козлов Дмитрий Иванович",  short: "Козлов Д.И." },
  { day: 5, start: 16, end: 17, subject: "Информатика", topic: "Основы алгоритмов",            teacher: "Козлов Дмитрий Иванович",  short: "Козлов Д.И." },
  { day: 6, start: 11, end: 12, subject: "Физика",       topic: "Производные сложных функций", teacher: "Козлов Дмитрий Иванович",  short: "Козлов Д.И." },
  { day: 0, start: 14, end: 15, subject: "Математика", topic: "Производные сложных функций", teacher: "Иванова Марина Андреевна", short: "Иванова М.А." },
];

// Цвета предметов
const COLORS = {
  "Математика":  { border: "border-blue-200",    hover: "hover:border-blue-300",    bg: "bg-blue-50",    text: "text-blue-700" },
  "Физика":      { border: "border-amber-200",   hover: "hover:border-amber-300",   bg: "bg-amber-50",   text: "text-amber-700" },
  "Информатика": { border: "border-emerald-200", hover: "hover:border-emerald-300", bg: "bg-emerald-50", text: "text-emerald-700" },
};

// Названия дней и месяцев
const WD_SHORT = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
const WD_FULL  = ["Понедельник","Вторник","Среда","Четверг","Пятница","Суббота","Воскресенье"];
const MONTHS_GEN = ["янв.","февр.","марта","апр.","мая","июня","июля","авг.","сент.","окт.","нояб.","дек."];

// ---- Вспомогательные функции дат ----

// Понедельник недели, в которую попадает дата d
function mondayOf(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const wd = (x.getDay() + 6) % 7; // 0=Пн ... 6=Вс
  x.setDate(x.getDate() - wd);
  return x;
}
function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
// Индекс сегодняшнего дня недели: 0=Пн ... 6=Вс
function todayIndex() {
  return (new Date().getDay() + 6) % 7;
}
// Правильное окончание слова "урок"
function lessonWord(n) {
  const n10 = n % 10, n100 = n % 100;
  if (n100 >= 11 && n100 <= 14) return "уроков";
  if (n10 === 1) return "урок";
  if (n10 >= 2 && n10 <= 4) return "урока";
  return "уроков";
}
function fmtTime(h) { return h + ":00"; }

// Уроки на конкретный день недели (0=Пн ... 6=Вс), отсортированные по времени
function lessonsForDay(dayIndex) {
  return LESSONS.filter(function (l) { return l.day === dayIndex; })
                .sort(function (a, b) { return a.start - b.start; });
}

// Поддержка запуска под Node (для тестов). В браузере это не мешает.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { LESSONS, COLORS, WD_SHORT, WD_FULL, MONTHS_GEN, mondayOf, addDays, sameDay, todayIndex, lessonWord, fmtTime, lessonsForDay };
}
