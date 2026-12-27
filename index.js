const PORT = 3000;
const express = require('express');
const app = express();

// our own files
const data = require("./data");
const validation = require("./validation");
const profiles = require("./profiles");

app.use(express.json());

// this is a sample GET endpoint
app.get("/foo", function (req, res) {
    res.send("bar");
});

// status codes used below
//   201 = created
//   400 = the data sent was bad
//   404 = the participant or session it points to doesn't exist
//   409 = the data is fine but it clashes with what's already saved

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

// POST /session
// saves a new session for a participant that exists
app.post("/session", function (req, res) {
    const errors = validation.validateSession(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors: errors });
    }

    // checks that the participant exists
    const participantId = req.body.participantId;
    if (data.findParticipant(participantId) === null) {
        return res.status(404).json({ errors: ["participant " + participantId + " does not exist"] });
    }

    // also adds the session to the participant
    const session = data.addSession(participantId);
    return res.status(201).json(session);
});

// POST /round
// saves a new round for a session that exists
app.post("/round", function (req, res) {
    const errors = validation.validateRound(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors: errors });
    }

    // checks that the session exists
    const sessionId = req.body.sessionId;
    if (data.findSession(sessionId) === null) {
        return res.status(404).json({ errors: ["session " + sessionId + " does not exist"] });
    }

    // makes sure the new round doesn't overlap any round already in this session
    for (const otherRound of data.getRoundsForSession(sessionId)) {
        if (validation.roundsOverlap(req.body, otherRound)) {
            return res.status(409).json({ errors: ["round overlaps with round " + otherRound.roundId] });
        }
    }

    // also updates the session's rounds, startTime, and endTime
    const round = data.addRound(sessionId, req.body.score, req.body.startTime, req.body.endTime);
    return res.status(201).json(round);
});

// GET /participant/profiles/:page
// returns 5 participant profiles per page
app.get("/participant/profiles/:page", function (req, res) {
    // page comes in as text like "2", so checks it's only digits then turns it into a number
    if (!validation.isAllDigits(req.params.page)) {
        return res.status(400).json({ errors: ["page must be a non-negative whole number"] });
    }
    const page = Number(req.params.page);

    return res.status(200).json(profiles.getProfilesPage(page));
});

// sends back a 404 if no route above matched
app.use(function (req, res) {
    res.status(404).json({ errors: ["Not found"] });
});

// catches broken JSON and sends back a 400 instead of an error page
// express knows this is an error handler because it has 4 parameters
app.use(function (err, req, res, next) {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ errors: ["Request body must be valid JSON"] });
    }
    console.error(err);
    return res.status(500).json({ errors: ["Something went wrong on the server"] });
});

app.listen(PORT, () => console.log(`Local server is listening on port ${PORT}`));
