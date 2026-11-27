// app.js — Exp 15: Django Task Tracker
// Static file: todo/static/todo/js/app.js
// Minor JS enhancement: auto-clear add-task input + confirm on delete

document.addEventListener("DOMContentLoaded", () => {
  // Auto-focus title input on add task page
  const titleInput = document.getElementById("title");
  if (titleInput) titleInput.focus();

  // Task count badge
  const tasks = document.querySelectorAll(".task-item");
  const done  = document.querySelectorAll(".task-item.done");
  if (tasks.length) {
    const header = document.querySelector(".task-header h1");
    if (header) {
      header.textContent += ` (${tasks.length - done.length} pending)`;
    }
  }

  // Smooth fade-in for task items
  tasks.forEach((item, i) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(10px)";
    item.style.transition = `opacity .3s ${i * 0.05}s, transform .3s ${i * 0.05}s`;
    requestAnimationFrame(() => {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    });
  });
});
