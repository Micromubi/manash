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
- **Export** — print/save as PDF, export as a PNG image, or share a formatted
  summary straight to WhatsApp.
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

Open `index.html` and fill in the real business details (also editable directly in the
app under **Payment Details** per invoice, but these are good defaults to set once):

- `payAcctName` default value ("Manash Fabrics") and bank/account number placeholders.
- The WhatsApp share message and invoice footer text, if you want to adjust the wording.

## Data & privacy

All invoice data lives in the browser's `localStorage` on each device unless you
explicitly opt in to cloud sync with a sync code. There is no analytics, tracking, or
third-party data collection beyond the optional Vercel Blob backup you control.

## Tech

Plain HTML/CSS/JavaScript, [Google Fonts](https://fonts.google.com) (Playfair Display +
Inter), and [html2canvas](https://html2canvas.hertzen.com/) (CDN, only loaded for the
"Image" export). The optional backup API is a small Vercel serverless function using
[`@vercel/blob`](https://vercel.com/docs/storage/vercel-blob).
