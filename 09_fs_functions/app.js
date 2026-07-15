const fs = require("fs");

// 1. Write to a file
fs.writeFileSync("sample.txt", "Welcome to Node.js FS Module");

// 2. Read the file
const data = fs.readFileSync("sample.txt", "utf8");
console.log("File Content:", data);

// 3. Append data
fs.appendFileSync("sample.txt", "\nThis is appended text.");
console.log("Data appended successfully.");

// 4. Rename the file
fs.renameSync("sample.txt", "newSample.txt");
console.log("File renamed successfully.");

// 5. Check if file exists
if (fs.existsSync("newSample.txt")) {
    console.log("File exists.");
}

// 6. Get file information
const stats = fs.statSync("newSample.txt");
console.log("File Size:", stats.size, "bytes");

// 7. Copy the file
fs.copyFileSync("newSample.txt", "copySample.txt");
console.log("File copied successfully.");

// 8. Delete copied file
fs.unlinkSync("copySample.txt");
console.log("Copied file deleted successfully.");