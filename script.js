"use script";

/*
PROBLEMS
1. Getting input from the user
2. Showing input on the browser
3. Implementing the delete and edit buttons
4. Add save buttons
5. Adding overlays
*/

// elements
const addToDo = document.querySelector(".add-todo");
const overlay = document.querySelector(".overlay");
const cancel = document.querySelector(".cancel");
const title = document.querySelector(".title");
const date = document.querySelector(".date");
const save = document.querySelector(".save");
const container = document.querySelector(".container");
const listContainer = document.querySelector(".list-container");
let toDoItem,
  select,
  radioButton,
  info,
  titleData,
  dateData,
  buttons,
  deleteBtn,
  editedItem,
  editBtn;

// state variables
let isNewItem = false;

addToDo.addEventListener("click", function () {
  overlay.classList.remove("hidden");
  title.value = "";
  date.value = "";
});
cancel.addEventListener("click", function () {
  console.log("clicked");
  overlay.classList.add("hidden");
});
save.addEventListener("click", function () {
  // 1. pop-up should show
  overlay.classList.add("hidden");
  // 2. check if it's an existing item, if yes, edit, if no, append
  if (!isNewItem) {
    console.log("wow");

    toDoItem = document.createElement("div");
    toDoItem.classList.add("todo-item");

    select = document.createElement("div");
    select.classList.add("select");

    radioButton = document.createElement("input");
    radioButton.classList.add("radio-button");
    radioButton.type = "radio";

    info = document.createElement("div");
    info.classList.add("info");

    titleData = document.createElement("p");
    titleData.classList.add("title-data");
    titleData.textContent = document.querySelector(".title").value;

    dateData = document.createElement("p");
    dateData.classList.add("date-data");
    dateData.textContent = document.querySelector(".date").value;

    buttons = document.createElement("div");
    buttons.classList.add("btns");

    deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete");
    deleteBtn.textContent = "delete";

    editBtn = document.createElement("button");
    editBtn.classList.add("edit");
    editBtn.textContent = "edit";

    buttons.appendChild(deleteBtn);
    buttons.appendChild(editBtn);
    info.appendChild(titleData);
    info.appendChild(dateData);
    select.appendChild(info);
    select.appendChild(radioButton);
    toDoItem.appendChild(select);
    toDoItem.appendChild(buttons);
    listContainer.appendChild(toDoItem);


    editBtn.addEventListener("click", function () {
      overlay.classList.remove("hidden");
      title.value = titleData.textContent;
      date.value = dateData.textContent;
      editedItem = toDoItem;
      isNewItem = true;
      console.log("clicked");
    });

    deleteBtn.addEventListener('click', function(){
    toDoItem.style

    });

    document.querySelector(".title").value = "";
    document.querySelector(".date").value = "";



  } else {
    editedItem.querySelector('.title-data').textContent = title.value;
    editedItem.querySelector('.date-data').textContent = date.value;
    isNewItem = false;
  }
});

