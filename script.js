document.addEventListener("DOMContentLoaded", (event) => {
  // event.preventDefault();
  const taskInput = document.getElementById("task-input");
  const addTaskBtn = document.getElementById("add-task-btn");
  const taskList = document.getElementById("task-list");
  const emptyImage = document.body.querySelector(".empty-image");
  const todoContainer = document.body.querySelector(".todos-container");
  const progressBar = document.getElementById("progress");
  const progressNumbers = document.getElementById("numbers");

  const toggleEmptyState = () => {
    emptyImage.style.display =
      taskList.children.length === 0 ? "block" : "none";
    todoContainer.style.width = taskList.children.length > 0 ? "90%" : "50%";
  };

  const updateProgress = (checkCompletion = true) => {
    const totalTask = taskList.children.length;
    const completedTask =
      document.body.querySelectorAll(".checkbox:checked").length;
    progressBar.style.width = totalTask
      ? `${(completedTask / totalTask) * 100}%`
      : "0%";
    progressNumbers.textContent = `${completedTask}/${totalTask}`;

    if (checkCompletion && totalTask > 0 && completedTask === totalTask) {
      showConfetti();
    }
  };

  const saveTasktoLocalStorage = () => {                
    const tasks = Array.from(taskList.querySelectorAll('li')).map(li => ({
      text: li.querySelector('span').textContent,
      completed: li.querySelector('.checkbox').checked,
    }));
    // You may want to save 'tasks' to localStorage here
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  const loadTaskfromLocalStorage = () =>{
    let savedTasks = localStorage.getItem('tasks');
    savedTasks = JSON.parse(savedTasks) || [];
    savedTasks.forEach(({text, completed}) => {
      addTask(text, completed, false);
    })
    toggleEmptyState();
    updateProgress();
  }

  const addTask = (task, completed = false, checkCompletion = true) => {
    const taskText = task || taskInput.value.trim();
    if (!taskText) {
      return;
    }
    const li = document.createElement("li");
    li.innerHTML = `
        <input type = "checkbox" class = "checkbox ${
          completed ? "checked" : ""
        }">
        <span>${taskText}</span>
        <div class="task-buttons">
            <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
            <button class="delete-btn"><i class="fa-solid fa-trash"></i>
            </button>
        </div>
        `;

    const checkbox = li.querySelector(".checkbox");
    const editBtn = li.querySelector(".edit-btn");
    // const completed = checkbox.checkbox;

    if (completed) {
      li.classList.add("completed");
      editBtn.disabled = true;
      editBtn.style.opacity = "0.5";
      editBtn.style.pointerEvents = "none";
    }

    checkbox.addEventListener("change", () => {
      const isChecked = checkbox.checked;
      li.classList.toggle("completed", isChecked);
      editBtn.disabled = isChecked;
      editBtn.style.opacity = isChecked ? "0.5" : "1";
      editBtn.style.pointerEvents = isChecked ? "none" : "auto";
      updateProgress();
      saveTasktoLocalStorage();
    });

    editBtn.addEventListener("click", () => {
      if (!checkbox.checked) {
        taskInput.value = li.querySelector("span").textContent;
        li.remove();
        toggleEmptyState();
        updateProgress(false);
        saveTasktoLocalStorage();
      }
    });
    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
      toggleEmptyState();
      updateProgress();
      saveTasktoLocalStorage();
    });
    taskList.appendChild(li);
    taskInput.value = "";
    toggleEmptyState();
    updateProgress(checkCompletion);
  };

  addTaskBtn.addEventListener("click", (event) => {
    event.preventDefault();
    addTask();
  });
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTask();
    }
    
  });

  loadTaskfromLocalStorage();

});

const showConfetti = () => {
  const duration = 15 * 1000,
    animationEnd = Date.now() + duration,
    defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);

    // since particles fall down, start a bit higher than random
    confetti(
      Object.assign({}, defaults, {
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })
    );
    confetti(
      Object.assign({}, defaults, {
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    );
  }, 250);
};
