// Task 1
function task1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Task 1: User Login Successful");
            resolve("User Data");
        }, 1000);
    });
}

// Task 2 (depends on Task 1)
function task2(userData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Task 2: Fetching Profile for", userData);
            resolve("Profile Data");
        }, 1000);
    });
}

// Task 3 (depends on Task 2)
function task3(profileData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Task 3: Dashboard Loaded using", profileData);
            resolve("Completed");
        }, 1000);
    });
}

// Chained Promises
task1()
    .then(task2)
    .then(task3)
    .then((result) => {
        console.log("All Tasks Completed Successfully.");
    })
    .catch((err) => {
        console.log("Error:", err);
    });