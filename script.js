const form = document.getElementById("student-form");
const nameInput = document.getElementById("student-name");
const studentList = document.getElementById("student-list");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;

  const item = document.createElement("li");
  item.textContent = name;
  studentList.appendChild(item);
  message.textContent = `${name} added successfully.`;
  nameInput.value = "";
  nameInput.focus();
});
