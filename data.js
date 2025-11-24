// data.js

// Predefined classrooms
const classrooms = [
  {
    id: 1,
    building: "Block A",
    floor: 0,
    roomNumber: "A-101",
    capacity: 40,
    type: "Lecture"
  },
  {
    id: 2,
    building: "Block A",
    floor: 1,
    roomNumber: "A-201",
    capacity: 60,
    type: "Lecture"
  },
  {
    id: 3,
    building: "Block B",
    floor: 2,
    roomNumber: "B-301",
    capacity: 50,
    type: "Lecture"
  },
  {
    id: 4,
    building: "Block B",
    floor: 1,
    roomNumber: "B-205",
    capacity: 35,
    type: "Lab"
  },
  {
    id: 5,
    building: "Block C",
    floor: 2,
    roomNumber: "C-302",
    capacity: 80,
    type: "Lecture"
  }
];

// Load timetable from localStorage or use default
let timetable = [];

function loadTimetable() {
  const saved = localStorage.getItem("timetable");
  if (saved) {
    try {
      timetable = JSON.parse(saved);
    } catch (e) {
      timetable = [];
    }
  } else {
    // Default sample data
    timetable = [
      {
        id: 1,
        classroomId: 1,
        day: "Monday",
        startTime: "09:00",
        endTime: "10:00",
        course: "Physics",
        faculty: "Dr. Verma"
      },
      {
        id: 2,
        classroomId: 2,
        day: "Monday",
        startTime: "10:00",
        endTime: "11:00",
        course: "DBMS",
        faculty: "Dr. Sharma"
      },
      {
        id: 3,
        classroomId: 3,
        day: "Tuesday",
        startTime: "11:00",
        endTime: "12:00",
        course: "Maths",
        faculty: "Prof. Rao"
      }
    ];
    saveTimetable();
  }
}

function saveTimetable() {
  localStorage.setItem("timetable", JSON.stringify(timetable));
}

// Utility to get classroom by id
function getClassroomById(id) {
  return classrooms.find(c => c.id === id);
}

// Make sure timetable is loaded once
loadTimetable();
