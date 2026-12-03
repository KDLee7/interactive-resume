# Kim Lee résumé website

Extract the ZIP, open the `kim-lee-resume` folder in VS Code, and double-click `index.html` in File Explorer to view it in your browser. Refresh the browser after saving a change.

| File | What to edit |
| --- | --- |
| index.html | Résumé text, experience, skills, and education |
| styles.css | Colors, typography, spacing, and print layout |
| app.js | SQL demo interactions and print behavior |
| support_queries.sql | Sample tickets and SQLite queries |
| build_demo.py | Exports SQLite query results for the browser |
| query-results.js | Generated data used by the demo |

To practice SQL, change a query under a `-- demo:` line. Keep one SELECT per demo. In the VS Code terminal, run `py build_demo.py` on Windows or `python3 build_demo.py` on macOS or Linux, then refresh the page. Python is only needed to regenerate results. The page displays precomputed SQLite output and opens offline.

Review the résumé wording and add a contact link you want to share before publishing. Select **Print résumé** to print or save a PDF through your browser.
