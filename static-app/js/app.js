function validateLogin(login, password) {
    if (login === "" || password === "") return "Заполните оба поля";

    if (login === "ivanov" && password === "student123") return "Добро пожаловать!";

    return "Неверный логин или пароль";
}

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");


const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#pwd");

loginInput.addEventListener("input", () => {
    if (loginInput.value.trim() !== "") {
        loginInput.classList.remove("input--error");
    } else {
        loginInput.classList.add("input--error");
    }
});

passwordInput.addEventListener("input", () => {
    if (passwordInput.value.trim() !== "") {
        passwordInput.classList.remove("input--error");
    } else {
        passwordInput.classList.add("input--error");
    }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const login = loginInput.value.trim();
  const password = passwordInput.value.trim();

  const loginEmpty = login === "";
  loginInput.classList.toggle("input--error", loginEmpty);

  const passwordEmpty = password === "";
  passwordInput.classList.toggle("input--error", passwordEmpty);

  if (loginEmpty || passwordEmpty) {
    message.textContent = "Заполните оба поля";
    message.classList.add("message--error");
    message.classList.remove("message--success");
    return;
  }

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

function getAverageGradeBySemester(grades, semester) {
    const semesterGrades = getGradesBySemester(grades, semester);

    return getAverageGrade(semesterGrades);
}

function getAverageGradeByYear(grades, fisrtSemester, secondSemester) {
    const yearGrades = grades.filter(
        record => record.semester === fisrtSemester || record.semester === secondSemester
    );
    return getAverageGrade(yearGrades);
}