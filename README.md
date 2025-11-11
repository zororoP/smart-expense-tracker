Smart Expense Tracker — LocalStorage Web Version
==================================================

This is a lightweight, dark-theme, browser-only version of the Expense Tracker developed for Nitesh Pathak (LNCT UNIVERSITY, LNCDBTC21059).
It uses the browser's Local Storage so each user's data is private to their browser.

How to use
----------
1. Extract the ZIP and open `index.html` in your browser (double-click). No server or Java needed.
2. Add expenses: category, amount (₹), date, optional note.
3. Export: click Export JSON to save your data. Import to restore.
4. Clear All: deletes all expenses from this browser's storage.

Files
-----
- index.html — the main web page
- style.css — dark theme styles
- app.js — JavaScript handling LocalStorage, UI, and export/import
- README.md — this file

Notes
-----
- Data is stored only in your browser. If you open the page on another device, you will see a different set of expenses.
- This is ideal for quick demos and college submission when you want privacy per user without authentication.
