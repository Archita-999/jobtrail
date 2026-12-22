Day 1: Hi, Today is day 1 of JobTrail that keeps all record of job applications. I designed basic layout and checked it with different colors.    

Day 2: I added JavaScript to make the form work. Applications are saved in localStorage. I had a misplaced brace, which I fixed.

Day 3: I added delete (with a confirmation popup), a status dropdown on each card, and an edit mode that reuses the same form. A missing closing brace put my functions inside another function, so Edit did not work until I fixed it. I also learned that after a page refresh the cards will not appear unless renderApplications() is called when the page loads.

Day 4: I added search, a status filter and sorting (newest and oldest first) to JobTrail. I used filter() to keep only the matching applications and sort() to order them. I got a TypeError because I wrote toLowerCase without (), so I learned that a function must be called with brackets. I also learned that filter() makes a new list, but the objects inside it are the same ones, so changing a card still changes the saved data. I blocked future dates in the date picker.

Day 5: I added a follow-up reminder that counts the days since an application was sent, a "Load sample data" button for visitors, and export and import with a JSON file. I used Blob to download the backup and FileReader to read it. I tested a backup with a wrong status ("Done") and the app rejected it. I learned not to trust data that comes from outside, so I check it before using it.

