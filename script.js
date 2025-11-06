const firebaseConfig = {
  apiKey: "AIzaSyDOncHOe2s1FJUqpv36yhWUMdw-fzl7Z_w",
  authDomain: "to-do-app-d5690.firebaseapp.com",
  projectId: "to-do-app-d5690",
  storageBucket: "to-do-app-d5690.firebasestorage.app",
  messagingSenderId: "578278455683",
  appId: "1:578278455683:web:74916016f9664774b21eb6",
  measurementId: "G-K8DY6RNBKP"
};

firebase.initializeApp(firebaseConfig);
var database = firebase.database();

var input = document.getElementById("todo");
var ulElement = document.getElementById("todolist");

function addTodo() {
  var value = input.value.trim();

  if (value !== "") {
    var key = database.ref("todos").push().key;

    var todo = {
      value: value,
    };

    database.ref("todos/" + key).set(todo);
    input.value = "";
  } else {
    alert("Value dalo!");
  }
}

// ----------------------
// Show Todos (Realtime update)
// ----------------------
database.ref("todos").on("child_added", function (data) {
  createTodoItem(data.key, data.val().value);
});

database.ref("todos").on("child_removed", function (data) {
  var li = document.getElementById(data.key);
  if (li) li.remove();
});

database.ref("todos").on("child_changed", function (data) {
  var li = document.getElementById(data.key);
  if (li) li.firstChild.nodeValue = data.val().value;
});



// Helper to create Todo item in UI
function createTodoItem(key, text) {
  var li = document.createElement("li");
  li.id = key;
  li.textContent = text;

  // Edit button
  var editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = function () {
    var updatedValue = prompt("Enter updated value:", text);
    if (updatedValue && updatedValue.trim() !== "") {
      database.ref("todos/" + key).update({ value: updatedValue });
    }
  };

  // Delete button
  var delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = function () {
    database.ref("todos/" + key).remove();
  };

  li.appendChild(editBtn);
  li.appendChild(delBtn);
  ulElement.appendChild(li);
}

// Delete All
function deleteAll() {
  database.ref("todos").remove();
  ulElement.innerHTML = "";
}

// Enter key listener
input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});
