# HANDOVER ARCHIVE — old handover text, kept word for word

Nothing here is current. For how things are now, read `HANDOVER.md`.
When old notes get cut from `HANDOVER.md`, paste them here (newest on top) with the date.

---

## Archived Dec 12, 2026 (merge cleanup: one handover)

### Text replaced in `HANDOVER.md` (word for word)

**Last updated line:** `**Last updated: Dec 12, 2026**`

**Old TO DO 3:**
3. **Check email script v39 is live.** Unknown whether the user pasted v39 into script.google.com. Test: open any recent directory email and look at the bottom. If it has the DIYSEO logo + `diyseosupport.gumroad.com`, v39 is live. If not, paste v39 + deploy (steps in "Email script").

**Old Current versions rows:**
| Email/backend script | **`form-receiver-v39.gs`** | script.google.com (NOT auto) |

- `form-receiver-v34.gs` to `v38.gs` in the repo = **old backups only**. Each change got saved as a new copy. They do not run. Don't delete them unless the user says so.
- Only the copy pasted into script.google.com actually runs.

**Old deploy steps:**
### Email script (how to deploy)
1. Open the newest `form-receiver-vNN.gs` (now v39). Copy all of it.
2. script.google.com → paste over the old code → Save.
3. Deploy → Manage deployments → pencil icon → Version: **New version** → Deploy.
4. When you make a change: save it as the next number (v40), then fix "Current versions" above.

**Old Files row:**
| `form-receiver-v39.gs` | **Current** email script. v34–v38 = old backups |

**Old Done line:**
- Email fixes: removal link fixed, one orange button, Removed tab, sheet sorted oldest first (after first v39 deploy: run `tidySheet` once)
- Email script v39: footer on every email = DIYSEO logo + `DIYSEO.support@gmail.com` + gumroad link (needs paste check, see TO DO 3)

### `v1-charlotte-directory-handover.md` (Dec 10, was local only), full text

# Handover 2026-12-10 21:50, charlotte-directory

Goal: harden the directory backend against real-user problems (from the Reddit "6 things that broke" post).

## Done this session
- `v40-form-receiver.gs`: feedback capped at 5 messages per account per day (`FEEDBACK_LOG` script property); public `?preview` link removed.
- `v41-form-receiver.gs`: public `?check` link removed; Sheet > Directory menu > **Health check** (`healthCheckMenu_`).
- `v42-form-receiver.gs`: Unconfirmed sign-ups get a reminder email at 2 days and 5 days (`remindUnconfirmed_`, `sendConfirmReminder_`, run by the hourly `runChecks`). At 14 days the row is set to Rejected and moved to the Rejected tab, with no email. New hidden Pending column `Reminders Sent (private)`.
- Script names now `vNN-form-receiver.gs` (version first); deployment label = script version.
- clasp signed in as diyseo.support@gmail.com; Claude deploys every `.gs` itself (rule in `~/AGENTS.md`, skill `script-versions`).
- `.txt` copies of every `.md` (excluded from git).
- Archived: v34, v35 (Drive archive), v36-v38 (`archive/`). Undo logs: `<Drive archive>/charlotte-directory/scripts/undo-2026-12-10.json`, `~/Reports/undo/charlotte-directory-undo-2026-12-10.json`.

## Current state
- Live: `v42-form-receiver.gs`, Apps Script version 85, label "v42". `?ping=1` shows "v42 unconfirmed reminders".
- Kept locally: v40, v41, v42.
- Git: 6 local commits not pushed (latest 00e3af2). `index.html`/`form.html` unchanged.
- clasp working copy: scratchpad `clasp2/<Script ID>/` (temporary; re-create with `clasp clone <Script ID>` if gone).

## Next steps
1. Check the first v42 run: in the Pending tab, `Reminders Sent (private)` fills in on Unconfirmed rows over 2 days old. Check notes say "Never confirmed their email (14 days)" on any row moved to Rejected.
2. Spam test: send the confirmation email to a mail-tester.com address and read the score. No code change. Needs a way to trigger one confirm email to that address (open question 1).
3. Optional, not approved: make the `index.html` feedback box show the "5 messages today" error instead of always "Thanks, neighbor!".
4. Skipped by owner: Day 3/Day 7 follow-up (onboarding) emails.

## Open questions
1. Spam test: submit a test listing with the mail-tester address, or add an editor-only function that sends one confirm email to a given address?
2. Fix the feedback box message (step 3)?

## Key paths and links
- Live: https://diyseosupport.github.io/charlotte-directory/
- Ping: https://script.google.com/macros/s/AKfycbw3yK823DH4sQqc1nFkvPKMbAhq2-oa0jrXDS_af_bXADEdrayXn5_XUrvfQE5gSx7wJg/exec?ping=1
- Script ID and deployment: `AGENTS.md`

### Local `HANDOVER.md` (Nov 11, was local only, untracked), full text

# HANDOVER — Charlotte County Directory (Nov 11, 2026, 2:50 AM)

Read this first. Then do "NEXT STEPS" in order.

---

## 1. What this project is

A free local business directory for Charlotte County, shared on Nextdoor.

- **Directory (live):** https://diyseosupport.github.io/charlotte-directory/
- **Sign-up form (live):** https://diyseosupport.github.io/charlotte-directory/form.html
- **Repo:** github.com/diyseosupport/charlotte-directory, branch `main`
  - The website **auto-deploys** when you push to `main` (GitHub Pages, about 1–2 min).
- **Email/backend script:** `form-receiver-v28.gs` (in the repo)
  - It does **NOT** auto-deploy.
  - To deploy: copy the whole file into script.google.com → Save → Deploy → Manage deployments → pencil icon → Version: **New version** → Deploy.
- **Google Sheet:** "Charlotte County Directory"
  - Tabs: Full Form, Pending, Rejected, Removed, Saves

### Key files in repo
| File | What it is |
|---|---|
| `index.html` | Directory page (everything inline: HTML/CSS/JS) |
| `form.html` | Sign-up / update / remove form |
| `manifest.webmanifest` | Home-screen app name + icons (short name "CC Directory") |
| `logos/app-icon-180.png` | iPhone home-screen icon (`index.html` line ~9, `apple-touch-icon`) |
| `logos/app-icon-192.png`, `logos/app-icon-512.png` | Android icons (from manifest) |
| `logos/giflogo_small.gif` | Spinning logo used in **email footer** (`QR_URL` var, line ~34 of .gs — name is misleading, it's the logo) |
| `diyseo_logo_static.png` | `DIYSEO_LOGO_URL` in .gs (line ~36) |
| `The_new_static_logo.png`, `The_new_dynamic_logo.gif` | Logo files already in repo (check vs new logo below — NOT identical bytes to the new uploads) |
| `BRAND.md` | Brand colors/fonts notes |
| `Whiz Bang Roman.ttf` | Brand font |
| `tests/`, `playwright.config.ts` | Playwright tests |

### Brand colors (from infographic)
- Purple bg / title: `#5b2a86` (91,42,134)
- Cream card: `#fff6dc` (255,246,220)
- Dark ink / borders / shadows: `#1a1033` (26,16,51)
- Orange: `#ff7a1a`
- Headline font: **Bangers** (npm `@fontsource/bangers`)

---

## 2. Already done

### Website (live now)
- Form no longer stuck after Google sign-in when listing check fails
- "Remove my business" only asks name, title, contact
- Slow submit: waits 30s, then shows honest "Almost there" message
- One-letter business names show in directory
- Feedback button shows confirmation pop-up
- Home-screen icon = DIYSEO round logo, name "CC Directory" (commit `43d91f1`)

### Email script (in repo, but USER MUST paste + deploy — check if done)
- Removal confirm link error fixed (`directorySheet_` bug)
- All emails: no purple title box, one orange centered button
- Email footer uses spinning GIF logo
- Confirmed removals move to new **Removed** tab
- Full Form sorted oldest first; alternating row colors
- **After deploy: run `tidySheet` once from the script editor**

### Home-screen infographic (made this session, NOT in repo)
File: `save-as-app.png` (1080×1350). User has it (sent in chat).
Changes vs. old version:
- Top right: new DIYSEO round logo (cream circle, blue ring)
- Removed orange website URL bar at bottom
- Added QR code + "SCAN TO OPEN IT!" (Bangers, purple), QR in white rounded box, dark border, dark offset shadow
- QR = CC Directory app branding: purple dots, dark corners with pink centers, CC Directory app icon in middle, no dinosaur
- QR tested: decodes to `https://diyseosupport.github.io/charlotte-directory/index.html`

---

## 3. Decisions made

- **App icon = "CC Directory" draft** (purple bg, cream rounded card, pink "CC" with dark shadow, yellow "DIRECTORY" pill). Not yet applied.
- **Infographic = new logo + QR code, no URL bar.** Done (file above).
- New logo = round DIYSEO logo: cream fill, blue ring, gear + orange arrow, "DIY" blue, "SEO" orange. Has PNG (static) and GIF (60 frames, animated) versions, both 1024×1024.

---

## 4. Files the user has (put these in the repo before starting)

These were uploaded in chat but are NOT in the repo. Make folder `assets/` in the repo and drop them in:

| Put at | What |
|---|---|
| `assets/save-as-app.png` | Finished new infographic |
| `assets/app-icon-draft.png` | "CC Directory" app icon (512×512) |
| `assets/new-logo.png` | New DIYSEO round logo, static (1024×1024, transparent corners) |
| `assets/new-logo.gif` | New DIYSEO round logo, animated (1024×1024, 60 frames) |
| `assets/qr-cc-directory.png` | CC Directory branded QR code (980×980) → `.../charlotte-directory/index.html` |

Old dino QR, DIYSEO-logo QR (qr-on-brand.png), and old infographic (no QR) = deleted. Not needed.

---

## 5. NEXT STEPS (in order)

### Step A — Swap app icon to "CC Directory" (website)
1. From `assets/app-icon-draft.png`, make 3 sizes and overwrite:
   - `logos/app-icon-180.png` (180×180)
   - `logos/app-icon-192.png` (192×192)
   - `logos/app-icon-512.png` (512×512)
   - Use high-quality resize (PIL `Image.LANCZOS`). No transparent corners for iPhone (180) — keep purple bg full bleed.
2. Bump cache: in `index.html` change `href="logos/app-icon-180.png"` → `href="logos/app-icon-180.png?v=2"`; same `?v=2` on both icon `src` in `manifest.webmanifest`.
3. Commit + push to `main`.
4. Test: open site on phone → Add to Home Screen → icon shows "CC Directory". (Old installs keep old icon — must delete + re-add.)

### Step B — New logo in emails (ASK USER FIRST — not yet confirmed)
1. Resize `assets/new-logo.gif` to small (about 120×120, keep all frames + loop) → overwrite `logos/giflogo_small.gif` (or new name + update `QR_URL` in .gs line ~34).
   - GIF resize: use `gifsicle --resize 120x120` or PIL with `save_all=True, loop=0, duration=` same as source.
2. If `DIYSEO_LOGO_URL` (.gs line ~36) still shows old logo anywhere, point it at a resized `new-logo.png`.
3. Push website (so image URL is live).
4. **User must** paste `form-receiver-v28.gs` into script.google.com + deploy new version (steps in section 1).
5. Test: submit a test listing → check email footer logo.

### Step C — Directory page logo (ASK USER — maybe)
- Check if `index.html` / `form.html` show the old DIYSEO logo anywhere (search `diyseo`, `logo`). Ask user if those should become new logo too.

### Step D — Update posts + status
- Infographic is ready to attach to Nextdoor posts (main feed + owners group). Post texts are in the project note `claude/directory-status.md`.
- Update `claude/directory-status.md` in the Claude project when things change.

---

## 6. Known problems (not fixed, no fix planned)
- Google sign-in does not work inside Nextdoor app's browser → tell people: open in Safari or Chrome.
- Emails often go to spam (free Gmail sender, no own domain).
- Owners without a Google account cannot sign up.

---

## 7. How the infographic was built (to redo it)

NOTE: old base image was deleted, so script below only works if you have it. To just change things, edit `assets/save-as-app.png` directly instead.

It's a patch on the old PNG with Python/PIL (no design source file exists).
Needs: `pip install pillow pyzbar` (+ system `libzbar0`), and Bangers font:
`npm pack @fontsource/bangers && tar xzf fontsource-bangers-*.tgz` → `package/files/bangers-latin-400-normal.woff`

```python
from PIL import Image, ImageDraw, ImageFont
CREAM=(255,246,220); DARK=(26,16,51); PURPLE=(91,42,134)
im=Image.open('assets/save-as-app-OLD.png').convert('RGB'); d=ImageDraw.Draw(im)
# 1. new logo top right (old logo was at x837-976, y95-234)
d.rectangle([826,84,990,246],fill=CREAM)
logo=Image.open('assets/new-logo.png').convert('RGBA').crop((36,36,988,988)).resize((150,150),Image.LANCZOS)
im.paste(logo,(907-75,165-75),logo)
# 2. remove URL bar
d.rectangle([110,1046,990,1298],fill=CREAM)
# 3. QR + text
qr=Image.open('assets/qr-cc-directory.png').convert('RGB').crop((20,20,960,960)).resize((188,188),Image.LANCZOS)
font=ImageFont.truetype('package/files/bangers-latin-400-normal.woff',72)
lines=['SCAN TO','OPEN IT!']
tw=max(d.textbbox((0,0),l,font=font)[2] for l in lines); gap=50; box=210
x0=(1080-(tw+gap+box))//2; qy=1060; lh=78; ty=qy+box//2-lh
for i,l in enumerate(lines): d.text((x0,ty+i*lh-6),l,font=font,fill=PURPLE)
bx=x0+tw+gap
d.rounded_rectangle([bx+8,qy+8,bx+box+8,qy+box+8],radius=16,fill=DARK)
d.rounded_rectangle([bx,qy,bx+box,qy+box],radius=16,fill=(255,255,255),outline=DARK,width=5)
im.paste(qr,(bx+11,qy+11))
im.save('assets/save-as-app.png')
```
Check QR still scans: `python3 -c "from pyzbar.pyzbar import decode;from PIL import Image;print(decode(Image.open('assets/save-as-app.png')))"`

---

## 7b. CC Directory QR recipe
QR is for the APP, so it uses CC Directory app branding (NOT DIYSEO). `pip install "qrcode[pil]"`. Error correction H, box 20, border 2, CircleModuleDrawer dots recolored purple `#5b2a86`. Finder eyes redrawn: dark ink `#1a1033` rounded square, white ring, pink `#c2307a` rounded center. White rounded square in middle + app icon (`assets/app-icon-draft.png`) at 24% width, rounded corners.
App icon colors: purple `#5b2a86`, cream `#fff6dc`, ink `#1a1033`, pink `#c2307a`, yellow `#ffd23f`. Always test scan with pyzbar after.

## 8. User preferences (for Claude in CLI)
- Be brief. Simple steps, like for a 12-year-old. Moderate caveman talk. No explaining why.
- Ask clarifying questions when unsure.
- Ask before pushing anything live.
- Commit message end lines:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  ```

---

## Archived Dec 12, 2026 (full handover as it was before cleanup)

# HANDOVER — Charlotte County Directory (updated Dec 12, 2026)

Read this first. Then do "NEXT STEPS" in order.

---

## TO DO — open items
1. **Deletion:** user asked to come back to "deletion." Ask user what this means before doing anything.
2. **Get 5–10 testers signed up.** Outreach texts are in section 0c. Track who replies.

Done (Dec 11): shortened the "Keep the Directory handy!" pop-up; confirmed it shows inside Nextdoor. Details in 0a.

## 0c. UPDATE Dec 12 (newest — read first)

### Where things stand
- Sign-ups: only 1 tester so far (she used a texted link). Main blocker was Nextdoor's link PREVIEW BOX (Google sign-in goes blank there). The blue text link works. User removed preview boxes from her posts.
- Rule for every Nextdoor post/comment with a link: post first, then Edit and tap X on the preview box.
- Group: **Business Owners of Charlotte County** — https://nextdoor.com/g/zw0fbnorq — 200+ members, started a few months ago. Group header image = `hero.jpg`.
- Lots of Nextdoor posts from owners angry about Nextdoor ad fees. Good place to comment and point to the group.

### Writing rules the user set (follow for all posts/comments/DMs)
- Plain, neighborly, short. Not AI-sounding, salesy, spammy or snarky. No emojis unless she asks.
- Use her exact wording when she gives text; only fix typos. Give copy text in a plain copy box.
- Ask clarifying questions; don't assume; don't create anything until told. Number to-do lists.

### Final texts (approved)
**Group post** (attach the 3 sample pictures or the infographic):
> Quick favor, neighbors?
> The free directory app for our group is live. It's 💯 % free for businesses to join and 💯% free for customers to use. I've fixed some bugs, but I expect more, so I need 5 to 10 more of you to test it by adding your business. It only takes a few minutes. Then we can get all 200 of us listed!
> https://diyseosupport.github.io/charlotte-directory/form.html
> If you test it, please send me a message so I know. If anything doesn't work, use the feedback form at the bottom of the directory or message me. Thank you!

**Comment on Matt Dink's post** (he wants to start his own page over ND fees) — POSTED, with `hero.jpg`:
> Hi Matt, you might like our group, Business Owners of Charlotte County. We started it just a few months ago and already have over 200 local small business owners.
> https://nextdoor.com/g/zw0fbnorq
> Our free local business directory app is live, but we still need a few business owners to test it. All the info is in the group.

**Comments for other fee-complaint posts** (rotate so ND doesn't flag copy-paste):
> 1: You're not the only one. You might like our group, Business Owners of Charlotte County. Over 200 local business owners joined in just a few months, and we have a free directory app that's looking for a few testers. https://nextdoor.com/g/zw0fbnorq
> 2: A lot of us feel the same way about the fees. Come check out Business Owners of Charlotte County. It's free, and all the info about our new local directory is in the group. https://nextdoor.com/g/zw0fbnorq

**DM to businesses found on Nextdoor** (user's final version):
> Hi neighbor!
> I'm also a small business owner and I saw your post about your business.
> I've been working on a free directory app for local businesses around here, and I'm looking for a few more people to test it out. Would you be up for it? You'd just fill out the form, give me feedback on any errors or issues, and share any other comments. And you'd be one of the first businesses on it.
> https://diyseosupport.github.io/charlotte-directory/form.html
> If you fill it out, just reply here so I know. Thanks and hope to have you on the directory!

### Pictures made this session
- In repo: `infographic/how-customers-see-share-save.png` (see 0b).
- NOT in repo (sent to user in chat only): sample-listing pictures for two dummy listings (Sam Rivera Photography, Crystal Clear Pool Service): "Sample Listing", "Save & Share", "Save to Phone Contacts" (802x1640 each), plus combined versions (wide, 4:3, square). Style: brand frame (cream border, ink outline, hard shadow), purple→yellow gradient, yellow Bangers title sticker. Nextdoor's photo preview is SQUARE: make post images square or they get cropped.
- How the contact screenshots were joined: stack the two screenshots, cut the overlap so nothing repeats, remove iPhone checkmark/side tabs, highlight "Create New Contact" with yellow box + orange arrow.

## 0b. UPDATE Dec 12
- New infographic: `infographic/how-customers-see-share-save.png` (1800x1800 square for Nextdoor). Title "How customers see, share and save your biz", 3 steps (Find your biz / Share it / Save it to phone contacts) using a dummy listing, CC Directory logo top left, the "Scan to add your business" QR panel at the bottom (both QRs scan: form + directory), DIYSEO logo bottom right.

## 0a. UPDATE Dec 11
- Found why nobody signs up: inside the Nextdoor app, Google sign-in shows a blank screen. On iPhone, Nextdoor opens links in Apple's Safari viewer, which looks exactly like Safari, so it can't be detected.
- `form.html`: "Nextdoor says nope!" pop-up for in-app browsers that CAN be detected (Android, Facebook, Instagram). `?inapp=1` forces it on.
- `save-tip.js` (on form + directory): "Keep the Directory handy!" pop-up.
  - Phones: section 1 "Open in your browser" (Open in browser button: iPhone `x-safari-https://`, Android `intent://`; copy-link backup). Section 2 "Make it an app!" (iPhone Share icon / Android ⋮ → Add to Home Screen).
  - Computers: "Bookmark this page."
  - Shows first visit + one reminder ≥1 day later, then never. Skipped in Home Screen app. `?savetip=1` / `?savetip=pc` force it.
  - Tested Dec 11: on iPhone the Open in browser button asks "Open in Safari?" then opens Safari.
- Nextdoor post text (user to post): "📌 Tip: Nextdoor's app blocks our sign-in. Copy this link and open it in your browser. Then save the Directory to your Home Screen!"

## 0. UPDATE Nov 13
- **Save as App picture** (`assets/save-as-app.png`, rebuilt):
  - Top right = **CC Directory app icon** (not DIYSEO).
  - QR smaller (box 184px) + "SCAN TO OPEN IT!".
  - Bottom footer = small DIYSEO logo + `DIYSEO.support@gmail.com` • `diyseosupport.gumroad.com` (Walter Turncoat font, npm `@fontsource/walter-turncoat`).
  - QR remade sturdier: error correction **Q**, **RoundedModuleDrawer** (not circles), app icon 20% width, 900×900. Scans at 50% size.
- **Email script `form-receiver-v39.gs`** (copy of v38 + footer change). NOT in repo yet unless user pushed it.
  - New vars: `BRAND_URL` (gumroad), `BRAND_URL_TEXT`, `BRAND_EMAIL`.
  - `brandFooterInner_()` + `footerRow_()`: DIYSEO GIF logo (44px, links to gumroad) + brand email (mailto) • gumroad website. Used in every HTML email + confirm page.
  - `sendMail_` adds plain-text footer (DIYSEO / email / website) to every text email. Old `SITE_TEXT + SITE_URL` text lines removed so no double.
  - **User must paste v39 into script.google.com + deploy new version.**
- Rule: DIYSEO logo/website always = `https://diyseosupport.gumroad.com`.

## 1. What this project is

A free local business directory for Charlotte County, shared on Nextdoor.

- **Directory (live):** https://diyseosupport.github.io/charlotte-directory/
- **Sign-up form (live):** https://diyseosupport.github.io/charlotte-directory/form.html
- **Repo:** github.com/diyseosupport/charlotte-directory, branch `main`
  - The website **auto-deploys** when you push to `main` (GitHub Pages, about 1–2 min).
- **Email/backend script:** `form-receiver-v28.gs` (in the repo)
  - It does **NOT** auto-deploy.
  - To deploy: copy the whole file into script.google.com → Save → Deploy → Manage deployments → pencil icon → Version: **New version** → Deploy.
- **Google Sheet:** "Charlotte County Directory"
  - Tabs: Full Form, Pending, Rejected, Removed, Saves

### Key files in repo
| File | What it is |
|---|---|
| `index.html` | Directory page (everything inline: HTML/CSS/JS) |
| `form.html` | Sign-up / update / remove form |
| `manifest.webmanifest` | Home-screen app name + icons (short name "CC Directory") |
| `logos/app-icon-180.png` | iPhone home-screen icon (`index.html` line ~9, `apple-touch-icon`) |
| `logos/app-icon-192.png`, `logos/app-icon-512.png` | Android icons (from manifest) |
| `logos/giflogo_small.gif` | Spinning logo used in **email footer** (`QR_URL` var, line ~34 of .gs — name is misleading, it's the logo) |
| `diyseo_logo_static.png` | `DIYSEO_LOGO_URL` in .gs (line ~36) |
| `The_new_static_logo.png`, `The_new_dynamic_logo.gif` | Logo files already in repo (check vs new logo below — NOT identical bytes to the new uploads) |
| `BRAND.md` | Brand colors/fonts notes |
| `Whiz Bang Roman.ttf` | Brand font |
| `tests/`, `playwright.config.ts` | Playwright tests |

### Brand colors (from infographic)
- Purple bg / title: `#5b2a86` (91,42,134)
- Cream card: `#fff6dc` (255,246,220)
- Dark ink / borders / shadows: `#1a1033` (26,16,51)
- Orange: `#ff7a1a`
- Headline font: **Bangers** (npm `@fontsource/bangers`)

---

## 2. Already done

### Website (live now)
- Form no longer stuck after Google sign-in when listing check fails
- "Remove my business" only asks name, title, contact
- Slow submit: waits 30s, then shows honest "Almost there" message
- One-letter business names show in directory
- Feedback button shows confirmation pop-up
- Home-screen icon = DIYSEO round logo, name "CC Directory" (commit `43d91f1`)

### Email script (in repo, but USER MUST paste + deploy — check if done)
- Removal confirm link error fixed (`directorySheet_` bug)
- All emails: no purple title box, one orange centered button
- Email footer uses spinning GIF logo
- Confirmed removals move to new **Removed** tab
- Full Form sorted oldest first; alternating row colors
- **After deploy: run `tidySheet` once from the script editor**

### Home-screen infographic (made this session, NOT in repo)
File: `save-as-app.png` (1080×1350). User has it (sent in chat).
Changes vs. old version:
- Top right: new DIYSEO round logo (cream circle, blue ring)
- Removed orange website URL bar at bottom
- Added QR code + "SCAN TO OPEN IT!" (Bangers, purple), QR in white rounded box, dark border, dark offset shadow
- QR = CC Directory app branding: purple dots, dark corners with pink centers, CC Directory app icon in middle, no dinosaur
- QR tested: decodes to `https://diyseosupport.github.io/charlotte-directory/index.html`

---

## 3. Decisions made

- **App icon = "CC Directory" draft** (purple bg, cream rounded card, pink "CC" with dark shadow, yellow "DIRECTORY" pill). Not yet applied.
- **Infographic = new logo + QR code, no URL bar.** Done (file above).
- New logo = round DIYSEO logo: cream fill, blue ring, gear + orange arrow, "DIY" blue, "SEO" orange. Has PNG (static) and GIF (60 frames, animated) versions, both 1024×1024.

---

## 4. Files the user has (put these in the repo before starting)

These were uploaded in chat but are NOT in the repo. Make folder `assets/` in the repo and drop them in:

| Put at | What |
|---|---|
| `assets/save-as-app.png` | Finished new infographic |
| `assets/app-icon-draft.png` | "CC Directory" app icon (512×512) |
| `assets/new-logo.png` | New DIYSEO round logo, static (1024×1024, transparent corners) |
| `assets/new-logo.gif` | New DIYSEO round logo, animated (1024×1024, 60 frames) |
| `assets/qr-cc-directory.png` | CC Directory branded QR code (980×980) → `.../charlotte-directory/index.html` |

Old dino QR, DIYSEO-logo QR (qr-on-brand.png), and old infographic (no QR) = deleted. Not needed.

---

## 5. NEXT STEPS (in order)

### Step A — Swap app icon to "CC Directory" (website)
1. From `assets/app-icon-draft.png`, make 3 sizes and overwrite:
   - `logos/app-icon-180.png` (180×180)
   - `logos/app-icon-192.png` (192×192)
   - `logos/app-icon-512.png` (512×512)
   - Use high-quality resize (PIL `Image.LANCZOS`). No transparent corners for iPhone (180) — keep purple bg full bleed.
2. Bump cache: in `index.html` change `href="logos/app-icon-180.png"` → `href="logos/app-icon-180.png?v=2"`; same `?v=2` on both icon `src` in `manifest.webmanifest`.
3. Commit + push to `main`.
4. Test: open site on phone → Add to Home Screen → icon shows "CC Directory". (Old installs keep old icon — must delete + re-add.)

### Step B — New logo in emails (ASK USER FIRST — not yet confirmed)
1. Resize `assets/new-logo.gif` to small (about 120×120, keep all frames + loop) → overwrite `logos/giflogo_small.gif` (or new name + update `QR_URL` in .gs line ~34).
   - GIF resize: use `gifsicle --resize 120x120` or PIL with `save_all=True, loop=0, duration=` same as source.
2. If `DIYSEO_LOGO_URL` (.gs line ~36) still shows old logo anywhere, point it at a resized `new-logo.png`.
3. Push website (so image URL is live).
4. **User must** paste `form-receiver-v28.gs` into script.google.com + deploy new version (steps in section 1).
5. Test: submit a test listing → check email footer logo.

### Step C — Directory page logo (ASK USER — maybe)
- Check if `index.html` / `form.html` show the old DIYSEO logo anywhere (search `diyseo`, `logo`). Ask user if those should become new logo too.

### Step D — Update posts + status
- Infographic is ready to attach to Nextdoor posts (main feed + owners group). Post texts are in the project note `claude/directory-status.md`.
- Update `claude/directory-status.md` in the Claude project when things change.

---

## 6. Known problems (not fixed, no fix planned)
- Google sign-in does not work inside Nextdoor app's browser → tell people: open in Safari or Chrome.
- Emails often go to spam (free Gmail sender, no own domain).
- Owners without a Google account cannot sign up.

---

## 7. How the infographic was built (to redo it)

NOTE: old base image was deleted, so script below only works if you have it. To just change things, edit `assets/save-as-app.png` directly instead.

It's a patch on the old PNG with Python/PIL (no design source file exists).
Needs: `pip install pillow pyzbar` (+ system `libzbar0`), and Bangers font:
`npm pack @fontsource/bangers && tar xzf fontsource-bangers-*.tgz` → `package/files/bangers-latin-400-normal.woff`

```python
from PIL import Image, ImageDraw, ImageFont
CREAM=(255,246,220); DARK=(26,16,51); PURPLE=(91,42,134)
im=Image.open('assets/save-as-app-OLD.png').convert('RGB'); d=ImageDraw.Draw(im)
# 1. new logo top right (old logo was at x837-976, y95-234)
d.rectangle([826,84,990,246],fill=CREAM)
logo=Image.open('assets/new-logo.png').convert('RGBA').crop((36,36,988,988)).resize((150,150),Image.LANCZOS)
im.paste(logo,(907-75,165-75),logo)
# 2. remove URL bar
d.rectangle([110,1046,990,1298],fill=CREAM)
# 3. QR + text
qr=Image.open('assets/qr-cc-directory.png').convert('RGB').crop((20,20,960,960)).resize((188,188),Image.LANCZOS)
font=ImageFont.truetype('package/files/bangers-latin-400-normal.woff',72)
lines=['SCAN TO','OPEN IT!']
tw=max(d.textbbox((0,0),l,font=font)[2] for l in lines); gap=50; box=210
x0=(1080-(tw+gap+box))//2; qy=1060; lh=78; ty=qy+box//2-lh
for i,l in enumerate(lines): d.text((x0,ty+i*lh-6),l,font=font,fill=PURPLE)
bx=x0+tw+gap
d.rounded_rectangle([bx+8,qy+8,bx+box+8,qy+box+8],radius=16,fill=DARK)
d.rounded_rectangle([bx,qy,bx+box,qy+box],radius=16,fill=(255,255,255),outline=DARK,width=5)
im.paste(qr,(bx+11,qy+11))
im.save('assets/save-as-app.png')
```
Check QR still scans: `python3 -c "from pyzbar.pyzbar import decode;from PIL import Image;print(decode(Image.open('assets/save-as-app.png')))"`

---

## 7b. CC Directory QR recipe
QR is for the APP, so it uses CC Directory app branding (NOT DIYSEO). `pip install "qrcode[pil]"`. Error correction Q, box 20, border 2, RoundedModuleDrawer dots recolored purple `#5b2a86`. Finder eyes redrawn: dark ink `#1a1033` rounded square, white ring, pink `#c2307a` rounded center. White rounded square in middle + app icon (`assets/app-icon-draft.png`) at 20% width, rounded corners.
App icon colors: purple `#5b2a86`, cream `#fff6dc`, ink `#1a1033`, pink `#c2307a`, yellow `#ffd23f`. Always test scan with pyzbar after.

## 8. User preferences (for Claude in CLI)
- Be brief. Simple steps, like for a 12-year-old. Moderate caveman talk. No explaining why.
- Ask clarifying questions when unsure.
- Ask before pushing anything live.
- Commit message end lines:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  ```
