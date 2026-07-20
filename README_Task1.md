# InternGrow Secure URL Shortener with Analytics

## 📌 Overview

This project is **Task 1** of the InternGrow Backend Development Track. It is a backend system built with **Express.js** and **MongoDB** that allows:

- Shortening long URLs into unique short codes
- Redirecting short URLs to their original destination
- Tracking click analytics (timestamp, IP-based location, and device type) every time a shortened URL is accessed
- Viewing aggregated analytics for any shortened URL

---

## 🛠 Tech Stack

| Component        | Technology                     |
|-------------------|--------------------------------|
| Server            | Node.js + Express.js           |
| Database          | MongoDB Atlas (via Mongoose)   |
| Short Code        | nanoid                         |
| IP Geolocation    | geoip-lite                     |
| Device Detection  | express-useragent              |
| Config            | dotenv                         |

---

## 📂 Project Structure

```
InternGrow_URLShortener/
├── models/
│   ├── Url.js
│   └── Click.js
├── routers/
│   └── urlRouters.js
├── .env
├── server.js
├── package.json
```

---

## ⚙️ Setup Instructions

### 1. Open the Project Folder

```powershell
cd "InternGrow_URLShortener"
```

### 2. Install Dependencies

```powershell
npm install express mongoose nanoid dotenv geoip-lite express-useragent
```

### 3. Configure Environment Variables

Create a `.env` file in the root folder:

```env
MONGO_URI="mongodb+srv://<username>:<password>@<cluster-url>/urlshortener"
PORT=5000
```

### 4. Run the Server

```powershell
node server.js
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

---

## 📡 API Endpoints

### 1. Shorten a URL
```
POST /shorten
Content-Type: application/json

{
  "originalUrl": "https://example.com/very/long/url"
}
```
**Response:**
```json
{
  "shortUrl": "http://localhost:5000/aB3xY9k"
}
```

### 2. Redirect + Track Click
```
GET /:shortCode
```
Redirects to the original URL and logs the click (IP, location, device type, timestamp) in the background.

### 3. View Analytics for a Short URL
```
GET /analytics/:shortCode
```
**Response:**
```json
{
  "totalClicks": 5,
  "details": [ ... ]
}
```

---

## 🧪 Testing Commands Used (PowerShell)

> Note: Use **Windows PowerShell**, not Command Prompt (CMD) — `Invoke-RestMethod` is a PowerShell-only cmdlet.

**Shorten a URL:**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/shorten" -Method Post -ContentType "application/json" -Body '{"originalUrl":"https://google.com"}'
```

**Check Analytics:**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/analytics/<shortCode>" -Method Get
```

**Test Redirect (open in browser):**
```
http://localhost:5000/<shortCode>
```

---

## 🐞 Errors Faced & Solutions

| # | Error | Root Cause | Solution |
|---|-------|-----------|----------|
| 1 | `Cannot find module 'express'` | Dependencies not installed in the project folder | Run `npm install express mongoose nanoid dotenv geoip-lite express-useragent` inside the project directory |
| 2 | `'added' is not recognized as a name of a cmdlet...` | Example `npm install` output text was mistakenly typed as a command in the terminal | Only run the actual `npm install ...` command; ignore sample/expected output shown in explanations |
| 3 | `Cannot find module './routes/urlRoutes'` | The `require()` path in `server.js` didn't match the actual folder/file name on disk (folder was named `routers`/`router`, not `routes`) | Update the `require()` path in `server.js` to exactly match the real folder and file name (verified using `dir` command) |
| 4 | Same "Cannot find module" error persisted after edits | Changes were not actually saved to `server.js`, or edits were made to the wrong file | Re-open `server.js`, verify content with `type server.js`, and ensure the file is saved (no unsaved-change indicator) before re-running |
| 5 | `Cannot find module './routers/urlRouter'` | Actual file name was `urlRouters.js` (with an "s") but the code referenced `urlRouter` (without the "s") | Confirmed exact file name using `dir routers`, then corrected the `require()` path in `server.js` to match exactly |
| 6 | Password shared in plain text during setup | MongoDB connection string with credentials was pasted directly in chat | Recommended resetting the database user password in MongoDB Atlas (Database Access) as a security best practice |

---

## 📝 Notes

- `.env` should **never** be pushed to GitHub. Add it to `.gitignore`:
  ```
  node_modules/
  .env
  ```
- Always double-check folder and file names with `dir` before writing `require()` paths — Windows file names are case-insensitive when running, but must still match exactly in spelling.
- Restart the server (`Ctrl+C` then `node server.js`) after any code or `.env` changes.
- If MongoDB connection fails, check **MongoDB Atlas → Network Access** and ensure your current IP (or `0.0.0.0/0` for testing) is whitelisted.

---

## ✅ Submission Checklist

- [x] URL shortening endpoint working
- [x] Redirect endpoint working
- [x] Click analytics (IP, location, device type) being recorded
- [x] Analytics viewing endpoint working
- [ ] Push code to GitHub (`InternGrow_URLShortener`)
- [ ] Record video walkthrough and post to LinkedIn with `@InternGrow` tag
- [ ] Submit via official Submission Form on WhatsApp group

---

**Contact:** interngrow.official@gmail.com
