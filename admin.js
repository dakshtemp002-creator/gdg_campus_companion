// admin.js

// Populate classroom dropdown
function populateClassroomSelect() {
  const select = document.getElementById("classroomSelect");
  select.innerHTML = "";

  classrooms.forEach(room => {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = `${room.roomNumber} (${room.building}, Floor ${room.floor})`;
    select.appendChild(option);
  });
}

// Render timetable in table
function renderTimetable() {
  const tbody = document.getElementById("timetableBody");
  tbody.innerHTML = "";

  if (!timetable.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.textContent = "No entries yet.";
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }

  timetable.forEach(entry => {
    const room = getClassroomById(entry.classroomId);

    const row = document.createElement("tr");

    const courseTd = document.createElement("td");
    courseTd.textContent = entry.course;

    const facultyTd = document.createElement("td");
    facultyTd.textContent = entry.faculty;

    const dayTd = document.createElement("td");
    dayTd.textContent = entry.day;

    const timeTd = document.createElement("td");
    timeTd.textContent = `${entry.startTime} - ${entry.endTime}`;

    const roomTd = document.createElement("td");
    roomTd.textContent = room
      ? `${room.roomNumber} (${room.building})`
      : "Unknown";

    const actionTd = document.createElement("td");
    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => deleteEntry(entry.id));
    actionTd.appendChild(delBtn);

    row.appendChild(courseTd);
    row.appendChild(facultyTd);
    row.appendChild(dayTd);
    row.appendChild(timeTd);
    row.appendChild(roomTd);
    row.appendChild(actionTd);

    tbody.appendChild(row);
  });
}

function deleteEntry(id) {
  timetable = timetable.filter(e => e.id !== id);
  saveTimetable();
  renderTimetable();
}

document.addEventListener("DOMContentLoaded", () => {
  populateClassroomSelect();
  renderTimetable();

  const form = document.getElementById("addForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const course = document.getElementById("course").value.trim();
    const faculty = document.getElementById("faculty").value.trim();
    const day = document.getElementById("adminDay").value;
    const startTime = document.getElementById("adminStartTime").value;
    const endTime = document.getElementById("adminEndTime").value;
    const classroomId = parseInt(
      document.getElementById("classroomSelect").value,
      10
    );

    if (!course || !faculty || !day || !startTime || !endTime || !classroomId) {
      alert("Please fill all fields.");
      return;
    }

    if (timeToMinutes(startTime) >= timeToMinutes(endTime)) {
      alert("End time must be greater than start time.");
      return;
    }

    const newEntry = {
      id: Date.now(),
      classroomId,
      day,
      startTime,
      endTime,
      course,
      faculty
    };

    timetable.push(newEntry);
    saveTimetable();
    form.reset();
    renderTimetable();
  });
});

// Reuse from app.js (or redefine if needed)
function timeToMinutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
