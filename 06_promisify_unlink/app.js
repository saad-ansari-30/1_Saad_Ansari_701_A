const fs = require("fs");
const util = require("util");

// Promisify fs.unlink
const unlinkFile = util.promisify(fs.unlink);

async function deleteFile() {
    try {
        await unlinkFile("temp.txt");
        console.log("File deleted successfully.");
    } catch (err) {
        console.log("Error:", err.message);
    }
}

deleteFile();