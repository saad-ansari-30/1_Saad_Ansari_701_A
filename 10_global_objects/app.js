// __filename
console.log("Current File:", __filename);

// __dirname
console.log("Current Directory:", __dirname);

// process object
console.log("Node Version:", process.version);
console.log("Platform:", process.platform);
console.log("Process ID:", process.pid);

// console object
console.log("\nUsing Console Object");

// Read command-line arguments
console.log("\nCommand Line Arguments:");

const args = process.argv.slice(2);

if (args.length === 0) {
    console.log("No arguments provided.");
} else {
    args.forEach((arg, index) => {
        console.log(`Argument ${index + 1}: ${arg}`);
    });
}

// setTimeout global function
setTimeout(() => {
    console.log("\nProgram executed successfully after 2 seconds.");
}, 2000);