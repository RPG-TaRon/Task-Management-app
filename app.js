let tasks = [];

let taskNameInput = document.getElementById("taskName");
let taskCategoryInput = document.getElementById("taskCategory");
let taskDeadlineInput = document.getElementById("taskDeadline");
let taskStatusInput = document.getElementById("taskStatus");

let addTaskButton = document.getElementById("addTaskButton");

let filterTypeInput = document.getElementById("filterType");
let filterCategoryInput = document.getElementById("filterCategory");
let filterButton = document.getElementById("filterButton");

let taskList = document.getElementById("taskList");

function addTask() {
  let name = taskNameInput.value;
  let category = taskCategoryInput.value;
  let deadline = taskDeadlineInput.value;
  let status = taskStatusInput.value;

  if (name === "" || category === "" || deadline === "") {
    alert("Please fill in all fields.");
    return;
  }

  let task = {
    name: name,
    category: category,
    deadline: deadline,
    status: status
  };

  tasks.push(task);

  displayTasks(tasks);

  taskNameInput.value = "";
  taskCategoryInput.value = "";
  taskDeadlineInput.value = "";
  taskStatusInput.value = "Pending";
}

function updateTaskStatus(index) {
  if (tasks[index].status === "Pending") {
    tasks[index].status = "Completed";
  } else {
    tasks[index].status = "Pending";
  }

  displayTasks(tasks);
}

function checkOverdue(task) {
  let today = new Date();
  let deadlineDate = new Date(task.deadline);

  today.setHours(0, 0, 0, 0);
  deadlineDate.setHours(0, 0, 0, 0);

  if (task.status !== "Completed" && deadlineDate < today) {
    return true;
  } else {
    return false;
  }
}

function filterTasks() {
  let selectedStatus = filterTypeInput.value;
  let categorySearch = filterCategoryInput.value.trim().toLowerCase();

  let filteredTasks = tasks.filter(function (task) {
    let statusMatch =
      selectedStatus === "all" || task.status === selectedStatus;

    let categoryMatch =
      categorySearch === "" ||
      task.category.toLowerCase().includes(categorySearch);

    return statusMatch && categoryMatch;
  });

  displayTasks(filteredTasks);
}

function displayTasks(taskArray) {
  taskList.innerHTML = "";

  for (let i = 0; i < taskArray.length; i++) {
    let task = taskArray[i];

    let listItem = document.createElement("li");

    let overdueText = "";
    if (checkOverdue(task)) {
      overdueText = " - Overdue";
    }

    listItem.textContent =
      "Task: " +
      task.name +
      " | Category: " +
      task.category +
      " | Deadline: " +
      task.deadline +
      " | Status: " +
      task.status +
      overdueText +
      " ";

    let updateButton = document.createElement("button");
    updateButton.textContent = "Update Status";

    updateButton.addEventListener("click", function () {
      let realIndex = tasks.indexOf(task);
      updateTaskStatus(realIndex);
    });

    listItem.appendChild(updateButton);
    taskList.appendChild(listItem);
  }
}

addTaskButton.addEventListener("click", addTask);
filterButton.addEventListener("click", filterTasks);