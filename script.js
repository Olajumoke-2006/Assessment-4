let students = JSON.parse(localStorage.getItem("students")) || [];
let studentId = students.length ? students[students.length - 1].id + 1 : 1;

const nameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("studentGrade");
const addBtn = document.getElementById("addStudentBtn");
const tableBody = document.getElementById("studentTableBody");
const averageGradeText = document.getElementById("averageGrade");
const searchInput = document.getElementById("searchInput");

addBtn.addEventListener("click", function () {
    let name = nameInput.value.trim();
    let grade = Number(gradeInput.value);

    if (name === "") {
        alert("Student name cannot be empty");
        return;
    }

    if (isNaN(grade) || grade < 0 || grade > 100) {
        alert("Grade must be between 0 and 100");
        return;
    }

    students.push({
        id: studentId++,
        name: name,
        grade: grade
    });

    saveData();
    displayStudents();
    updateAverage();

    nameInput.value = "";
    gradeInput.value = "";
});

function displayStudents(filteredStudents = students) {
    tableBody.innerHTML = "";
    let average = calculateAverage();

    filteredStudents.forEach(student => {
        let row = document.createElement("tr");

        if (student.grade >= 50) {
            row.classList.add("pass");
        } else {
            row.classList.add("fail");
        }

        if (student.grade > average) {
            row.classList.add("above-average");
        }

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td>
                <button class="delete-btn" onclick="removeStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function removeStudent(id) {
    students = students.filter(student => student.id !== id);
    saveData();
    displayStudents();
    updateAverage();
}

function calculateAverage() {
    if (students.length === 0) return 0;
    let total = 0;
    students.forEach(student => total += student.grade);
    return total / students.length;
}

function updateAverage() {
    averageGradeText.textContent =
        "Average Grade: " + calculateAverage().toFixed(2);
}

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

searchInput.addEventListener("input", function () {
    let text = searchInput.value.toLowerCase();
    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(text)
    );
    displayStudents(filtered);
});

displayStudents();
updateAverage();
