const initialStudents = [
  { name: "Olivia Rhye", email: "olivia.rhye@school.edu", id: "STU-1024", course: "Computer Science", enrolled: "Oct 12, 2024", status: "Active" },
  { name: "Phoenix Baker", email: "phoenix.baker@school.edu", id: "STU-1023", course: "Business Administration", enrolled: "Oct 11, 2024", status: "Active" },
  { name: "Lana Steiner", email: "lana.steiner@school.edu", id: "STU-1022", course: "Graphic Design", enrolled: "Oct 10, 2024", status: "Pending" },
  { name: "Demi Wilkinson", email: "demi.wilkinson@school.edu", id: "STU-1021", course: "Data Science", enrolled: "Oct 09, 2024", status: "Active" },
  { name: "Candice Wu", email: "candice.wu@school.edu", id: "STU-1020", course: "Psychology", enrolled: "Oct 08, 2024", status: "Active" }
];
const avatarColors = ["avatar-rose", "avatar-blue", "avatar-gold", "avatar-teal", "avatar-lilac", "avatar-sky"];
const storageKey = "studenthub-added-students";
const rows = document.querySelector("#student-rows");
const searchInputs = [document.querySelector("#student-search"), document.querySelector("#global-search")];
const statusFilter = document.querySelector("#status-filter");
const modal = document.querySelector("#student-modal");
const form = document.querySelector("#student-form");
const toast = document.querySelector("#toast");
let addedStudents = loadStudents();
let toastTimer;
let returnFocus;

function loadStudents() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(saved) ? saved.filter(isStudent) : [];
  } catch (error) {
    console.error("Could not read saved students from browser storage.", error);
    return [];
  }
}

function isStudent(student) {
  return student && ["name", "email", "id", "course", "enrolled", "status"].every((key) => typeof student[key] === "string");
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function createCell(className, text) {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  cell.textContent = text;
  return cell;
}

function renderStudents() {
  const term = searchInputs[0].value.trim().toLowerCase();
  const status = statusFilter.value;
  const matches = [...addedStudents, ...initialStudents].filter((student) => {
    const searchable = `${student.name} ${student.email} ${student.id} ${student.course}`.toLowerCase();
    return searchable.includes(term) && (status === "all" || student.status === status);
  });
  rows.replaceChildren();

  matches.forEach((student, index) => {
    const row = document.createElement("tr");
    const personCell = document.createElement("td");
    const person = document.createElement("div");
    const avatar = document.createElement("span");
    const copy = document.createElement("span");
    const name = document.createElement("strong");
    const email = document.createElement("small");
    const statusCell = document.createElement("td");
    const badge = document.createElement("span");
    const actionCell = document.createElement("td");
    const action = document.createElement("button");
    const actionIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const actionUse = document.createElementNS("http://www.w3.org/2000/svg", "use");

    person.className = "student-person";
    avatar.className = `avatar ${avatarColors[index % avatarColors.length]}`;
    avatar.textContent = initials(student.name);
    copy.className = "student-copy";
    name.textContent = student.name;
    email.textContent = student.email;
    copy.append(name, email);
    person.append(avatar, copy);
    personCell.append(person);
    row.append(personCell, createCell("", student.id), createCell("course-name", student.course), createCell("", student.enrolled));
    badge.className = `status ${student.status === "Active" ? "status-active" : "status-pending"}`;
    badge.textContent = student.status;
    statusCell.append(badge);
    action.className = "icon-button row-action";
    action.type = "button";
    action.setAttribute("aria-label", `Student actions for ${student.name}`);
    actionIcon.setAttribute("class", "icon");
    actionUse.setAttribute("href", "#i-more");
    actionIcon.append(actionUse);
    action.append(actionIcon);
    actionCell.append(action);
    row.append(statusCell, actionCell);
    rows.append(row);
  });

  document.querySelector("#empty-state").hidden = matches.length > 0;
  document.querySelector("#results-count").textContent = term || status !== "all"
    ? `Showing ${matches.length} matching student${matches.length === 1 ? "" : "s"}`
    : `Showing ${matches.length} of 1,284 students`;
  document.querySelector("#nav-count").textContent = String(addedStudents.length + initialStudents.length).padStart(2, "0");
  document.querySelector("#total-students").textContent = (1284 + addedStudents.length).toLocaleString();
}

document.querySelector("#today-label").textContent = new Intl.DateTimeFormat("en", {
  weekday: "long", month: "long", day: "numeric", year: "numeric"
}).format(new Date()).toUpperCase();
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function openModal() {
  returnFocus = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector('input[name="name"]').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (returnFocus instanceof HTMLElement) returnFocus.focus();
}

document.querySelector("#add-student-open").addEventListener("click", openModal);
document.querySelector(".modal-close").addEventListener("click", closeModal);
document.querySelector(".modal-cancel").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#global-search").focus();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const student = {
    name: String(formData.get("name")).trim(),
    email: String(formData.get("email")).trim(),
    id: String(formData.get("id")).trim(),
    course: String(formData.get("course")),
    enrolled: new Intl.DateTimeFormat("en", { month: "short", day: "2-digit", year: "numeric" }).format(new Date()),
    status: String(formData.get("status"))
  };
  if ([...addedStudents, ...initialStudents].some((existing) => existing.id.toLowerCase() === student.id.toLowerCase())) {
    form.elements.id.setCustomValidity("This student ID is already in use.");
    form.elements.id.reportValidity();
    return;
  }
  form.elements.id.setCustomValidity("");
  const nextStudents = [student, ...addedStudents];
  try {
    localStorage.setItem(storageKey, JSON.stringify(nextStudents));
  } catch (error) {
    console.error("Could not save the new student to browser storage.", error);
    showToast("Could not save this student. Check your browser storage settings.");
    return;
  }
  addedStudents = nextStudents;
  form.reset();
  searchInputs.forEach((input) => { input.value = ""; });
  statusFilter.value = "all";
  renderStudents();
  closeModal();
  showToast(`${student.name} was added to your student roster.`);
});

form.elements.id.addEventListener("input", () => form.elements.id.setCustomValidity(""));
searchInputs.forEach((input) => input.addEventListener("input", () => {
  searchInputs.forEach((otherInput) => {
    if (otherInput !== input) otherInput.value = input.value;
  });
  renderStudents();
}));
statusFilter.addEventListener("change", renderStudents);
rows.addEventListener("click", (event) => {
  const button = event.target.closest(".row-action");
  if (button) showToast("Student actions will be available here soon.");
});

document.querySelector("#menu-toggle").addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", String(isOpen));
});
document.querySelector("#sidebar-scrim").addEventListener("click", () => {
  document.body.classList.remove("nav-open");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
});
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    document.body.classList.remove("nav-open");
    document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  });
});

renderStudents();
