const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
  { subject: "Математика", semester: 1, grade: 5 },
  { subject: "Математика", semester: 2, grade: 3 },
  { subject: "Объектно-ориентированное программирование", semester: 2, grade: 4 },
  { subject: "Базовые основы высокоуровневых языков программирование", semester: 1, grade: 4 },
  { subject: "Алгоритмы и структуры данных", semester: 1, grade: 5 },
];

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("is-active"));
    tabPanels.forEach((p) => p.classList.add("is-hidden"));
    btn.classList.add("is-active");
    document.querySelector(btn.dataset.target).classList.remove("is-hidden");
  });
});

const list = document.querySelector("#grades-list");

grades.forEach((g) => {
  const item = document.createElement("li");
  item.textContent = `${g.subject} — ${g.grade}`;
  list.appendChild(item);
});