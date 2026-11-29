const taskStorageKey = "webspace_task_list";
const taskForm = document.getElementById("taskForm");
const taskEntryField = document.getElementById("taskEntry");
const taskItemsList = document.getElementById("taskItems");
const taskCountLabel = document.getElementById("taskCount");
const taskProgressLabel = document.getElementById("taskProgress");
const emptyTasksMessage = document.getElementById("emptyTasks");
const clearTasksButton = document.getElementById("clearTasks");

function readSavedTasks() {
  const storedTasks = localStorage.getItem(taskStorageKey);

  if (storedTasks === null) {
    return [];
  }

  try {
    const parsedTasks = JSON.parse(storedTasks);
    return Array.isArray(parsedTasks) ? parsedTasks : [];
  } catch {
    return [];
  }
}

function storeTasks(taskCollection) {
  localStorage.setItem(taskStorageKey, JSON.stringify(taskCollection));
}

function drawTaskList() {
  const currentTasks = readSavedTasks();
  taskItemsList.innerHTML = "";

  currentTasks.forEach((task, taskIndex) => {
    const taskRow = document.createElement("li");
    if (task.completed) taskRow.classList.add("done");

    const taskLabel = document.createElement("label");
    const completionBox = document.createElement("input");
    completionBox.type = "checkbox";
    completionBox.checked = task.completed;
    completionBox.addEventListener("change", () => {
      const updatedTasks = readSavedTasks();
      updatedTasks[taskIndex].completed = completionBox.checked;
      storeTasks(updatedTasks);
      drawTaskList();
    });

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.title;

    taskLabel.append(completionBox, taskText);

    const removeTaskButton = document.createElement("button");
    removeTaskButton.className = "remove-task";
    removeTaskButton.type = "button";
    removeTaskButton.textContent = "×";
    removeTaskButton.setAttribute("aria-label", "حذف المهمة");
    removeTaskButton.addEventListener("click", () => {
      const updatedTasks = readSavedTasks();
      updatedTasks.splice(taskIndex, 1);
      storeTasks(updatedTasks);
      drawTaskList();
    });

    taskRow.append(taskLabel, removeTaskButton);
    taskItemsList.appendChild(taskRow);
  });

  const finishedTasks = currentTasks.filter((task) => task.completed).length;
  taskCountLabel.textContent = `${currentTasks.length} مهام`;
  taskProgressLabel.textContent = currentTasks.length
    ? `أنجزتِ ${finishedTasks} من ${currentTasks.length}`
    : "ابدئي بإضافة مهمة";
  emptyTasksMessage.hidden = currentTasks.length > 0;
  taskItemsList.hidden = currentTasks.length === 0;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskTitle = taskEntryField.value.trim();
  if (!taskTitle) {
    taskEntryField.focus();
    return;
  }

  const currentTasks = readSavedTasks();
  currentTasks.push({ title: taskTitle, completed: false });
  storeTasks(currentTasks);
  taskEntryField.value = "";
  drawTaskList();
});

clearTasksButton.addEventListener("click", () => {
  localStorage.removeItem(taskStorageKey);
  drawTaskList();
});

drawTaskList();
