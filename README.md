# JobTrail

A job application tracker that runs in the browser. Keep every application in one place, move it through stages, and never forget to follow up. Built with plain HTML, CSS and JavaScript.

**Live demo:** https://archita-999.github.io/jobtrail/

![JobTrail on desktop](assets/Desktop.png)

<p>
  <img src="assets/Mobile.png" alt="JobTrail on a phone" width="260">
  <img src="assets/Empty.png" alt="JobTrail empty state with a Load sample data button" width="420">
</p>

## Why I built it

While applying for internships I needed one place to see where I had applied and what happened next. JobTrail is a simple tool for that. It needs no login and no server, it works on a phone, and the data stays private in your browser.

## Features

- Add an application with company, role, status, date, job link and notes
- Five statuses: Saved, Applied, Interview, Offer and Rejected, shown as coloured badges with text
- Live counts for Total, Applied, Interviews and Offers
- Edit and delete applications, with a confirmation before deleting
- Change the status directly on a card
- Search by company or role, filter by status, and sort by newest or oldest
- Follow-up reminder for applications that have been Applied for 7 days or more
- Load sample data (fictional companies) so a visitor can try the app in one click
- Export your data to a JSON file and import it back, with validation
- Data is saved in the browser with localStorage
- Responsive layout, tested at 360px width

## Built with

- HTML5 (semantic tags, labelled form fields)
- CSS3 (variables, Grid, Flexbox, media query)
- JavaScript (DOM, events, array methods, Date, JSON, Blob, FileReader, localStorage)
- Hosted on GitHub Pages

## Quality

- Lighthouse on the live site (mobile): Performance 99, Accessibility 95, Best Practices 100, SEO 100
- Manual testing: 10 tests (search, filter, no results, sort, edit and status change under a filter, date limit, refresh, empty state, 360px layout). All passed.
- Accessibility: labels on every field, aria-labels on Edit and Delete buttons, an aria-live result line, visible keyboard focus, and status shown as text as well as colour

## How it works

All applications are kept in one array. Each change saves the array to localStorage and draws the list again from the data. Search, filter and sort use `filter()` and `sort()` to create the list that is shown. Imported files are checked before they replace any data.

## Run it locally

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**, or open the file in a browser.

## What I learned

- Keeping one source of truth (an array) and drawing the screen from it
- Handling forms, events and validation
- Using `filter()`, `sort()`, `find()` and `map()` on real data
- Saving data with localStorage, and why it is separate for each address
- Reading and writing files in the browser with Blob and FileReader
- Not trusting outside data: checking an imported file before using it
- Finding bugs with the console, DevTools and Lighthouse

## Known limitations

- Data lives in one browser on one device, so use Export for a backup
- No login or sync between devices
- Reminders are a note on the card, not a notification

## Ideas for next

- Rebuild in React
- Chart of applications by status
- Dark mode
- Backend with login so data can sync

## Author

Archita Patel, MSc IT student. [GitHub](https://github.com/Archita-999)
