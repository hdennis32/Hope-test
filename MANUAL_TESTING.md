# Manual Testing Checklist

These are the tests for the server. Each one is a request you send by hand, along with the status and response you should get back.

**Total cases: 58**

## How to use this

1. Start the server: `npm start`
2. Open a **second** terminal and paste each `curl` command, in order.
3. Compare the status line (e.g. `HTTP/1.1 201 Created`) and the JSON with the expected result, then tick the box.

`-i` makes curl print the status line. To use **Postman** instead: pick the method, use the URL from the command, and under **Body → raw → JSON** paste the part between the single quotes after `-d`.

> **Windows:** these commands are written for Mac/Linux or **Git Bash**. In PowerShell, use `curl.exe` and swap the quotes, or use Postman.

## 1. POST /participant

Start with a **fresh server** (`npm start`). Ids depend on order, so run these in order.

### 1.1 Valid participant (Nami)

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "age": 3, "language": "German"}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "participantId": 1,
  "name": "Nami",
  "age": 3,
  "language": "German",
  "sessions": []
}
```

> Ids start at 1 and `sessions` starts empty.

- [ ] Pass

### 1.2 Second valid participant (Ryan)

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Ryan", "age": 5, "language": "Turkish"}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "participantId": 2,
  "name": "Ryan",
  "age": 5,
  "language": "Turkish",
  "sessions": []
}
```

> Id goes up to 2.

- [ ] Pass

### 1.3 Multi-word name and age 0

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Bill Cypher", "age": 0, "language": "Japanese"}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "participantId": 3,
  "name": "Bill Cypher",
  "age": 0,
  "language": "Japanese",
  "sessions": []
}
```

- [ ] Pass

### 1.4 Extra fields are ignored

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "age": 3, "language": "German", "participantId": 99, "sessions": [1]}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "participantId": 4,
  "name": "Nami",
  "age": 3,
  "language": "German",
  "sessions": []
}
```

> The server picks the id (4, not 99) and `sessions` is still empty.

- [ ] Pass

### 1.5 Rejects: Name with leading whitespace

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": " Nami", "age": 3, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "name must have no leading/trailing whitespace and each word Capitalized"
  ]
}
```

- [ ] Pass

### 1.6 Rejects: Name with trailing whitespace

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami ", "age": 3, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "name must have no leading/trailing whitespace and each word Capitalized"
  ]
}
```

- [ ] Pass

### 1.7 Rejects: Name with a lowercase word

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Bill cypher", "age": 3, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "name must have no leading/trailing whitespace and each word Capitalized"
  ]
}
```

- [ ] Pass

### 1.8 Rejects: All-lowercase name

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "nami", "age": 3, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "name must have no leading/trailing whitespace and each word Capitalized"
  ]
}
```

- [ ] Pass

### 1.9 Rejects: Name with a double space

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Bill  Cypher", "age": 3, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "name must have no leading/trailing whitespace and each word Capitalized"
  ]
}
```

- [ ] Pass

### 1.10 Rejects: Empty name

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "", "age": 3, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "name must have no leading/trailing whitespace and each word Capitalized"
  ]
}
```

- [ ] Pass

### 1.11 Rejects: Missing name

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"age": 3, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "name must have no leading/trailing whitespace and each word Capitalized"
  ]
}
```

- [ ] Pass

### 1.12 Rejects: Negative age

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "age": -1, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "age must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 1.13 Rejects: Age as a string

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "age": "3", "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "age must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 1.14 Rejects: Decimal age

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "age": 3.5, "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "age must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 1.15 Rejects: Missing age

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "language": "German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "age must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 1.16 Rejects: Unsupported language

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "age": 3, "language": "French"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "language must be one of German, Japanese, Turkish"
  ]
}
```

- [ ] Pass

### 1.17 Rejects: Language with whitespace

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "age": 3, "language": " German"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "language must be one of German, Japanese, Turkish"
  ]
}
```

- [ ] Pass

### 1.18 Rejects: Lowercase language

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Nami", "age": 3, "language": "german"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "language must be one of German, Japanese, Turkish"
  ]
}
```

- [ ] Pass

### 1.19 Rejects: Body is an array, not an object

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '[{"name": "Nami", "age": 3, "language": "German"}]'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "Request body must be a JSON object"
  ]
}
```

- [ ] Pass

### 1.20 Several problems at once are all listed

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "nami", "age": -1, "language": "French"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "name must have no leading/trailing whitespace and each word Capitalized",
    "age must be a non-negative whole number",
    "language must be one of German, Japanese, Turkish"
  ]
}
```

> All three problems come back together, so they can be fixed at once.

- [ ] Pass

### 1.21 Rejected requests don't use up ids

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name": "Ryan", "age": 5, "language": "Turkish"}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "participantId": 5,
  "name": "Ryan",
  "age": 5,
  "language": "Turkish",
  "sessions": []
}
```

> After all those rejections the next id is still 5.

- [ ] Pass

### 1.22 Broken JSON

```bash
curl -i -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name":'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "Request body must be valid JSON"
  ]
}
```

- [ ] Pass


## 2. POST /session

Continue on the same server (participants 1–5 exist).

### 2.1 Valid session for participant 1

```bash
curl -i -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId": 1}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "sessionId": 1,
  "participantId": 1,
  "rounds": [],
  "startTime": null,
  "endTime": null
}
```

> `rounds` is empty and `startTime`/`endTime` are null.

- [ ] Pass

### 2.2 Second session for participant 1

```bash
curl -i -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId": 1}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "sessionId": 2,
  "participantId": 1,
  "rounds": [],
  "startTime": null,
  "endTime": null
}
```

> Participant 1 now has sessions [1, 2]. There is no GET endpoint for a single participant, so you can see this in section 4 (`numberOfSessions`).

- [ ] Pass

### 2.3 Participant that doesn't exist

```bash
curl -i -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId": 99}'
```

**Expected status:** `404`  
**Expected response:**
```json
{
  "errors": [
    "participant 99 does not exist"
  ]
}
```

- [ ] Pass

### 2.4 Rejects: Empty body

```bash
curl -i -X POST localhost:3000/session -H "Content-Type: application/json" -d '{}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "participantId must be a positive whole number"
  ]
}
```

- [ ] Pass

### 2.5 Rejects: participantId as a string

```bash
curl -i -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId": "1"}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "participantId must be a positive whole number"
  ]
}
```

- [ ] Pass

### 2.6 Rejects: participantId of 0

```bash
curl -i -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId": 0}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "participantId must be a positive whole number"
  ]
}
```

- [ ] Pass

### 2.7 Rejects: Decimal participantId

```bash
curl -i -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId": 1.5}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "participantId must be a positive whole number"
  ]
}
```

- [ ] Pass


## 3. POST /round

Continue on the same server (sessions 1 and 2 exist). First make one more session for the overlap tests:

```bash
curl -i -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId": 2}'
```

That makes session 3.

### 3.1 Valid round (example from the instructions)

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 1, "score": 8, "startTime": 1650328643, "endTime": 1650328659}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "roundId": 1,
  "sessionId": 1,
  "score": 8,
  "startTime": 1650328643,
  "endTime": 1650328659
}
```

- [ ] Pass

### 3.2 Round in session 3 from 100 to 200

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 3, "score": 5, "startTime": 100, "endTime": 200}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "roundId": 2,
  "sessionId": 3,
  "score": 5,
  "startTime": 100,
  "endTime": 200
}
```

- [ ] Pass

### 3.3 Back-to-back round (starts exactly when the last one ends)

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 3, "score": 5, "startTime": 200, "endTime": 300}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "roundId": 3,
  "sessionId": 3,
  "score": 5,
  "startTime": 200,
  "endTime": 300
}
```

> Allowed: sharing the boundary second isn't an overlap.

- [ ] Pass

### 3.4 Rejects a round that overlaps the start (vs 100–200)

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 3, "score": 5, "startTime": 50, "endTime": 150}'
```

**Expected status:** `409`  
**Expected response:**
```json
{
  "errors": [
    "round overlaps with round 2"
  ]
}
```

- [ ] Pass

### 3.5 Rejects a round that overlaps the end (vs 100–200)

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 3, "score": 5, "startTime": 150, "endTime": 250}'
```

**Expected status:** `409`  
**Expected response:**
```json
{
  "errors": [
    "round overlaps with round 2"
  ]
}
```

- [ ] Pass

### 3.6 Rejects a round that is inside it (vs 100–200)

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 3, "score": 5, "startTime": 120, "endTime": 180}'
```

**Expected status:** `409`  
**Expected response:**
```json
{
  "errors": [
    "round overlaps with round 2"
  ]
}
```

- [ ] Pass

### 3.7 Rejects a round that covers it (vs 100–200)

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 3, "score": 5, "startTime": 50, "endTime": 250}'
```

**Expected status:** `409`  
**Expected response:**
```json
{
  "errors": [
    "round overlaps with round 2"
  ]
}
```

- [ ] Pass

### 3.8 Rejects a round that is the exact same time (vs 100–200)

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 3, "score": 5, "startTime": 100, "endTime": 200}'
```

**Expected status:** `409`  
**Expected response:**
```json
{
  "errors": [
    "round overlaps with round 2"
  ]
}
```

- [ ] Pass

### 3.9 Same times are fine in a different session

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 2, "score": 5, "startTime": 100, "endTime": 200}'
```

**Expected status:** `201`  
**Expected response:**
```json
{
  "roundId": 4,
  "sessionId": 2,
  "score": 5,
  "startTime": 100,
  "endTime": 200
}
```

> Overlap is only checked within one session.

- [ ] Pass

### 3.10 Session that doesn't exist

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 99, "score": 8, "startTime": 1650328643, "endTime": 1650328659}'
```

**Expected status:** `404`  
**Expected response:**
```json
{
  "errors": [
    "session 99 does not exist"
  ]
}
```

- [ ] Pass

### 3.11 Rejects: Negative score

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 1, "score": -1, "startTime": 1650328643, "endTime": 1650328659}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "score must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 3.12 Rejects: Decimal score

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 1, "score": 1.5, "startTime": 1650328643, "endTime": 1650328659}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "score must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 3.13 Rejects: Score as a string

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 1, "score": "8", "startTime": 1650328643, "endTime": 1650328659}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "score must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 3.14 Rejects: Negative startTime

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 1, "score": 8, "startTime": -1, "endTime": 1650328659}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "startTime must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 3.15 Rejects: Decimal endTime

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 1, "score": 8, "startTime": 1650328643, "endTime": 1650328659.5}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "endTime must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 3.16 Rejects: endTime equal to startTime

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 1, "score": 8, "startTime": 1650328643, "endTime": 1650328643}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "endTime must be after startTime"
  ]
}
```

- [ ] Pass

### 3.17 Rejects: endTime before startTime

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId": 1, "score": 8, "startTime": 1650328643, "endTime": 1650328600}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "endTime must be after startTime"
  ]
}
```

- [ ] Pass

### 3.18 Rejects: Missing sessionId

```bash
curl -i -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"score": 8, "startTime": 1650328643, "endTime": 1650328659}'
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "sessionId must be a positive whole number"
  ]
}
```

- [ ] Pass


## 4. GET /participant/profiles/:page

**Restart the server** (Ctrl+C, then `npm start`) so the numbers below are easy to check. Then run this setup:

```bash
# Participant 1 (Nami): 3 sessions
curl -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name":"Nami","age":3,"language":"German"}'
curl -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId":1}'
curl -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId":1}'
curl -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId":1}'
# Session 1 gets rounds 1 and 2, session 2 gets round 3, session 3 gets nothing
curl -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId":1,"score":8,"startTime":0,"endTime":10}'
curl -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId":1,"score":5,"startTime":20,"endTime":25}'
curl -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId":2,"score":4,"startTime":100,"endTime":105}'

# Participant 2 (Ryan): one session, no rounds
curl -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name":"Ryan","age":5,"language":"Turkish"}'
curl -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId":2}'

# Participant 3 (Bill Cypher): one session (id 5), rounds sent out of order
curl -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name":"Bill Cypher","age":5,"language":"Japanese"}'
curl -X POST localhost:3000/session -H "Content-Type: application/json" -d '{"participantId":3}'
curl -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId":5,"score":9,"startTime":200,"endTime":300}'
curl -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId":5,"score":6,"startTime":100,"endTime":150}'
curl -X POST localhost:3000/round -H "Content-Type: application/json" -d '{"sessionId":5,"score":7,"startTime":400,"endTime":500}'

# Participants 4 to 12, so there are 3 pages
for i in 4 5 6 7 8 9 10 11 12; do
  curl -X POST localhost:3000/participant -H "Content-Type: application/json" -d '{"name":"Ryan","age":5,"language":"Turkish"}'
done
```

**How to check the numbers yourself:**
- **Nami:** `numberOfSessions` is 2, because session 3 has no rounds and doesn't count. `numberOfRounds` is 3. `avgRoundScore` = (8 + 5 + 4) / 3 = 5.67. Session 1 runs from 0 to 25, so it lasts 25, and session 2 runs from 100 to 105, so it lasts 5. That makes `avgSessionDuration` = (25 + 5) / 2 = 15. Rounds 2 and 3 tie for fastest at 5 seconds, so the lower id, round 2, wins.
- **Ryan:** has no rounds, so the stats are 0 and `null`.
- **Bill Cypher:** the rounds were sent out of order, but the session still runs from 100 (earliest start) to 500 (latest end), so `avgSessionDuration` is 400. The fastest round is 100–150, a duration of 50.

### 4.1 Page 1: participants 1–5 with stats

```bash
curl -i localhost:3000/participant/profiles/1
```

**Expected status:** `200`  
**Expected response:**
```json
[
  {
    "participantId": 1,
    "name": "Nami",
    "age": 3,
    "language": "German",
    "numberOfSessions": 2,
    "numberOfRounds": 3,
    "avgRoundScore": 5.67,
    "avgSessionDuration": 15,
    "fastestRound": {
      "roundId": 2,
      "duration": 5
    }
  },
  {
    "participantId": 2,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  },
  {
    "participantId": 3,
    "name": "Bill Cypher",
    "age": 5,
    "language": "Japanese",
    "numberOfSessions": 1,
    "numberOfRounds": 3,
    "avgRoundScore": 7.33,
    "avgSessionDuration": 400,
    "fastestRound": {
      "roundId": 5,
      "duration": 50
    }
  },
  {
    "participantId": 4,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  },
  {
    "participantId": 5,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  }
]
```

- [ ] Pass

### 4.2 Page 2: participants 6–10

```bash
curl -i localhost:3000/participant/profiles/2
```

**Expected status:** `200`  
**Expected response:**
```json
[
  {
    "participantId": 6,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  },
  {
    "participantId": 7,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  },
  {
    "participantId": 8,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  },
  {
    "participantId": 9,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  },
  {
    "participantId": 10,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  }
]
```

- [ ] Pass

### 4.3 Page 3: only 11 and 12 are left

```bash
curl -i localhost:3000/participant/profiles/3
```

**Expected status:** `200`  
**Expected response:**
```json
[
  {
    "participantId": 11,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  },
  {
    "participantId": 12,
    "name": "Ryan",
    "age": 5,
    "language": "Turkish",
    "numberOfSessions": 0,
    "numberOfRounds": 0,
    "avgRoundScore": null,
    "avgSessionDuration": null,
    "fastestRound": null
  }
]
```

- [ ] Pass

### 4.4 Page 4: past the end

```bash
curl -i localhost:3000/participant/profiles/4
```

**Expected status:** `200`  
**Expected response:**
```json
[]
```

- [ ] Pass

### 4.5 Page 0: empty

```bash
curl -i localhost:3000/participant/profiles/0
```

**Expected status:** `200`  
**Expected response:**
```json
[]
```

> 0 is allowed ("nonnegative"), but there's nothing before page 1.

- [ ] Pass

### 4.6 Rejects page `-1`

```bash
curl -i localhost:3000/participant/profiles/-1
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "page must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 4.7 Rejects page `abc`

```bash
curl -i localhost:3000/participant/profiles/abc
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "page must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 4.8 Rejects page `1.5`

```bash
curl -i localhost:3000/participant/profiles/1.5
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "page must be a non-negative whole number"
  ]
}
```

- [ ] Pass

### 4.9 Rejects page `1e1`

```bash
curl -i localhost:3000/participant/profiles/1e1
```

**Expected status:** `400`  
**Expected response:**
```json
{
  "errors": [
    "page must be a non-negative whole number"
  ]
}
```

- [ ] Pass


## 5. Other checks

### 5.1 Sample GET /foo from the starter code

```bash
curl -i localhost:3000/foo
```

**Expected status:** `200`  
**Expected response:**
```json
bar
```

- [ ] Pass

### 5.2 Unknown route

```bash
curl -i localhost:3000/nope
```

**Expected status:** `404`  
**Expected response:**
```json
{
  "errors": [
    "Not found"
  ]
}
```

- [ ] Pass
