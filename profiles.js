// builds the participant profiles (stats for each participant)

const data = require("./data");

// number of profiles on each page
const PAGE_SIZE = 5;

// rounds a number to 2 decimal places, ex: 5.6666 -> 5.67
function roundTo2(number) {
    return Math.round(number * 100) / 100;
}

// averages a list of numbers, rounded to 2 decimals
// returns null if the list is empty since there's nothing to average
function average(numbers) {
    if (numbers.length === 0) {
        return null;
    }
    let total = 0;
    for (const number of numbers) {
        total += number;
    }
    return roundTo2(total / numbers.length);
}

// builds the profile for one participant
function buildProfile(participant) {
    // gets the sessions that have at least one round, and all their rounds
    const playedSessions = [];
    const playedRounds = [];
    for (const sessionId of participant.sessions) {
        const session = data.findSession(sessionId);
        if (session.rounds.length > 0) {
            playedSessions.push(session);
            for (const round of data.getRoundsForSession(sessionId)) {
                playedRounds.push(round);
            }
        }
    }

    // collects every round's score
    const scores = [];
    for (const round of playedRounds) {
        scores.push(round.score);
    }

    // collects how long each session lasted
    const sessionDurations = [];
    for (const session of playedSessions) {
        sessionDurations.push(session.endTime - session.startTime);
    }

    // finds the fastest round, the lower roundId wins a tie
    // stays null if there are no rounds
    let fastestRound = null;
    for (const round of playedRounds) {
        const duration = round.endTime - round.startTime;
        if (fastestRound === null || duration < fastestRound.duration) {
            fastestRound = { roundId: round.roundId, duration: duration };
        } else if (duration === fastestRound.duration && round.roundId < fastestRound.roundId) {
            fastestRound = { roundId: round.roundId, duration: duration };
        }
    }

    return {
        participantId: participant.participantId,
        name: participant.name,
        age: participant.age,
        language: participant.language,
        numberOfSessions: playedSessions.length,
        numberOfRounds: playedRounds.length,
        avgRoundScore: average(scores),               // null if no rounds
        avgSessionDuration: average(sessionDurations), // null if no rounds
        fastestRound: fastestRound                     // null if no rounds
    };
}

// gets the profiles for one page (5 per page)
// page 1 = participants 1-5, page 2 = participants 6-10, and so on
// page 0 or a page past the end gives back an empty list
function getProfilesPage(page) {
    const result = [];
    if (page < 1) {
        return result;
    }

    const participants = data.getAllParticipants();
    const start = (page - 1) * PAGE_SIZE; // page 1 starts at index 0, page 2 at index 5, ...
    const end = start + PAGE_SIZE;

    // stops early if it runs out of participants
    for (let i = start; i < end && i < participants.length; i++) {
        result.push(buildProfile(participants[i]));
    }
    return result;
}

module.exports = { getProfilesPage };
