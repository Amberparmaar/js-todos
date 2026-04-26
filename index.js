let list = document.getElementById("list");

function add() {
  let input = document.getElementById("input");
  if (input.value) {
    let li = document.createElement("li");
    let text = document.createTextNode(input.value);
    li.appendChild(text);

    let status = document.createElement("span");
    status.innerText = " (Pending)";
    li.appendChild(status);
    let checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    li.prepend(checkBox);
    checkBox.addEventListener("change", function () {
      if (this.checked) {
        li.style.textDecoration = "line-through";
        status.innerText = " (Completed)";
        completed++;
        pending--;
      } else {
        li.style.textDecoration = "none";
        status.innerText = " (Pending)";
        completed--;
        pending++;
      }
      updateCounter();
    });

    Swal.fire({
      title: "Task Added",
      text: "Task Added Successfully 👍",
      icon: "success",
    });

    let delbtn = document.createElement("button"); // button create kia
    let textDel = document.createTextNode("Delete"); // button mai textNode add kia delete ka
    delbtn.appendChild(textDel); // "Delete" text ko button ke andar daal do
    li.appendChild(delbtn); // list mai delete btn add kia
    list.appendChild(li); // list mai li ko add kia takay screen par show ho
    total++;
    pending++;
    updateCounter();
    delbtn.setAttribute("onclick", "delTask(this)"); // set attribute se del k button mai event run kia
    delbtn.classList.add("del-btn");
    input.value = ""; // text field ko empty kia

    let edit = document.createElement("button");
    let textEdit = document.createTextNode("Edit Task");
    edit.appendChild(textEdit);
    li.appendChild(edit);
    list.appendChild(li);
    edit.setAttribute("onclick", "editTask(this)");
    edit.classList.add("edit-btn");

    let btnBox = document.createElement("div");
    btnBox.appendChild(edit);
    btnBox.appendChild(delbtn);
    li.appendChild(btnBox);
  } else {
    Swal.fire({
      title: "Task not Added",
      text: "Please write the task first",
      icon: "warning",
    });
  }
}

function delAll() {
  // remove all elements
  list.innerHTML = "";
  total = 0;
  completed = 0;
  pending = 0;

  updateCounter();
  Swal.fire({
    title: "All Task Deleted",
    text: "Task Deleted Successfully 👍",
    imageUrl: "https://cdn.dribbble.com/userupload/21306831/file/original-b78f1d142d6828e3cbf9c572f2daef89.gif",
    imageWidth: 100,
    imageHeight: 100
  });
}

function delTask(btnDel) {
  // each list ko delete karny k liye
  btnDel.parentNode.parentNode.remove();
  let li = btnDel.parentNode.parentNode;
  let checkbox = li.querySelector("input");

  total--;

  if (checkbox.checked) {
    completed--;
  } else {
    pending--;
  }

  li.remove();
  updateCounter();
  Swal.fire({
    title: "Task Deleted",
    text: "Task Deleted Successfully 👍",
    imageUrl: "https://assets-v2.lottiefiles.com/a/f3c11932-117b-11ee-9738-5315416541eb/tIlKuSFdfc.gif",
    imageWidth: 100,
    imageHeight: 100
  });
}

function editTask(btnEdit) {
  let li = btnEdit.parentNode.parentNode;
  let oldTask = li.childNodes[1].nodeValue;
  // console.log(oldTask);
  let newTask = prompt("Update task", oldTask);
  if (newTask) {
    li.childNodes[1].nodeValue = newTask;
    Swal.fire({
      title: "Task Updated",
      text: "Task Updated Successfully 👍",
      icon: "success",
    });
  }

}

let total = 0;
let completed = 0;
let pending = 0;

function updateCounter() {
  document.getElementById("total").innerText = total;
  document.getElementById("completed").innerText = completed;
  document.getElementById("pending").innerText = pending;
}