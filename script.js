var input = document.getElementById("todo");

function addTodo() {
  if (input.value.trim() !== "") {
    var liElement = document.createElement("li");
    var liText = document.createTextNode(input.value);
    liElement.appendChild(liText);

    var ulElement = document.getElementById("todolist");

    // delete button
    var delButton = document.createElement("button");
    delButton.textContent = "Delete";
    delButton.setAttribute("onclick", "deleteSingleItem(this)");
    liElement.appendChild(delButton);

    // edit button
    var editBtnELEMENT = document.createElement("button");
    editBtnELEMENT.textContent = "Edit";
    editBtnELEMENT.setAttribute("onclick", "editSingleItem(this)");
    liElement.appendChild(editBtnELEMENT);

    ulElement.appendChild(liElement);
    input.value = "";
  } else {
    alert("Value dalo");
  }
}

function deleteAll() {
  document.getElementById("todolist").innerHTML = "";
}

function deleteSingleItem(e) {
  e.parentNode.remove();
}

function editSingleItem(e) {
  var updatedValue = prompt("Enter updated value");
  e.parentNode.firstChild.nodeValue = updatedValue;
}

    input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Delete") {
    var ul = document.getElementById("todolist");
    var lastItem = ul.lastElementChild;
    if (lastItem) {
      lastItem.remove();
    } else {
      alert("No todo left to delete!");
    }
  }
});
