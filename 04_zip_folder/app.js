const fs = require("fs");
const archiver = require("archiver");

const output = fs.createWriteStream("sampleFolder.zip");

const archive = archiver("zip", {
  zlib: { level: 9 }
});

output.on("close", () => {
  console.log("ZIP file created successfully.");
  console.log("Total bytes:", archive.pointer());
});

archive.on("warning", (err) => {
  if (err.code === "ENOENT") {
    console.warn(err);
  } else {
    throw err;
  }
});

archive.on("error", (err) => {
  throw err;
});

archive.pipe(output);

archive.directory("sampleFolder", false);

archive.finalize();