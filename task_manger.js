let tasks = [];// stores the task in an array 

function addTask(taskName) { // created function to add a new task
    if (!taskName){
        console.log("task can't be empty😕");
        return; // to take you back
    }
    tasks.push({ name: taskName, completed: false }); // it adds the task as an object
    console.log("Task added successfully!😜"); // it prints task added if the task is added 
}

function completeTask(index) { // function to mark the task is completed
    // this shows if the index is valid or not
    if (!tasks[index]);{
        console.log("Invalid Task Index😭")
        return;
    }
    // it marks task completed 
    tasks[index].completed = true;
    console.log("Task completed!🤡");
}

function deleteTask(index) {
     // this shows if the index is valid or not
    if (!tasks[index]);{
        console.log("Invalid Task Index😭")
        return;
    }
    // it deletes task from array
    tasks.splice(index, 1);

    console.log("Task deleted!🙄");
}
// to show the task 
function showTasks() {
    // check if theres no task 
    if (task.legth === 0){
        console.log("No task available!😕")
        return;
    }

    // it loops through tasks and it display them each
    console.log("Your Tasks✌:");
    tasks.forEach((task, index) => {
        console.log(`${index}: ${task.name} [${task.completed ? "Done😁" : "Pending😊"}]`);
    });
}

//fuctions to show statistics  
function showStats() {
    // it counts completed task 
    let completed = tasks.filter(t => t.completed).length;
    console.log(`Total: ${tasks.length}, Completed: ${completed}`);
}