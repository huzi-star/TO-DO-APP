let btn = document.getElementById("addTaskBtn");
let edit = null;

let TaskArr = JSON.parse(localStorage.getItem("task")) || [];

function addTask() {
  let input = document.getElementById("taskInput");
  let inputValue = input.value.trim();

  if (!inputValue) {
    alert("Fill the field");
    return;
  }

  if (edit !== null) {
    TaskArr[edit].text = inputValue;  // object ke andar text update
    localStorage.setItem("task", JSON.stringify(TaskArr));
    displayTask();
    edit = null;
    btn.textContent = "Add Task";
    input.value = "";
  } else {
    // ab task object banayenge
    TaskArr.push({ text: inputValue, completed: false });
    localStorage.setItem("task", JSON.stringify(TaskArr));
    displayTask();
    input.value = "";
  }
}

function displayTask() {
  let ul = document.getElementById("taskList");
  ul.textContent = "";

  if (TaskArr.length === 0) {
    console.log("No Task");
  } else {
    TaskArr.forEach((task, index) => {
      let li = document.createElement("li");

      let checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed; // saved state restore

      let text = document.createElement("p");
      text.textContent = task.text;
      if (task.completed) li.classList.add("line");

      let updatebtn = document.createElement("button");
      updatebtn.textContent = "Update";

      let deletebtn = document.createElement("button");
      deletebtn.textContent = "Delete";

      li.appendChild(checkbox);
      li.appendChild(text);
      li.appendChild(updatebtn);
      li.appendChild(deletebtn);
      ul.appendChild(li);

      // events
      deletebtn.addEventListener("click", () => deleteTask(index));
      updatebtn.addEventListener("click", () => Updatetask(index));
      checkbox.addEventListener("click", () => {
        TaskArr[index].completed = checkbox.checked; // save state
        localStorage.setItem("task", JSON.stringify(TaskArr));
        li.classList.toggle("line");
      });
    });
  }
}

function deleteTask(index) {
  TaskArr.splice(index, 1);
  localStorage.setItem("task", JSON.stringify(TaskArr));
  displayTask();
}

function Updatetask(index) {
  let input = document.getElementById("taskInput");
  btn.textContent = "Update";
  input.value = TaskArr[index].text;
  edit = index;
}

window.onload = displayTask;
btn.addEventListener("click", addTask);
