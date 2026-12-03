
# Kim Lee | Interactive Résumé

[View the live résumé][https://kdlee7.github.io/interactive-resume/]

I customized this résumé site in VS Code to showcase my application support experience and demonstrate my HTML, CSS, JavaScript, and SQL skills.

## Try the SQL demo

Scroll to **Support ticket SQL demo**, select **Oldest open tickets**, and click **Show results**. The demo displays the SQL query and four matching fictional support tickets, sorted oldest first. The results were generated with SQLite and saved for the site to display.

## What I changed

I started with an AI-generated starter site and made these updates:

- Revised the HTML to reflect my work at DAS Health, including the monthly billing training sessions I led for clients.
- Used Chrome DevTools to inspect the skills cards, fix an invalid CSS margin value, and verify the updated spacing.
- Modified a SQL query to show open access tickets and added a new query for open tickets across all categories.
- Updated the JavaScript to show the selected scenario’s name and tested the message with one row and multiple rows.

## Run it locally

Open `index.html` in a browser. If you edit `support_queries.sql`, run `python build_demo.py` from the project folder to regenerate `query-results.js`, then refresh the page.
