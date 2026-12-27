// checks if the data sent to each endpoint is valid
// each validate function returns a list of error messages
// an empty list means everything is good

// languages we support
const LANGUAGES = ["German", "Japanese", "Turkish"];

// ---------- Helpers ----------

// checks if the body is a normal object like { ... }
// arrays and null also count as "object" in javascript so those get ruled out
function isObject(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

// checks for whole numbers 0 or bigger (0, 1, 2, ...)
// Number.isInteger is false for decimals like 3.5 and strings like "3"
function isNonNegativeInteger(value) {
    return Number.isInteger(value) && value >= 0;
}

// checks for whole numbers 1 or bigger since ids start at 1
function isPositiveInteger(value) {
    return Number.isInteger(value) && value > 0;
}

// checks if a character is an uppercase letter
// uppercase letters change when lowercased ("A" -> "a"), lowercase letters and symbols don't
function isUppercaseLetter(char) {
    return char !== char.toLowerCase();
}

// checks the name
// no spaces at the start or end, and every word starts with a capital letter
// only the first letter gets checked so names like "McDonald" still work
function isValidName(name) {
    if (typeof name !== "string" || name === "") {
        return false;
    }

    // trim() removes spaces at the start and end, so if it changes there were extra spaces
    if (name !== name.trim()) {
        return false;
    }

    // checks each word
    const words = name.split(" ");
    for (const word of words) {
        // empty word means two spaces in a row
        if (word === "") {
            return false;
        }
        if (!isUppercaseLetter(word[0])) {
            return false;
        }
    }
    return true;
}

// ---------- Participant ----------

// checks the body sent to POST /participant
function validateParticipant(body) {
    const errors = [];

    // stops here if it's not an object since there's nothing else to check
    if (!isObject(body)) {
        errors.push("Request body must be a JSON object");
        return errors;
    }

    if (!isValidName(body.name)) {
        errors.push("name must have no leading/trailing whitespace and each word Capitalized");
    }
    if (!isNonNegativeInteger(body.age)) {
        errors.push("age must be a non-negative whole number");
    }
    // includes() is an exact match so "german" or " German" fail
    if (!LANGUAGES.includes(body.language)) {
        errors.push("language must be one of German, Japanese, Turkish");
    }
    return errors;
}

// ---------- Session ----------

// checks the body sent to POST /session
// only checks the format, index.js checks if the participant exists
function validateSession(body) {
    const errors = [];

    if (!isObject(body)) {
        errors.push("Request body must be a JSON object");
        return errors;
    }

    if (!isPositiveInteger(body.participantId)) {
        errors.push("participantId must be a positive whole number");
    }
    return errors;
}

// ---------- Round ----------

// checks the body sent to POST /round
// index.js checks if the session exists and if the round overlaps
function validateRound(body) {
    const errors = [];

    if (!isObject(body)) {
        errors.push("Request body must be a JSON object");
        return errors;
    }

    if (!isPositiveInteger(body.sessionId)) {
        errors.push("sessionId must be a positive whole number");
    }
    if (!isNonNegativeInteger(body.score)) {
        errors.push("score must be a non-negative whole number");
    }

    const startIsValid = isNonNegativeInteger(body.startTime);
    const endIsValid = isNonNegativeInteger(body.endTime);
    if (!startIsValid) {
        errors.push("startTime must be a non-negative whole number");
    }
    if (!endIsValid) {
        errors.push("endTime must be a non-negative whole number");
    }
    // only compares the times if both are valid numbers
    if (startIsValid && endIsValid && body.endTime <= body.startTime) {
        errors.push("endTime must be after startTime");
    }
    return errors;
}

// checks if two rounds share any time
// ex: 100-200 and 150-250 overlap
// ending at 200 and starting at 200 is back-to-back, not an overlap
function roundsOverlap(roundA, roundB) {
    return roundA.startTime < roundB.endTime && roundB.startTime < roundA.endTime;
}

// ---------- Page ----------

// checks if the text is only digits like "0", "2", or "15"
// used for the page number since it comes in as text
function isAllDigits(text) {
    if (text === "") {
        return false;
    }
    for (const char of text) {
        if (char < "0" || char > "9") {
            return false;
        }
    }
    return true;
}

module.exports = {
    validateParticipant,
    validateSession,
    validateRound,
    roundsOverlap,
    isAllDigits
};
