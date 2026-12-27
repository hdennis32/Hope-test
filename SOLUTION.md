# Flow in the Field — Solution Write-up

## How to run

```bash
npm install     # installs dependencies
npm start       # prints "Local server is listening on port 3000"
```

The server runs at `http://localhost:3000`. To test it, follow [MANUAL_TESTING.md](MANUAL_TESTING.md). It has 58 test cases, each with a `curl` command (Postman works too) and the status and response you should get back.

## Endpoints

| Method | Path | Success | Errors |
| --- | --- | --- | --- |
| POST | `/participant` | `201` + the saved participant | `400` bad data |
| POST | `/session` | `201` + the saved session | `400` bad data, `404` participant doesn't exist |
| POST | `/round` | `201` + the saved round | `400` bad data, `404` session doesn't exist, `409` overlaps another round in the session |
| GET | `/participant/profiles/:page` | `200` + up to 5 profiles | `400` page isn't a whole number 0 or above |

Errors come back as `{ "errors": [...] }`. If a request has more than one problem, every problem is listed, so they can all be fixed at once. Broken JSON gets a `400`, and an unknown URL gets a `404`.

## Project structure

```
index.js          starts the server and has all the endpoints
data.js           stores participants, sessions, and rounds in memory
validation.js     checks if the data sent to each endpoint is valid
profiles.js       builds the participant profiles and splits them into pages
MANUAL_TESTING.md every test case, to check by hand
```

## How I designed it

**Each file has one job.** The endpoints in `index.js` stay short: check the data, check that any linked id exists, save, then send a response. The checking, saving, and stats each live in their own file, kind of like separate classes in Java or modules in Python.

**Storing data in memory.** There's no database, so `data.js` keeps three arrays (participants, sessions, and rounds) plus a counter for the next id of each. Ids start at 1 and only go up when something actually gets saved, so a rejected request doesn't skip an id. New items always go on the end of the array, so participants are already in id order, which pagination uses.

**Keeping everything linked.** Creating a session also adds its id to the participant's `sessions`. Creating a round adds it to its session's `rounds` and updates the session's `startTime` and `endTime`. All of that happens in `data.js`, so the data stays in sync.

**Session times.** A session starts at its earliest round and ends at its latest round. Rounds can be sent in any order, so every new round checks whether it starts earlier or ends later than the session. Before any rounds are played, both times are `null`.

**The server picks the ids.** The endpoints only read the fields a client is supposed to send (like `name`, `age`, and `language`). Things like `participantId` and `sessions` are always set by the server.

### Validation rules

- **name**: a non-empty string with no spaces at the start or end, and every word starting with a capital letter. Only the first letter of each word is checked, so names like "McDonald" still work. Two spaces in a row aren't allowed.
- **age**: a whole number, 0 or above. Decimals like `3.5` and strings like `"3"` are rejected.
- **language**: has to be exactly `German`, `Japanese`, or `Turkish`, so `german` or `" German"` are rejected.
- **participantId / sessionId**: a whole number, 1 or above, that points to something that exists. A bad format gets `400`, and an id that doesn't exist gets `404`.
- **score, startTime, endTime**: whole numbers, 0 or above, and `endTime` has to be after `startTime`.
- **Overlapping rounds**: two rounds overlap if they share any time. If one round ends at 200 and the next starts at 200, that's back-to-back and is allowed. Only rounds in the same session get compared. An overlap gets `409 Conflict`, because the data itself is fine but it clashes with what's already saved.

### Profiles

- `numberOfSessions` and `avgSessionDuration` only count sessions with at least one round, like the instructions say.
- `numberOfRounds` and `avgRoundScore` cover every round in those sessions.
- `fastestRound` is the round with the shortest `endTime - startTime`. If two rounds tie, the lower `roundId` wins.
- If a participant has no rounds, `avgRoundScore`, `avgSessionDuration`, and `fastestRound` are `null`.
- Averages are rounded to 2 decimal places.

### Pagination

Each page has 5 profiles, in order of `participantId`. Page 1 is participants 1–5, page 2 is 6–10, and so on. The instructions say the page is a non-negative number, so page `0` is allowed and returns an empty list, and so does any page past the end. The page has to be plain digits, so things like `-1`, `1.5`, `abc`, or `1e1` get a `400`.

## Problems I ran into

- **Parts of the instructions could be read more than one way.** I had to decide what counts as "Capitalized", whether back-to-back rounds overlap, which status code to use for a missing id or an overlap, and what page `0` should return. I picked a rule for each, wrote it down above, and added a test case for it in `MANUAL_TESTING.md`.
- **Keeping linked data in sync.** Adding a session or round has to update more than one thing. Doing all of those updates in `data.js` made it easier to get right.
- **JavaScript is loose with types.** JavaScript will treat `"3"` like `3` in some places, so I checked types strictly with `Number.isInteger` to keep bad data from being saved. The page number comes in as text, so I check it's only digits before turning it into a number. My first version used `Number()`, which turns `"1e1"` into 10, and my manual tests caught it.

## Time spent

_TODO: fill in your own estimate (e.g. "about 3 hours")._

## Feedback and feature ideas

_TODO: personalize._ Some ideas:
- **GET endpoints for single records** (`/participant/:id`, `/session/:id`, `/round/:id`). These would also make manual testing easier.
- **A real database**, so data isn't lost when the server restarts. All the storage is in `data.js`, so only that file would need to change.
- **More pagination info**, like returning `{ page, totalPages, profiles }` so a client knows when to stop.
- **Stats by language**, like average score and session length for German vs Japanese vs Turkish, to compare flow across languages.
