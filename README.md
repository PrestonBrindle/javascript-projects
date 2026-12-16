# JavaScript Workbench

Three browser tools: persistent task queue, text analyzer, and focus timer. Built as a dependency-free HTML/CSS/JavaScript demo.

## Run
Open index.html in a modern browser or serve using `python -m http.server 8000`.

## Architecture
- Task records use local storage; DOM nodes render user text safely.
- Text analysis counts whitespace-separated words and Unicode code points, with a 200-word/minute estimate.
- Timer uses an absolute deadline rather than decrementing a counter, reducing drift on background tabs.

## Manual checks
- Add two tasks, mark one complete, reload, and clear completed.
- Empty text should return 0; "hello world" should return 2 words, 11 characters, 1 minute.
- Run a one-minute timer, pause, resume, and reset. Verify completion and background-tab timing.
- Check mobile layout and keyboard focus.

## Limitations
Local-only data, no account synchronization, approximate reading time, timer notifications require an open page. AI-assisted portfolio demonstration; browser testing pending. Enable GitHub Pages from main / root to deploy.

## Automated checks

Run `node --test tests.mjs` with Node.js 20 or newer. The suite checks source structure, JavaScript syntax, and selected logic or mocked interactions. The assertions were verified against the committed source in a JavaScript harness; the Node CLI and real-browser checks have not been run here. These are not end-to-end tests.
