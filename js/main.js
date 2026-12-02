class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  #validateScore(value, fieldLabel) {
    if (value === "" || value === null || value === undefined) {
      throw new Error(`يرجى إدخال ${fieldLabel} وعدم ترك الحقل فارغاً.`);
    }

    const numericValue = Number(value);
    if (Number.isNaN(numericValue)) {
      throw new Error(`قيمة ${fieldLabel} يجب أن تكون رقماً صحيحاً.`);
    }

    if (numericValue < 0 || numericValue > 100) {
      throw new Error(`قيمة ${fieldLabel} يجب أن تكون بين 0 و 100.`);
    }

    return numericValue;
  }

  set name(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("يرجى إدخال اسم الطالب وعدم ترك الحقل فارغاً.");
    }
    this.#name = value.trim();
  }

  set grade1(value) {
    this.#grade1 = this.#validateScore(value, "درجة المادة الأولى");
  }

  set grade2(value) {
    this.#grade2 = this.#validateScore(value, "درجة المادة الثانية");
  }

  set grade3(value) {
    this.#grade3 = this.#validateScore(value, "درجة المادة الثالثة");
  }

  set attendance(value) {
    this.#attendance = this.#validateScore(value, "نسبة الحضور");
  }

  get name() {
    return this.#name;
  }

  get grade1() {
    return this.#grade1;
  }

  get grade2() {
    return this.#grade2;
  }

  get grade3() {
    return this.#grade3;
  }

  get attendance() {
    return this.#attendance;
  }

  get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

const studentsList = [];

const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");

function renderStudentsList() {
  if (studentsList.length === 0) {
    studentsListBox.innerHTML = `<p class="text-muted mb-0 text-center">لم يتم إضافة أي طلاب بعد.</p>`;
    return;
  }

  studentsListBox.innerHTML = studentsList
    .map(
      (student, index) => `
      <div class="student-item d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <span class="fw-bold text-dark">${index + 1}. ${student.name}</span>
          <div class="text-muted small mt-1">
            الدرجات: ${student.grade1} | ${student.grade2} | ${student.grade3} —
            الحضور: ${student.attendance}%
          </div>
        </div>
        <span class="badge bg-primary-subtle text-primary-emphasis fs-6">
          المتوسط: ${student.average.toFixed(2)}
        </span>
      </div>
    `
    )
    .join("");
}

function clearInputs() {
  studentNameInput.value = "";
  grade1Input.value = "";
  grade2Input.value = "";
  grade3Input.value = "";
  attendanceInput.value = "";
  studentNameInput.focus();
}

addStudentBtn.onclick = function () {
  errorBox.textContent = "";

  try {
    const newStudent = new Student(
      studentNameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(newStudent);
    renderStudentsList();
    clearInputs();
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

mercyBtn.onclick = function () {
  const strugglingStudents = studentsList.filter(
    (student) => student.average >= 40 && student.average <= 49
  );

  if (strugglingStudents.length === 0) {
    reportBox.innerHTML = `
      <div class="alert alert-info mb-0">
        لا يوجد طلاب متعثرون يقع متوسط درجاتهم بين 40 و 49 حالياً.
      </div>
    `;
    return;
  }

  const adjustedStudents = strugglingStudents.map((student) => ({
    name: student.name,
    newAverage: student.average + 5,
  }));

  const totalAdjusted = adjustedStudents.reduce(
    (sum, item) => sum + item.newAverage,
    0
  );

  const overallAverageAfterMercy =
    adjustedStudents.length > 0 ? totalAdjusted / adjustedStudents.length : 0;

  const namesListHtml = adjustedStudents
    .map(
      (item) =>
        `<li class="list-group-item d-flex justify-content-between align-items-center">
          <span>${item.name}</span>
          <span class="badge bg-success-subtle text-success-emphasis">بعد الرأفة: ${item.newAverage.toFixed(2)}</span>
        </li>`
    )
    .join("");

  reportBox.innerHTML = `
    <div class="report-summary">
      <p class="mb-2"><strong>عدد الطلاب المتعثرين:</strong> ${adjustedStudents.length}</p>
      <p class="mb-2"><strong>أسماء الطلاب المستحقين للرأفة:</strong></p>
      <ul class="list-group mb-3">
        ${namesListHtml}
      </ul>
      <p class="mb-0 fs-5 text-success fw-bold">
        المتوسط العام لدرجاتهم بعد التعديل: ${overallAverageAfterMercy.toFixed(2)}
      </p>
    </div>
  `;
};
