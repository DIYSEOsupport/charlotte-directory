# HANDOVER — Charlotte County Directory

**Last updated: Dec 12, 2026**

Read this first. It shows how things are NOW. Old history is cut out.

---

## RULES FOR KEEPING THIS FILE (every session, before you stop)

1. Fix this file in place. Do NOT stack a new "UPDATE" section on top of old ones.
2. When something is done, take it off TO DO. Don't leave done steps sitting as "next steps."
3. When a file is added, renamed or deleted, fix the **Files** table.
4. When the email script gets a new version, change the **Current versions** table. Only the newest version goes there.
5. Unclear item? Write exactly what is unknown + "ask user." Never guess.
6. Change the "Last updated" date.
7. **Never throw notes away.** Before cutting old text from this file, paste it word for word at the top of `HANDOVER-ARCHIVE.md` with the date.
8. Want old details (old steps, old scripts, how things got built)? Look in `HANDOVER-ARCHIVE.md`.

---

## TO DO (open items)

1. **Deletion — unknown.** Back in Dec, the user said "come back to deletion." Nobody knows what it means, the user included. Do nothing about it. Only if the user brings it up again, ask what they mean.
2. **Get 5–10 testers signed up.** As of Dec 12: 1 tester signed up earlier (she used a texted link). No replies yet to the newer outreach. Outreach texts are in "Outreach texts" below.
3. **Email footer missing from live v42. Ask user.** On Nov 13 a different "v39" (commit `09550d6`, GitHub side) added a brand footer to every email: DIYSEO logo + `DIYSEO.support@gmail.com` + `diyseosupport.gumroad.com` link. The local v39 → v42 line never got it, and the Dec 10 merge dropped that file. Live v42 has the logo + from-address but no gumroad link. Ask user if it should come back as v43.
4. **Check the first v42 run.** In the Pending tab, `Reminders Sent (private)` fills in on Unconfirmed rows over 2 days old. Notes say "Never confirmed their email (14 days)" on any row moved to Rejected.
5. **Spam test.** Send the confirmation email to a mail-tester.com address and read the score. No code change. Ask user: submit a test listing with the mail-tester address, or add an editor-only function that sends one confirm email to a given address?
6. **Optional, not approved. Ask user.** Make the `index.html` feedback box show the "5 messages today" error instead of always "Thanks, neighbor!".

Skipped by owner: Day 3/Day 7 follow-up (onboarding) emails.

---

## Current versions

| Thing | Current | Where it runs |
|---|---|---|
| Website (directory + form) | whatever is on `main` | GitHub Pages, auto-deploys on push (1–2 min) |
| Email/backend script | **`v42-form-receiver.gs`** | script.google.com (NOT auto). Apps Script version 85, label "v42". Checked live Dec 12: `?ping=1` says "v42 unconfirmed reminders" |

- `v40-form-receiver.gs`, `v41-form-receiver.gs` in the repo = **old backups only**. They do not run. v34, v35 in the Drive archive; v36–v38 in local `archive/` (not in repo). Undo logs: `<Drive archive>/charlotte-directory/scripts/undo-2026-12-10.json`, `~/Reports/undo/charlotte-directory-undo-2026-12-10.json`.
- Script names: version first, `vNN-form-receiver.gs`. Line 1 of each file = its name (`// v42-form-receiver.gs`).
- Only the deployed copy in script.google.com actually runs.
- Ping: https://script.google.com/macros/s/AKfycbw3yK823DH4sQqc1nFkvPKMbAhq2-oa0jrXDS_af_bXADEdrayXn5_XUrvfQE5gSx7wJg/exec?ping=1

---

## What this project is

A free local business directory for Charlotte County, shared on Nextdoor.

- **Directory:** https://diyseosupport.github.io/charlotte-directory/
- **Sign-up form:** https://diyseosupport.github.io/charlotte-directory/form.html
- **Repo:** github.com/DIYSEOsupport/charlotte-directory, branch `main`
- **Google Sheet:** "Charlotte County Directory". Tabs: Full Form, Pending, Rejected, Removed, Saves
- **Nextdoor group:** Business Owners of Charlotte County. https://nextdoor.com/g/zw0fbnorq. 200+ members, started a few months before Dec 2026. Group header image = `hero.jpg`.

### Email script (how to deploy)
Claude deploys it with clasp (signed in as diyseo.support@gmail.com). The user does not paste. Rules: `~/AGENTS.md`, skill `script-versions`.
1. A change = a new file with the next number (`v43-form-receiver.gs`). Never edit the current one in place. Keep the newest 5, archive older.
2. clasp: pull live first, check it matches the previous version, push, redeploy the existing web app deployment with the version as label (e.g. "v43"), check `?ping=1`.
3. clasp working copy: scratchpad `clasp2/<Script ID>/` (temporary; re-create with `clasp clone <Script ID>` if gone). Script ID and deployment: `AGENTS.md` (local only).
4. Fix "Current versions" above.

---

## Files (what's in the repo)

| File | What it is |
|---|---|
| `index.html` | Directory page (all HTML/CSS/JS inline) |
| `form.html` | Sign-up / update / remove form |
| `save-tip.js` | "Keep the Directory handy!" pop-up (on form + directory) |
| `manifest.webmanifest` | Home-screen app name "CC Directory" + icons |
| `logos/app-icon-180/192/512.png` | "CC Directory" app icon (live, `?v=2` cache bust) |
| `logos/giflogo_small.gif` | DIYSEO round logo, spinning, 100×100. Used in email footer (`QR_URL` var in .gs — name is misleading, it's the logo) |
| `logos/footer-logo.webp` | DIYSEO round logo in directory + form footers |
| `The_new_dynamic_logo.gif` | DIYSEO animated logo (used in directory PDF/QR code) |
| `hero.jpg`, `form-hero.jpg`, `pdf-banner.jpg` | Page / PDF images |
| `assets/save-as-app.png` | "Save as an App" picture (QR + CC Directory icon) |
| `assets/qr-cc-directory.png` | CC Directory branded QR → directory |
| `infographic/how-customers-see-share-save.png` | 1800×1800 square post picture (3 steps + QR panel) |
| `infographic/` (other) | Flyers, "honk" print files, video files |
| `dummy-logos/` | Fake logos for demo listings only |
| `v42-form-receiver.gs` | **Current** email script. `v40-`, `v41-form-receiver.gs` = old backups |
| `HANDOVER.md` | This file. The only handover |
| `HANDOVER-ARCHIVE.md` | Old handover text, word for word |
| `CLAUDE.md` | Agent start rules |
| `BRAND.md` | Brand colors, fonts, logo rules |
| `tests/`, `playwright.config.ts`, `scripts/test-submit.js` | Tests |

**Missing on purpose / not a problem:**
- `diyseo_logo_static.png`: the .gs still has a `DIYSEO_LOGO_URL` line pointing to it, but nothing uses it. Harmless.
- `The_new_static_logo.png`: BRAND.md lists it (for print), but it's not in the repo. Ask the user if print needs it.

### Brand quick list
- Purple `#5b2a86`, cream `#fff6dc`, ink `#1a1033`, orange `#ff7a1a`, pink `#c2307a`, yellow `#ffd23f`
- Headline font: **Bangers** (npm `@fontsource/bangers`). Footer font: Walter Turncoat (npm `@fontsource/walter-turncoat`)
- DIYSEO logo always links to `https://diyseosupport.gumroad.com`

---

## Done (all live)

- App icon = "CC Directory" (purple, cream card, pink CC, yellow DIRECTORY pill)
- New DIYSEO round logo in emails + directory/form footers
- Email script v39 (Nov 13, commit `09550d6`): footer on every email = DIYSEO logo + `DIYSEO.support@gmail.com` + gumroad link. **Not in live v42**, see TO DO 3
- Script v39/v40 (Dec 10): feedback capped at 5 messages per account per day (`FEEDBACK_LOG` script property); public `?preview` link removed
- Script v41 (Dec 10): public `?check` link removed; Sheet > Directory menu > **Health check** (`healthCheckMenu_`)
- Script v42 (Dec 10): Unconfirmed sign-ups get a reminder email at 2 days and 5 days (`remindUnconfirmed_`, `sendConfirmReminder_`, run by the hourly `runChecks`). At 14 days the row is set to Rejected and moved to the Rejected tab, with no email. New hidden Pending column `Reminders Sent (private)`
- `.txt` copies of every `.md` (excluded from git)
- Form fixes: no stuck form after Google sign-in, short "Remove my business," honest slow-submit message, one-letter names show, feedback pop-up
- Email fixes: removal link fixed, one orange button, Removed tab, sheet sorted oldest first (run `tidySheet` once from the script editor; unknown if done, ask user)
- Sign-ups pause after 10 new businesses (menu to check/reopen) — from v38
- "Nextdoor says nope!" pop-up on form for in-app browsers that can be detected (Android, Facebook, Instagram). `?inapp=1` forces it.
- "Keep the Directory handy!" pop-up (shortened Dec 11; confirmed it shows inside Nextdoor):
  - Phones: "Open in your browser" button (iPhone `x-safari-https://`, Android `intent://`, copy-link backup) + "Make it an app!" steps
  - Computers: "Bookmark this page"
  - Shows first visit + one reminder ≥1 day later, then never. Not shown in Home Screen app. `?savetip=1` / `?savetip=pc` force it.

---

## Known problems (no fix planned)

1. Google sign-in goes blank inside the Nextdoor app. On iPhone it can't be detected (looks just like Safari). Tell people: open in Safari or Chrome.
2. Nextdoor link PREVIEW BOX breaks sign-in. The blue text link works. Rule: post first, then Edit and tap X on the preview box.
3. Emails often go to spam (free Gmail sender).
4. Owners without a Google account can't sign up.
5. Nextdoor crops post photos to a SQUARE. Make post pictures square.

---

## Writing rules (all Nextdoor posts, comments, DMs)

- Plain, neighborly, short. Not AI-sounding, salesy, spammy or snarky. No emojis unless the user asks.
- Use the user's exact words when she gives text. Only fix typos. Give copy text in a plain copy box.
- Ask questions, don't assume, don't make anything until told. Number to-do lists.

## Outreach texts (approved)

**Group post** (attach the 3 sample pictures or the infographic):
> Quick favor, neighbors?
> The free directory app for our group is live. It's 💯 % free for businesses to join and 💯% free for customers to use. I've fixed some bugs, but I expect more, so I need 5 to 10 more of you to test it by adding your business. It only takes a few minutes. Then we can get all 200 of us listed!
> https://diyseosupport.github.io/charlotte-directory/form.html
> If you test it, please send me a message so I know. If anything doesn't work, use the feedback form at the bottom of the directory or message me. Thank you!

**Comment on Matt Dink's post** — ALREADY POSTED (with `hero.jpg`):
> Hi Matt, you might like our group, Business Owners of Charlotte County. We started it just a few months ago and already have over 200 local small business owners.
> https://nextdoor.com/g/zw0fbnorq
> Our free local business directory app is live, but we still need a few business owners to test it. All the info is in the group.

**Comments for other Nextdoor-fee complaint posts** (switch between them so Nextdoor doesn't flag copy-paste):
> 1: You're not the only one. You might like our group, Business Owners of Charlotte County. Over 200 local business owners joined in just a few months, and we have a free directory app that's looking for a few testers. https://nextdoor.com/g/zw0fbnorq
> 2: A lot of us feel the same way about the fees. Come check out Business Owners of Charlotte County. It's free, and all the info about our new local directory is in the group. https://nextdoor.com/g/zw0fbnorq

**DM to businesses found on Nextdoor:**
> Hi neighbor!
> I'm also a small business owner and I saw your post about your business.
> I've been working on a free directory app for local businesses around here, and I'm looking for a few more people to test it out. Would you be up for it? You'd just fill out the form, give me feedback on any errors or issues, and share any other comments. And you'd be one of the first businesses on it.
> https://diyseosupport.github.io/charlotte-directory/form.html
> If you fill it out, just reply here so I know. Thanks and hope to have you on the directory!

**Tip post:**
> 📌 Tip: Nextdoor's app blocks our sign-in. Copy this link and open it in your browser. Then save the Directory to your Home Screen!

---

## Pictures

- In repo: `assets/save-as-app.png`, `infographic/how-customers-see-share-save.png`
- NOT in repo (user has them from chat): sample-listing pictures for 2 dummy listings (Sam Rivera Photography, Crystal Clear Pool Service): "Sample Listing," "Save & Share," "Save to Phone Contacts" (802×1640 each) + combined versions (wide, 4:3, square).
- Picture style: cream border, ink outline, hard shadow, purple→yellow gradient, yellow Bangers title sticker.
- Contact screenshots joined like this: stack them, cut the overlap, remove iPhone checkmark/side tabs, yellow box + orange arrow on "Create New Contact."

### CC Directory QR recipe
The QR is for the APP, so it uses CC Directory colors (NOT DIYSEO). `pip install "qrcode[pil]"`. Error correction Q, box 20, border 2, RoundedModuleDrawer dots in purple `#5b2a86`. Corner eyes: ink `#1a1033` rounded square, white ring, pink `#c2307a` rounded center. White rounded square in middle + CC Directory app icon (`logos/app-icon-512.png`) at 20% width. Always test scan with pyzbar after.

---

## User preferences (for Claude)

- Be brief. Simple steps, like for a 12-year-old. Moderate caveman talk. No explaining why.
- Ask questions when unsure. Never assume.
- Ask before pushing anything live.
- Number all to-do lists. No emojis unless asked.
- Commit messages end with:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  ```
