function validateLogin(login, password) {
    if (login === "" || password === "") return "Заполните оба поля";

    if (login === "ivanov" && password === "student123") return "Добро пожаловать!";

    return "Неверный логин или пароль";
}

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const login = document.querySelector("#login").value;
  const password = document.querySelector("#pwd").value;
  message.textContent = validateLogin(login, password);

  const isSuccess = login === "ivanov" && password === "student123";
  message.classList.toggle("message--success", isSuccess);
  message.classList.toggle("message--error", !isSuccess);
});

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