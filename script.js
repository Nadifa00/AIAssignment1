// Sample course data
const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn the structure of web pages using HTML.",
    lessons: ["Introduction", "Tags & Elements", "Forms & Inputs"],
    completed: false
  },
  {
    id: 2,
    title: "CSS Styling",
    description: "Make your websites beautiful with CSS.",
    lessons: ["Selectors", "Box Model", "Flexbox & Grid"],
    completed: false
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    description: "Add interactivity with JavaScript.",
    lessons: ["Variables", "Functions", "DOM Manipulation"],
    completed: false
  }
];

const courseListEl = document.getElementById("courseList");
const courseDetailsEl = document.getElementById("courseDetails");

// Render list of courses
function renderCourseList() {
  courseListEl.style.display = "block";
  courseDetailsEl.style.display = "none";
  courseListEl.innerHTML = "<h2>Available Courses</h2>";

  courses.forEach(course => {
    const courseEl = document.createElement("div");
    courseEl.classList.add("course");
    courseEl.innerHTML = `
      <h3>${course.title} ${course.completed ? "✅" : ""}</h3>
      <p>${course.description}</p>
      <p class="${course.completed ? "completed" : ""}">
        ${course.completed ? "Completed" : "In Progress"}
      </p>
    `;
    courseEl.addEventListener("click", () => showCourseDetails(course.id));
    courseListEl.appendChild(courseEl);
  });
}

// Show course details
function showCourseDetails(id) {
  const course = courses.find(c => c.id === id);
  courseListEl.style.display = "none";
  courseDetailsEl.style.display = "block";

  courseDetailsEl.innerHTML = `
    <h2>${course.title}</h2>
    <p>${course.description}</p>
    <h3>Lessons</h3>
    <ul>${course.lessons.map(lesson => `<li>${lesson}</li>`).join("")}</ul>
    <p>Status: <span class="${course.completed ? "completed" : ""}">
      ${course.completed ? "Completed ✅" : "In Progress"}
    </span></p>
    <button onclick="markCompleted(${course.id})">Mark as Completed</button>
    <button class="back-btn" onclick="renderCourseList()">Back to Courses</button>
  `;
}

// Mark a course as completed
function markCompleted(id) {
  const course = courses.find(c => c.id === id);
  course.completed = true;
  showCourseDetails(id);
}

// Initial render
renderCourseList();
