const userId = "12345";
async function addTask() {
  const task = {
    userId,
    title: document.getElementById("title").value,
    description: document.getElementById("desc").value,
    priority: 1,
    deadline: new Date(),
    completed: false
  };
  await fetch("http://localhost:5000/task", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(task)
  });
  loadTasks();
}
async function loadTasks() {
  const tasks = await fetch(`http://localhost:5000/task/${userId}`)
    .then(res => res.json());
  document.getElementById("tasks").innerHTML =
    tasks.map(t => `<div class='task'>${t.title}</div>`).join("");
}
loadTasks();
