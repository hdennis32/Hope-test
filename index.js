const PORT = 3000;
const express = require('express');
const app = express();

app.use(express.json());

// this is a sample GET endpoint
app.get("/foo", function (req, res) {
    res.send("bar");
});

app.listen(PORT, () => console.log(`Local server is listening on port ${PORT}`));
