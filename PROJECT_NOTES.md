# Physics Helper: project notes

## What the app is for
A study companion for physics class. Students look up the key formula for each topic and test themselves with a practice question.

## Main screens
- **Home** (`/`): title, short intro, and a button to browse topics.
- **Topics** (`/#/topics`): five topic cards (Motion, Forces, Energy, Waves, Electricity). Each shows the idea, the formula, a practice question and a "Show answer" button.

- **Dashboard** (`/#/dashboard`): four summary tiles, a bar chart of questions answered per day, and progress bars by topic. All numbers are fake sample values written into the page; nothing is saved.

## API endpoints
None yet. The app uses only built-in content.

## Saving
Nothing is saved. The "Show answer" toggle lives only in the page's state and resets on reload. If saving is added after upgrading, the toggle is the only interactive state to consider.

## Decisions
- First version built from the single prompt "phisics class": a study helper with five starter topics. Topics, formulas and questions can be changed or extended on request.
