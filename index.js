const PORT = 3000;
const express = require('express');
const app = express();

// our own files
const data = require("./data");
const validation = require("./validation");

app.use(express.json());

// this is a sample GET endpoint
app.get("/foo", function (req, res) {
    res.send("bar");
});

// status codes used below
//   201 = created
//   400 = the data sent was bad

// POST /participant
// saves a new participant if the data is valid
app.post("/participant", function (req, res) {
    const errors = validation.validateParticipant(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors: errors });
    }

    // only uses the fields we need so nobody can send their own id or sessions
    const participant = data.addParticipant(req.body.name, req.body.age, req.body.language);
    return res.status(201).json(participant);
});

app.listen(PORT, () => console.log(`Local server is listening on port ${PORT}`));
