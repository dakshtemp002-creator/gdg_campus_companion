// app.js

// Convert "HH:MM" to minutes from midnight
function timeToMinutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

// Check if two time intervals overlap
function isOverlapping(start1, end1, start2, end2) {
  return start1 < end2 && start2 < end1;
}

// Find vacant classrooms based on filters
function findVacantRooms(day, startTime, endTime, filters) {
  const userStart = timeToMinutes(startTime);
  const userEnd = timeToMinutes(endTime);
  const vacantRooms = [];

  classrooms.forEach(room => {
    // Filter by building
    if (filters.building && room.building !== filters.building) return;

    // Filter by floor
    if (filters.floor !== "" && filters.floor !== null) {
      const floorNum = parseInt(filters.floor, 10);
      if (!isNaN(floorNum) && room.floor !== floorNum) return;
    }

    // Filter by capacity
    if (filters.minCapacity && room.capacity < filters.minCapacity) return;
    if (filters.maxCapacity && room.capacity > filters.maxCapacity) return;

    // Entries for this room on selected day
    const classesToday = timetable.filter(
      c => c.classroomId === room.id && c.day === day
    );

    let isFree = true;

    for (const cls of classesToday) {
      const clsStart = timeToMinutes(cls.startTime);
      const clsEnd = timeToMinutes(cls.endTime);

      if (isOverlapping(userStart, userEnd, clsStart, clsEnd)) {
        isFree = false;
        break;
      }
    }

    if (isFree) {
      vacantRooms.push(room);
    }
  });

  return vacantRooms;
}

// Render results in DOM
function renderResults(rooms) {
  const resultsDiv = document.getElementById("results");
  const noResultsP = document.getElementById("noResults");
  resultsDiv.innerHTML = "";

  if (!rooms.length) {
    noResultsP.style.display = "block";
    return;
  }

  noResultsP.style.display = "none";

  rooms.forEach(room => {
    const div = document.createElement("div");
    div.className = "room-card";

    const title = document.createElement("div");
    title.className = "room-title";
    title.textContent = `${room.roomNumber} – ${room.building}`;

    const meta = document.createElement("div");
    meta.className = "room-meta";
    meta.innerHTML =
      `Floor: ${room.floor} | Capacity: ${room.capacity} | Type: ${room.type}`;

    div.appendChild(title);
    div.appendChild(meta);
    resultsDiv.appendChild(div);
  });
}

// Handle form submit
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("searchForm");
  const useNowBtn = document.getElementById("useNowBtn");

  useNowBtn.addEventListener("click", () => {
    const now = new Date();
    const start = now.toTimeString().slice(0, 5); // "HH:MM"
    const endDate = new Date(now.getTime() + 60 * 60 * 1000); // +1 hour
    const end = endDate.toTimeString().slice(0, 5);

    document.getElementById("startTime").value = start;
    document.getElementById("endTime").value = end;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const day = document.getElementById("day").value;
    const startTime = document.getElementById("startTime").value;
    const endTime = document.getElementById("endTime").value;
    const building = document.getElementById("building").value;
    const floor = document.getElementById("floor").value;
    const minCapStr = document.getElementById("minCapacity").value;
    const maxCapStr = document.getElementById("maxCapacity").value;

    if (!day || !startTime || !endTime) {
      alert("Please fill day and time.");
      return;
    }

    if (timeToMinutes(startTime) >= timeToMinutes(endTime)) {
      alert("End time must be greater than start time.");
      return;
    }

    const filters = {
      building: building || null,
      floor: floor || "",
      minCapacity: minCapStr ? parseInt(minCapStr, 10) : null,
      maxCapacity: maxCapStr ? parseInt(maxCapStr, 10) : null
    };

    const vacant = findVacantRooms(day, startTime, endTime, filters);
    renderResults(vacant);
  });
});
