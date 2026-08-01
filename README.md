# Manash Fabrics — Invoices

A single-page invoice app for Manash Fabrics (est. 2016), styled as a cream-and-espresso
boutique editorial piece with serif typography. Built to run entirely in the browser —
no build step, no login server required.

## Features

- **PIN lock** — 4-digit PIN (`3456`) gates access on each new browser session.
- **Invoice builder** — client details, auto-numbered invoices (`MF-YYMMDD-NNN`),
  fabric line items (Ankara, Lace, Aso Oke, George Wrapper, Silk, Chiffon, Crepe,
  Guinea Brocade, Senator Material, Adire, Other…), priced per **yard** with quick-price chips.
- **Totals & discount**, editable payment details block, and a notes field.
- **Export** — print/save as a single-page PDF, export as a JPEG image (uses the
  native share sheet on phones so it can be saved straight to the photo gallery,
  with a plain download as a fallback), or share a formatted summary to WhatsApp.
- **Installable (PWA)** — Android/desktop Chrome shows an in-app "Install" banner
  (via `manifest.json` + `sw.js`); iOS Safari gets on-screen "Add to Home Screen"
  instructions instead, since iOS doesn't support automatic install prompts.
- **History** — searchable list of saved invoices; reopen, reprint, or delete any of them.
- **Sales summary** — total revenue, invoice count, yards sold, and a breakdown by fabric type.
- **Backup & restore** — export/import all data as a `.json` file; reset wipes local data
  after a double confirmation.
- **Optional cloud sync** — a private "sync code" lets invoices back up to the cloud and
  load on another device. The app works fully offline without it; invoices are always
  saved on-device first (`localStorage`).

## Running it

It's a static site — open `index.html` directly in a browser, or serve the folder with
any static file server. No build tools, no npm install required for local use.

To enable cloud sync, deploy the whole folder to [Vercel](https://vercel.com):

1. Attach a **Vercel Blob** store to the project (Storage → Create → Blob) — this sets
   the `BLOB_READ_WRITE_TOKEN` environment variable automatically.
2. Deploy. The app will call `/api/invoices` (see `api/invoices.js`) whenever a sync
   code is set in Settings.
3. In the app's **Settings → Cloud Sync**, enter any private code (e.g. `manash-shop-01`)
   and use "Push to cloud" / "Pull from cloud" to sync across devices.

Without a Vercel deployment, cloud sync calls simply fail silently and the app keeps
working from local storage only — nothing else is affected.

## Before going live

Payment details default to:

- Bank: **TAJ BANK**
- Account name: **MANASH FABRICS**
- Account number: **0004766644**

These are editable per invoice under **Payment Details**, and the defaults themselves
live in `index.html` (`#payBank`, `#payAcctName`, `#payAcctNum`) if they ever change.
The WhatsApp share message and invoice footer text are also in `index.html` if you
want to adjust the wording.

## Data & privacy

All invoice data lives in the browser's `localStorage` on each device unless you
explicitly opt in to cloud sync with a sync code. There is no analytics, tracking, or
third-party data collection beyond the optional Vercel Blob backup you control.

## Tech

Plain HTML/CSS/JavaScript, [Google Fonts](https://fonts.google.com) (Playfair Display +
Inter), and [html2canvas](https://html2canvas.hertzen.com/) (CDN, only loaded for the
"Image" export). The optional backup API is a small Vercel serverless function using
[`@vercel/blob`](https://vercel.com/docs/storage/vercel-blob).
