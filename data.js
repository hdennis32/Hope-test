// stores all the data in memory (no database)
// everything resets when the server restarts

// lists that hold everything
const participants = [];
const sessions = [];
const rounds = [];

// next id to give out for each type, starts at 1
let nextParticipantId = 1;
let nextSessionId = 1;
let nextRoundId = 1;

// ---------- Participants ----------

// creates a new participant and saves it
function addParticipant(name, age, language) {
    const participant = {
        participantId: nextParticipantId,
        name: name,
        age: age,
        language: language,
        sessions: [] // starts empty since they haven't played yet
    };
    nextParticipantId++;
    participants.push(participant);
    return participant;
}

// finds a participant by id, returns null if it doesn't exist
function findParticipant(participantId) {
    for (const participant of participants) {
        if (participant.participantId === participantId) {
            return participant;
        }
    }
    return null;
}

// returns every participant
// already in order of id since new ones always go at the end
function getAllParticipants() {
    return participants;
}

module.exports = {
    addParticipant,
    findParticipant,
    getAllParticipants
};
