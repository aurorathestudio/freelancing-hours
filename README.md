<p align="center">
  <img src="images/banner.jpg" alt="Hours: time tracking for freelancers" width="100%">
</p>

<p align="center">
  <b>A calm, beautiful time tracker for freelancers and consultants.</b><br>
  Track time per client, watch your retainers fill up, and keep every session in your own Google Sheet.<br><br>
  <a href="https://eemmw.github.io/freelancing-hours/"><b>Open Hours →</b></a>
  &nbsp;·&nbsp; <a href="#get-started">Get started</a>
  &nbsp;·&nbsp; <a href="#connect-a-google-sheet">Connect a Google Sheet</a>
</p>

---

## Why Hours

Most time trackers are built for teams, need an account and cost a monthly fee. Hours is built for one person billing a handful of clients.

- **Free, with no sign-up.** Open it and start tracking. No account, no subscription, no ads.
- **Private by design.** Your hours live in your own browser, and optionally in your own Google Drive. Nobody else ever sees them.
- **Thinks in days, not just hours.** Day rates, retainer blocks and day packages are first-class, the way consultants actually sell their time.
- **One file.** The whole app is a single `index.html`. Download it, host it, change the colours, make it yours.
- **Pleasant to use every day.** A quiet, editorial design that works in light and dark mode, on desktop and phone.

---

## What it does

<img src="images/timer.jpg" alt="The timer and retainer meters" width="100%">

### ⏱ One tap to start
- Start, pause and stop a timer per client, with a short note on what you're working on.
- Each client has its own chip: tap one to start, tap another to switch mid-task.
- See what you've earned so far while the timer runs.
- Forgot to start it? Add or edit sessions by hand afterwards.

### ◐ Retainers and day packages at a glance
- **Retainer blocks:** set "6 days for €5,400" and a meter shows days used and left. Start a new block when the next invoice goes out.
- **Day packages:** sold 8 days of strategy work? Enter the days and track what's used, what's invoiced and what's still to invoice.

<img src="images/summary.jpg" alt="Weekly summary and session log" width="100%">

### ▤ See where the week went
- Hours, days and money earned per day, week, month or all time, broken down by client and rate.
- A clean session log grouped by day.
- **Export to CSV** for invoices or your accounting tool.

<img src="images/clients.jpg" alt="Clients and rates" width="100%">

### ✦ Your clients, your rates
- Day rates, hourly rates or retainer blocks, and as many rates per client as you need (for example "Strategy" and "Workshops").
- Choose your currency, how many hours make a day, and whether to round sessions up to 6, 15 or 30 minutes.
- Archive finished clients without losing their history.

<img src="images/sheet.jpg" alt="Sessions appearing in a Google Sheet" width="100%">

### ⇄ Live in your own Google Sheet (optional)
- Connect a Google Sheet once, and every session appears as a row seconds after you stop the timer.
- Edits and deletes are mirrored too, so the sheet always matches the tracker.
- Build invoices, pivot tables or charts on top of it. It's your sheet, in your Drive.

<img src="images/dark-mobile.jpg" alt="Dark mode and phone layout" width="100%">

### ☾ Day or night, desk or phone
- Follows your system's light or dark mode automatically.
- Works on your phone too: add it to your home screen for one-tap tracking.

---

## Get started

**Use it online:** open **[eemmw.github.io/freelancing-hours](https://eemmw.github.io/freelancing-hours/)**, add your first client under *Clients & rates* and press **Start**.

**Or keep your own copy:** download `index.html` and open it in your browser. That's the whole app.

### Your data
Everything is saved in the browser you use (`localStorage`). Nothing is sent anywhere unless you connect a Google Sheet.
That also means your hours stay in that one browser on that one device, and clearing your browser data deletes them.
So either connect a Google Sheet or export a CSV now and then.

---

## Connect a Google Sheet

Send every session to a Google Sheet in your own Google Drive. The data goes straight from your browser to your Drive and never passes through anyone else's server.

One-time setup, about 10 minutes:

1. Open [sheets.new](https://sheets.new) to make a new Google Sheet and give it a name, for example "My hours".
2. Go to **Extensions → Apps Script**. Delete the code that's there, paste in [`google-sheet/Code.gs`](google-sheet/Code.gs)
   (or use the **Copy script** button in Hours), and click **Save**.
3. Click **Deploy → New deployment**. Click the gear next to "Select type" and pick **Web app**.
   Set **Execute as: Me** and **Who has access: Anyone**, then click **Deploy**.
4. Google asks for permission. Click **Authorize access** and pick your account. When it says
   "Google hasn't verified this app", click **Advanced → Go to (your project)** and then **Allow**.
   That warning is normal for your own scripts.
5. Copy the **Web app URL** (it ends in `/exec`), paste it into Hours under **Google Sheet** and click **Connect**.
   Everything you've logged so far is sent straight away.

**Good to know**

- "Who has access: Anyone" is needed because the tracker isn't signed in to Google. It means anyone who has the URL
  could add rows to that sheet, so keep the URL to yourself. For extra safety, put a password in the script's
  `const KEY = ""` line and type the same key in Hours.
- If you're offline or the sheet can't be reached, sessions wait and are sent once you're back online.
- Treat the "Time log" tab as a mirror of the tracker: edit sessions in Hours, not in the sheet, or the next sync
  will overwrite your change. Add your own tabs for invoices and charts that read from it.
- If you change the script later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

---

## Make it yours

All colours and fonts are CSS variables at the top of `index.html`: `--gradient` for the signature gradient, `--bg` and `--surface` for the backgrounds, `--font-display` for the headings.
Change a few lines and it matches your own brand.

To host your own copy: fork this repository, then go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
A minute later it's live at `https://<your-username>.github.io/<repository-name>/`.

---

## License

MIT. Use it, change it, share it. See [LICENSE](LICENSE).
