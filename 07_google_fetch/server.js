const express = require("express");

const app = express();
const PORT = 3000;

// Home route
app.get("/", (req, res) => {
    res.send("Server is running. Go to /google to fetch Google page.");
});

// Fetch Google page
app.get("/google", async (req, res) => {
    try {
        const response = await fetch("https://www.google.com");
        const data = await response.text();

        res.send(data);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching Google page.");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});