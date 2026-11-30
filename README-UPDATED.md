# SkillKwiz website update

## Changes made
- Reworked the responsive fixed header so the SkillKwiz logo mark and wordmark remain visible together.
- Replaced the oversized overlapping home hero with a responsive hero layout and a real poster image.
- Kept the four SkillKwiz carousel slides, improved sizing and transitions, and made the auto-advance timer stable.
- Added a real video player to the home page using the supplied `about_video.mp4` and `about_video.png` thumbnail.
- Replaced the old Skill Assessment Library graphic with a light, icon-based panel.
- Added Sign In / Sign Up switching and a visible Thank You dialog (demo-only; no backend submission).
- Connected View Report and sample-report links to a downloadable dummy PDF.
- Reduced excessive vertical spacing in the home feature area.

## Important demo notes
- Signup/sign-in currently demonstrate the UI only. They do not create accounts or authenticate users. Connect the form to your backend/API before production.
- The report is a dummy sample PDF, not a real candidate report.
- The home page carousel contains four supplied image slides and advances automatically every five seconds.

## Terminal commands

### Windows PowerShell / Command Prompt
```bash
# 1. Extract the ZIP, then change into the extracted project folder
cd path\\to\\SkillKwiz_Updated_Project

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```
Open http://localhost:3000 in your browser.

### Production build
```bash
npm run build
npm start
```

### Optional clean reinstall (Windows PowerShell)
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
npm run dev
```

## Screenshot / QA procedure
1. Run `npm run dev` and open `http://localhost:3000`.
2. Capture the desktop home page at 1366x768 and the mobile layout at 390x844.
3. Verify the logo and wordmark are visible in the header at both sizes.
4. Wait through the carousel and confirm all four slides appear; test previous/next and indicator buttons.
5. Play the home page video and verify the supplied thumbnail appears before playback.
6. Switch between Sign In and Sign Up; submit the demo form and verify the Thank You dialog appears.
7. Click **Download Sample Report** and **View Report**; verify the sample PDF downloads.
8. Repeat the video check on `/about` and inspect `/services` and `/blog` for layout regressions.
9. Capture final screenshots after the checks and include viewport size and browser name in the screenshot filenames.
