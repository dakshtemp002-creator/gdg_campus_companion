# Campus Companion – Smart Classroom Finder

> A simple web app to help students and faculty quickly find **vacant classrooms** on campus using the existing timetable.

- **Project Name:** campus_companion  
- **Developer / Team:** Task1_GDG  
- **Type:** Web Application (Responsive – works on mobile & desktop)

---

## 📌 1. Overview

In universities, students and faculty often need **empty classrooms** for:

- Self-study during free periods  
- Group discussions and project work  
- Club/committee meetings and rehearsals  
- Extra/remedial classes by faculty  

Currently, the process is manual: roaming corridors, asking peons or office staff, or messaging friends/seniors. This wastes time and leads to poor use of available classrooms.

**Campus Companion – Smart Classroom Finder** is a small web app that solves this problem by showing **which rooms are free** at a selected day and time based on the timetable.

---

## 🎯 2. Objectives

- Provide a quick way to find **vacant classrooms**.
- Allow **filters** like building, floor and capacity.
- Use **simple, rule-based logic** (no AI) for deciding room availability.
- Keep implementation **beginner-friendly** using HTML, CSS and JavaScript only.
---

## 👥 3. Target Users

- **Students** – for self-study, group work, club practice.  
- **Faculty** – for extra/remedial/doubt classes.  
- **Club & Event Coordinators** – to quickly find suitable rooms.  

---

## 🧩 4. Features

### 4.1 Find Vacant Classrooms

- Select **Day of the week**.
- Select **Start Time** and **End Time** (or auto-fill using “Use Current Time” button).
- Click **Search Vacant Rooms** to view available classrooms.

### 4.2 Filters

Optional filters to refine search:

- **Building** – e.g., Block A, Block B, Block C  
- **Floor** – Ground, 1st, 2nd, 3rd  
- **Capacity Range** – Minimum and maximum number of students  

### 4.3 Classroom Info

Each search result shows:

- Room number  
- Building and floor  
- Capacity  
- Room type (Lecture / Lab)

### 4.4 Admin Timetable Management (Prototype)

A basic admin page (`admin.html`) to manage timetable:

- Add timetable entries with:
  - Course name  
  - Faculty name  
  - Day  
  - Start time & end time  
  - Classroom (selected from list)  
- List all entries in a table.  
- Delete any entry using a **Delete** button.  

> Note: In this prototype, data is stored in the browser’s **localStorage**, not in a real database.

---

## 🧠 5. System Design & Logic

### 5.1 Data Structures

Classrooms are stored in a static JavaScript array (`classrooms`):

```js
const classrooms = [
  {
    id: 1,
    building: "Block A",
    floor: 0,
    roomNumber: "A-101",
    capacity: 40,
    type: "Lecture"
  },
  // ...
];
