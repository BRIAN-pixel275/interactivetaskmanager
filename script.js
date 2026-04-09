let input   = document.getElementById('task-input');
let addBtn  = document.getElementById('add-task-btn');
let taskList = document.getElementById('task-list');

let tasks = [];
addBtn.addEventListener('click', function() {
    let taskText = input.value.trim();
    if (taskText == "") {
       alert("Please enter a task.");
    } else {
        let listItem = document.createElement('li');
        listItem.textContent = taskText;
        taskList.appendChild(listItem);

        input.value = "";
        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        listItem.appendChild(deleteBtn);
        deleteBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // stops li click
            taskList.removeChild(listItem);
            const taskIndex = tasks.indexOf(taskText);
            if (taskIndex !== -1) {
                tasks.splice(taskIndex, 1);
            }
            console.log("Current Tasks:", tasks);
        });
        listItem.addEventListener('click', function() {
            listItem.classList.toggle('completed');
        });
        tasks.push(taskText);
        console.log("Current Tasks:", tasks);

    }
});

    
