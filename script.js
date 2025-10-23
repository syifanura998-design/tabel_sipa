document.addEventListener("DOMContentLoaded", () => {
  const listNameInput = document.getElementById("listName");
  const addListBtn = document.getElementById("addListBtn");
  const listsContainer = document.getElementById("lists");
  const listTitle = document.getElementById("listTitle");
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const tasksContainer = document.getElementById("tasks");

  let lists = JSON.parse(localStorage.getItem("lists")) || {};
  let activeList = null;

  function saveData() {
    localStorage.setItem("lists", JSON.stringify(lists));
  }

  function renderLists() {
    listsContainer.innerHTML = "";
    Object.keys(lists).forEach((listName) => {
      const li = document.createElement("li");
      li.textContent = listName;
      li.classList.add("list-item");
      li.addEventListener("click", () => selectList(listName));

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "🗑";
      deleteBtn.classList.add("delete-btn");
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        delete lists[listName];
        saveData();
        if (activeList === listName) {
          activeList = null;
          listTitle.textContent = "Pilih List Untuk Melihat Tugas";
          tasksContainer.innerHTML = "";
        }
        renderLists();
      });

      li.appendChild(deleteBtn);
      listsContainer.appendChild(li);
    });
  }

  function renderTasks() {
    tasksContainer.innerHTML = "";
    if (!activeList) return;

    lists[activeList].forEach((task, index) => {
      const li = document.createElement("li");

      const taskText = document.createElement("span");
      taskText.textContent = task.text;
      taskText.classList.add("task-text");
      if (task.done) taskText.classList.add("completed");

      const actions = document.createElement("div");
      actions.classList.add("task-actions");

      const checkBtn = document.createElement("button");
      checkBtn.textContent = "✔";
      checkBtn.classList.add("check-btn");
      checkBtn.addEventListener("click", () => {
        task.done = !task.done;
        saveData();
        renderTasks();
      });

      const editBtn = document.createElement("button");
      editBtn.textContent = "✎";
      editBtn.classList.add("edit-btn");
      editBtn.addEventListener("click", () => {
        const newText = prompt("Edit tugas:", task.text);
        if (newText && newText.trim() !== "") {
          task.text = newText.trim();
          saveData();
          renderTasks();
        }
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "🗑";
      deleteBtn.classList.add("delete-btn");
      deleteBtn.addEventListener("click", () => {
        lists[activeList].splice(index, 1);
        saveData();
        renderTasks();
      });

      actions.appendChild(checkBtn);
      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);
      li.appendChild(taskText);
      li.appendChild(actions);
      tasksContainer.appendChild(li);
    });
  }

  function selectList(name) {
    activeList = name;
    listTitle.textContent = Daftar Tugas: ${name};
    renderTasks();
  }

  addListBtn.addEventListener("click", () => {
    const name = listNameInput.value.trim();
    if (name && !lists[name]) {
      lists[name] = [];
      saveData();
      renderLists();
      listNameInput.value = "";
    }
  });

  addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (activeList && text) {
      lists[activeList].push({ text, done: false });
      saveData();
      renderTasks();
      taskInput.value = "";
    } else if (!activeList) {
      alert("Pilih list terlebih dahulu!");
    }
  });

  renderLists();
});