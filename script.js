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
  const deleteBtn = li.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  const editBtn = li.querySelector(".edit-btn");
  editBtn.addEventListener("click", (e) => {
    if (e.target.classList.contains("edit-btn")) {
      const li = e.target.closest("li");
      const span = li.querySelector(".item-text");

      const input = document.createElement("input");
      input.type = "text";
      input.value = span.textContent;
      input.className = "input-field";

      span.replaceWith(input);

      e.target.value = "Save";
      e.target.classList.remove("edit-btn");
      e.target.classList.add("save-btn");
    } else if (e.target.classList.contains("save-btn")) {
      const li = e.target.closest("li");
      const input = li.querySelector("input[type='text']");

      const span = document.createElement("span");
      span.className = "item-text";
      span.textContent = input.value;

      // input replace with span
      input.replaceWith(span);

      // button back to Edit
      e.target.value = "Edit";
      e.target.classList.remove("save-btn");
      e.target.classList.add("edit-btn");
    }
  });
  listInput.value = "";
}

addTodoBtn.addEventListener("click", addTodo);
