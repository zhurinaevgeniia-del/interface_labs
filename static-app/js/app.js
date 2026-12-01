function validateLogin(login, password) {
    if (login === "" || password === "") return "Заполните оба поля";

    if (login === "ivanov" && password === "student123") return "Добро пожаловать!";

    return "Неверный логин или пароль";
}

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");

if (form && message) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const login = document.querySelector("#login").value;
        const password = document.querySelector("#pwd").value;

        message.textContent = validateLogin(login, password);

        const isSuccess = login === "ivanov" && password === "student123";
        message.classList.toggle("message--success", isSuccess);
        message.classList.toggle("message--error", !isSuccess);
    });
}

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

function getGradesBySemester(grades, semester) {
    return grades.filter( record => record.semester === semester);
}

function getAverageGrade(grades) {
    if (grades.length === 0) return null;

    const sum = grades.reduce((total, record) => total + record.grade, 0);

    return sum/grades.length;
}

//сделать среднюю годовую оценку

function getAverageGradeBySubject(grades, subject) {
    const subjectGrade = grades.filter( record => record.subject === subject );

    return getAverageGrade(subjectGrade);
}

function getBestSubject(grades) {
    if (grades.length === 0) return null;

    return grades.reduce((bestSubject,currentSubject) => { 
        if (currentSubject.grade > bestSubject.grade) return currentSubject;
        return bestSubject;
    });
}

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

if (list) {
    grades.forEach((g) => {
        const item = document.createElement("li");
        item.textContent = `${g.subject} — ${g.grade}`;
        list.appendChild(item);
    });
}