# review

A local page for the user to review a batch of work, such as tickets, renders or episodes, and hand feedback back to the coding agent.

- `index.html` is the page. It's generic: don't put review content in it.
- `review.js` holds the content of one review as `window.REVIEW`. Replace it for each new review. Earlier reviews stay in git history.

## Running a review
1. Write `review.js`:
   ```js
   window.REVIEW = {
     id: 'ep02-draft',            // unique per review: names the saved ticks and the feedback file
     title: 'ULPT review: …',
     sub: 'One line on what is being reviewed.',
     repo: 'https://github.com/terencemui/ulpt',   // for issue and PR links (optional)
     global: ['Notes that apply to every item (HTML allowed)'],   // optional
     items: [{
       id: 'T15', title: '…',
       issue: 31, pr: 32,                             // optional links
       video: '../assets/sheet/sets/x.mp4',           // optional media, paths relative to review/
       sheet: '../assets/sheet/sets/x.sheet.jpg',     //   contact sheet
       image: '../…/still.png',                       //   a single still
       links: [['script.md', '../episodes/02-…/script.md']],   // optional extra links
       what: ['What changed, one bullet each (HTML allowed)'],
       notes: 'Anything left undone or worth a look (optional)',
     }],
   };
   ```
2. Check that every path exists, then open `review/index.html` in the browser.
3. The user ticks "Approved" and writes change requests per item. These save in the browser, keyed by `id`.
4. The user clicks **Save feedback**. It downloads `~/Downloads/ulpt-review-<id>.json` (the browser may add ` (1)` if that file already exists), and the agent reads it from there.
5. After fixes, update the item's `notes` with what changed (for example "Re-rendered after your feedback (PR #N): …") and ask the user to reload.
