# Playwright Piano Automation — Play “Golden” (K‑pop)

This project automates the **Musicca Piano** site using **Playwright with TypeScript**. It simulates playing a song (like *Golden*) by pressing the correct piano keys either by selectors or keyboard shortcuts.

---

## 🎯 Project Overview

The test navigates to [https://www.musicca.com/piano](https://www.musicca.com/piano), identifies piano keys dynamically, and plays notes defined in `notes/golden.json`. It is designed with flexibility to handle future site UI updates and can be extended using the **Page Object Model (POM)** pattern.

---

## 🏗️ Project Structure

```
playwright-piano-golden/
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── README.md
├── notes/
│   └── golden.json             # Note sequence for the song
├── src/
│   └── utils/
│       ├── findKey.ts          # DOM heuristics to locate piano keys
│       └── playNote.ts         # Executes note playback logic
└── tests/
    └── play_golden.spec.ts     # Main test file to play the song
```

If implementing Page Object Model:

```
├── src/
│   ├── pages/
│   │   └── PianoPage.ts        # Encapsulates piano interactions
│   ├── utils/
│   └── base/
│       └── BasePage.ts         # Common page actions (navigation, waits)
```

---

## ⚙️ Setup Instructions

### 1️⃣ Install dependencies

```bash
npm install
npm run install:playwright
```

### 2️⃣ Run tests

To watch the piano being played:

```bash
npm run test:headed
```

Run headless (no UI):

```bash
npm test
```

---

## 🎵 Editing the Song Sequence

The song data is stored in `notes/golden.json` as an array of note objects:

```json
[
  { "note": "G4", "duration": 0.25 },
  { "note": "E4", "duration": 0.25 },
  { "note": "D4", "duration": 0.5 },
  { "note": "REST", "duration": 0.1 }
]
```

* `note`: represents the piano key (like C4, D#4, G5)
* `duration`: delay in seconds before playing the next note
* `REST`: pauses for the given duration without pressing any key

You can edit this file to reflect the real sequence of *Golden* or any other melody.

---

## 🧩 Page Object Model (POM) Plan

To enhance maintainability, follow this structure:

### Example: `PianoPage.ts`

```ts
import { Page } from '@playwright/test';
import { playNote } from '../utils/playNote';

export class PianoPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://www.musicca.com/piano');
    await this.page.waitForLoadState('networkidle');
  }

  async acceptCookies() {
    const accept = await this.page.$('button:has-text("Accept"), .cookie-accept');
    if (accept) await accept.click().catch(()=>{});
  }

  async playSong(notes: Array<{note: string, duration: number}>) {
    for (const n of notes) {
      await playNote(this.page, n.note);
      await new Promise(r => setTimeout(r, n.duration * 1000));
    }
  }
}
```

### Example Test: `play_golden.spec.ts`

```ts
import { test } from '@playwright/test';
import { PianoPage } from '../src/pages/PianoPage';
import notes from '../notes/golden.json';

test('Play Golden song', async ({ page }) => {
  const piano = new PianoPage(page);
  await piano.open();
  await piano.acceptCookies();
  await piano.playSong(notes);
});
```

---

## 🔍 Customization

* **Update selectors:** Modify `findKey.ts` if the website structure changes.
* **Keyboard map:** Extend `playNote.ts` with additional note-to-keyboard mappings.
* **Add more songs:** Create new files in the `notes/` folder and reference them in your test.

---

## 📸 Optional Enhancements

* Capture screenshots for each played note.
* Log each key press with timestamps.
* Add Playwright trace viewer integration for debugging.

---

## 🧠 Tips

* Run the browser in slow mode: `npx playwright test --slow-mo 200`
* Add video recording to visually confirm correct key presses.

---

## ✅ Summary

This framework demonstrates:

* Playwright test automation of an interactive piano web app.
* Data-driven testing via JSON-based note sequences.
* Scalable structure with Page Object Model support.

Next steps:

* Implement `PianoPage` and `BasePage` classes.
* Expand `notes/golden.json` to contain the complete *Golden* song.
* Add CI integration (GitHub Actions, Jenkins, etc.) to run playback tests automatically.
