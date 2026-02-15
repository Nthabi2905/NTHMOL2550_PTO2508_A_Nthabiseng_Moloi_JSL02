/*Task Input & Validation*/

// Function to prompt user until a valid status is entered
function getValidStatus(taskNumber) {
  let statusInput;

  // Keep asking until user enters valid status
  while (true) {
    statusInput = prompt(
      `Enter status for Task ${taskNumber} (todo, doing, done):`,
    );

    // Convert input to lowercase for consistency
    statusInput = statusInput.toLowerCase();

    // Validate status
    if (
      statusInput === "todo" ||
      statusInput === "doing" ||
      statusInput === "done"
    ) {
      return statusInput; // valid status
    } else {
      alert("Invalid status! Please enter only: todo, doing, or done.");
    }
  }
}

/* Task 1 Input*/

let task1Title = prompt("Enter Task 1 Title:");
let task1Description = prompt("Enter Task 1 Description:");
let task1Status = getValidStatus(1);

/*Task 2 Input*/

let task2Title = prompt("Enter Task 2 Title:");
let task2Description = prompt("Enter Task 2 Description:");
let task2Status = getValidStatus(2);

/* Check Completed Tasks*/

let completedTasks = [];

// Check if task 1 is done
if (task1Status === "done") {
  completedTasks.push({
    title: task1Title,
    status: task1Status,
  });
}

// Check if task 2 is done
if (task2Status === "done") {
  completedTasks.push({
    title: task2Title,
    status: task2Status,
  });
}

/* Display Results in Console*/

if (completedTasks.length > 0) {
  console.log("Completed Tasks:");

  completedTasks.forEach(function (task) {
    console.log(`Title: ${task.title} | Status: ${task.status}`);
  });
} else {
  console.log("No tasks completed, let's get to work!");
}
