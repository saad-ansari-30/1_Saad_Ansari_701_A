
const extract = require("extract-zip");

async function extractZip() {
    try {
        await extract("sampleFolder.zip", {
            dir: __dirname + "/extracted"
        });

        console.log("ZIP file extracted successfully.");
    } catch (err) {
        console.error("Error:", err);
    }
}

extractZip();
