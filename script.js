const hour = new Date().getHours();
let greeting = "";

if (hour >= 22) {
  greeting = "该睡了";
} else if (hour < 6) {
  greeting = "凌晨了，还不睡？";
} else if (hour < 12) {
  greeting = "早上好";
} else if (hour < 18) {
  greeting = "下午好";
} else {
  greeting = "晚上好";
}

document.getElementById("greet").textContent = `${greeting}，黄智文`;

let count = 0;
const btn = document.getElementById("btn");
const msg = document.getElementById("msg");

btn.addEventListener("click", function () {
  count = count + 1;
  msg.textContent = "你点了 " + count + " 次。";
});

const skills = [
  "HTML —— 网页的结构",
  "CSS —— 网页的样式",
  "JavaScript —— 网页的交互",
  "Git —— 代码的版本管理",
  "React —— 前端框架",
];

let html = "";
for (const s of skills) {
  html += `<li>${s}</li>`;
}

document.getElementById("skills").innerHTML = html;

const input  = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list   = document.getElementById("todo-list");

const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

function render() {
  let htmlList = "";
  for (let i = 0; i < todos.length; i++) {
    const t = todos[i];
    const cls = t.done ? "done" : "";
    htmlList += `
      <li class="${cls}">
        <span class="todo-text" data-index="${i}">${t.text}</span>
        <button class="del-btn" data-index="${i}">×</button>
      </li>`;
  }
  list.innerHTML = htmlList;
}

list.addEventListener("click", function (e) {
  const idx = e.target.dataset.index;
  if (idx === undefined) return;
  const i = Number(idx);
  if (e.target.classList.contains("del-btn")) {
    todos.splice(i, 1);
  } else {
    todos[i].done = !todos[i].done;
  }
  save();
  render();
});

addBtn.addEventListener("click", function () {
  const text = input.value.trim();
  if (text === "") return;
  todos.push({ text: text, done: false });
  save();
  input.value = "";
  render();
});

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addBtn.click();
});

render();

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}