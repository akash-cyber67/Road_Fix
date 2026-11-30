# RoadFix 🚧🛣️
 
RoadFix is a simple concept website that lets citizens report road problems such as potholes, cracks, water logging, and broken roads. Each report gets a unique ID that the reporter can use to track its progress.
 
This is a front-end only prototype built with HTML, CSS, and JavaScript. There is no backend or database. All data is stored in the browser's `localStorage`.
 
## Features
 
- **Sign up and log in:** Users create a profile with name, email, password, gender, phone number, and date of birth. Login checks the email and password against the stored profiles.
- **Report road damage:** Logged-in users can pick a problem type, enter the road location, write a description (up to 200 characters), and upload a photo (max 5 MB). The site generates a report ID such as `RF-1044`.
- **Track a report:** Enter a report ID to see its status and the stages it has passed through: Submitted, Under Review, Repair Planned, and Resolved.
- **Features page:** Describes how the proposed system can help a community.
## Pages
 
| File | Purpose |
|---|---|
| `index.html` | Home page with a short introduction and a 3-step guide |
| `signup.html` | Create a user profile |
| `login.html` | Log in to an existing profile |
| `report.html` | Submit a road damage report |
| `track.html` | Look up a report by ID and view its progress |
| `feature.html` | Overview of the proposed features |
| `style.css` | Shared styles for all pages |
| `script.js` | All form handling, validation, storage, and tracking logic |
 
## Getting Started
 
No installation or build step is needed.
 
1. Download or clone the project folder. Keep all files in the same folder.
2. Open `index.html` in any modern web browser.
3. Navigate using the header menu.
## Testing the Demo
 
The script adds a sample report when a page loads for the first time:
 
- **Report ID:** `RF-1043`
- **Status:** Under Review
- **Location:** Main Street, near City Park
Go to **Track Report** and enter `RF-1043` to see how tracking works.
 
To test the full flow:
 
1. Sign up at `signup.html`. Use a password of at least 8 characters and a 10-digit phone number.
2. Log in at `login.html`.
3. Submit a report at `report.html`. Note the report ID shown after submission.
4. Enter that ID at `track.html`. The new report will show the status **Submitted**.
## How It Works
 
- **Storage keys in `localStorage`:**
  - `roadfixUsers`: registered users, keyed by email
  - `roadfixCurrentUser`: the user who logged in most recently
  - `roadfixReports`: all reports, keyed by report ID
  - `roadfixCounter`: the last issued report number
- **Report IDs:** Start at `RF-1044` and increase by one for each new report.
- **Status stages:** Submitted → Under Review → Repair Planned → Resolved. The current stage is highlighted on the tracking page.
## Known Limitations
 
This is a concept prototype, not a production system.
 
- **Passwords are stored in plain text** in the browser. The code includes a comment noting this is for demo use only.
- **Data stays in one browser.** Reports and accounts do not sync across devices or users.
- **Photos are not saved.** Only the file name is stored with the report.
- **Pages are not protected.** Logging in does not restrict access to the report page.
- **No admin side.** There is no way yet for authorities to change a report's status, set priority, or assign a maintenance team. These are described on the Features page as planned functionality.
- **The helpline number** (1800-01800) is a placeholder and should be replaced with a real number.
## Possible Next Steps
 
- Build a backend and database to store users and reports securely
- Hash passwords and use proper session-based login
- Upload photos to a server or cloud storage
- Add an admin dashboard for updating status, setting priority, and assigning maintenance teams
- Show reports on a map using the entered location
- Send status notifications to reporters
## Project Structure
 
```
roadfix/
├── index.html
├── signup.html
├── login.html
├── report.html
├── track.html
├── feature.html
├── style.css
├── script.js
└── README.md
```
 
## License
 
Add a license here if you plan to share or publish the project.
 
