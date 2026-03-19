const listInput = document.querySelector("#listInput");
const addTodoBtn = document.querySelector(".submit-btn");
const ul = document.querySelector(".list-container");

function addTodo() {
  const text = listInput.value;
  if (!text.trim()) {
    return;
  }
  let li = document.createElement("li");
  li.innerHTML = `<div class="item-box">
                <span class="item-text"
                  >${text}</span
                >
                <input type="button" value="Edit" class="btn edit-btn" />
                <input type="button" value="Delete" class="btn delete-btn" />
              </div>`;
  li.classList.add("list-item");
  ul.appendChild(li);

  li.querySelector(".delete-btn").addEventListener("click", (e) => {
    li.remove(e.target);
  });

  li.querySelector(".edit-btn").addEventListener("click", (e) => {
    if (Array.from(e.target.classList).includes("edit-btn")) {
      e.target.classList.replace("edit-btn", "save-btn");
      e.target.value = "Save";

      let span = li.querySelector(".item-text");
      let input = document.createElement("input");
      input.type = "text";
      input.style.padding = "5px";
      input.style.width = "100%";
      input.className = "item-text";
      input.value = span.innerText;
      span.replaceWith(input);
    } else if (Array.from(e.target.classList).includes("save-btn")) {
      e.target.classList.replace("save-btn", "edit-btn");
      e.target.value = "Edit";

      let input = li.querySelector(".item-text");
      let span = document.createElement("span");
      span.className = "item-text";
      span.innerText = input.value;
      input.replaceWith(span);
    }
  });

  listInput.value = "";
}

addTodoBtn.addEventListener("click", addTodo);
