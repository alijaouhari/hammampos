# HammamPOS: to do

Last updated: 2 Dec 2026. Current version: 2.8.46 (installed from the dashboard, tonight).
Rule until the test month ends (31 Dec): fixes only, no new features. New work starts in January.

## Rules for every new feature below

1. **Each one has an on/off switch in Settings.** Off means it does nothing and shows nothing
   (no screens, no alerts, no background work). Default for existing hammams: decided per item.
2. **Built as a plugin candidate:** self-contained module, its own settings, its own tables or data,
   connected to the app through one small interface, so it can be sold, switched on or left out
   for a client without touching the core selling app.
3. **Works for any number of hammams** (not only the current two): nothing hard-coded to a name or a count.
4. Tests, the update test in the release script, then a report and the owner's OK before a release.

## Approved ideas (all approved on 2 Dec 2026)

| # | Idea | Notes |
|---|---|---|
| 1 | **Nightly summary notification** | One per hammam each night: sales, tickets, expenses, cash expected, vs a usual day. Replaces the daily email that Gmail blocks. |
| 2 | **"No sales" alert** | Hammam open, but no ticket for a few hours on a day that normally has sales (app not open, printer down, tickets not recorded). |
| 3 | **Monday summary** | Last week vs the one before, for all hammams: sales, expenses, wood share, what stood out. |
| 4 | **Wood price watch** | Price per kg of each purchase, alert on a jump, wood as a share of sales over time. |
| 5 | **Hammams side by side** | Sales per ticket, expenses % and wood % of sales, per month. Any number of hammams, not just two. |
| 6 | **One-click restore from the cloud backup** | For a dead or stolen PC. Also needed for the commercial version. Test a restore first (see below). |
| 7 | **Read-only dashboard login** | For an accountant or partner: sees figures and monthly reports, cannot change anything. |
| 8 | **Stronger dashboard login** | A second step (phone passkey). The dashboard holds all the money data behind one password. |
| 9 | **Staff advances** | Not used today (no advances are given), but wanted. Per person: advances during the month and what is left at payday. Design with the owner before building. |
| 10 | **Maintenance reminders** | Recurring non-money tasks (boiler cleaning, pipes, water heater servicing), reminder when overdue. Fits with the parked temperature probes. |
| 11 | **Subscriptions / multi-visit passes** | Not used today, maybe in the future. Keep it as a later plugin. |

Suggested order when work restarts: 1, 2, 6, then 3, 4, 5, 7, 8, then 10, 9, 11.

## Planning and forecasts (waiting for the books)

- Goal: expected tickets for next week, 2 weeks, the month, and the season, as a range (low, likely, high), with the
  events and weather behind it; wood: when the current load will probably run out, so the owner calls the supplier in time.
- Data in hand: tickets, expenses, wood purchases (date, weight, type, price) since 20 Nov 2026; closed days via the day status.
- No wood stock counting (loads are about 2 tons, used until nearly empty). Use the time between deliveries instead.
- Needs: about 3 years of daily sales from the owner's books (tickets or DH, by category, closed days marked).
  The owner says when to prepare the Excel sheet. Imported history goes in its own table, never touching tickets, cash or zakat.
- Then a backtest (predict known weeks from earlier years) BEFORE building the dashboard page.
- Weather: free service, past days included. **City of each hammam asked in the first setup wizard** (Temara = el Houda,
  Skhirat = el Fath); set on the two existing PCs when this starts. Postponed by the owner.
- Calendars: religious events (Islamic calendar, compare by event, not by date), school calendar, public holidays, local events.
- Fresh start on 1 Jan: decided NOT to wipe data. Keep going; use opening balances if the money books need a clean start.

## Next, in order

1. Install 2.8.46 from the dashboard (الأجهزة, install on all hammams), then check both PCs, the first cloud backups
   (download from the dashboard) and the zakat days already ticked.
2. Test a restore once: put a downloaded cloud backup in a sandbox and compare tickets, money and wood with the PC.
3. In each PC's settings, expense types: choose which wages repeat (so a missing or doubled wage is flagged).
4. Test month ends 31 Dec: owner uses it as is and reports anything that looks wrong.

## On site

- Modem WiFi off (both PCs are on cable now, each already running with the WiFi stick disabled or unplugged).
- El Houda: unplug the USB WiFi stick (it is only disabled in Windows).
- Both PCs: non-admin Windows login for the sellers; block Chrome and Edge (Windows policy, or the firewall);
  internet only for HammamPOS, AnyDesk and Tailscale. Can also be done over Tailscale if the owner wants.

## Later / open

- Daily report email from the PCs: Gmail needs 2-Step Verification and an app password.
- Wood stock: not tracked (wood used); only needed if the owner ever wants stock counts.
- Old zakat code in the collection history window (unused, can be removed).
- Kiro Web help (to discuss).
- HammamPro / commercial version: separate accounts and workspace; Vercel signup failed ("too many requests"); pricing,
  installer, add-ons. Temperature probes (ESP32 + PT100) parked as a later add-on.
- Release script: now stops with a clear message on a real failure; first release attempt of 2.8.46 stopped on a Node
  test-runner crash (not a failing test): if it repeats, retry the step or run the tests twice in the script.
