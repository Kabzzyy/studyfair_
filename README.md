# Study Flair · term pass

Upload the **study-flair** folder to your website (it needs https, e.g. Netlify, GitHub Pages, Cloudflare Pages). Nothing else to set up.

## Giving a learner their code
1. The learner pays KES 100 to 0757364644, then taps **Send proof on WhatsApp** in the app. You get their message with their device ID.
2. Check the money reached your M-PESA.
3. Open the app, tap the **🔓 Free** button, then **Owner login** (bottom right of that screen). Enter your password, paste their message, tap **Make code**.
4. Tap **Reply on WhatsApp** (or **Copy code**). The learner pastes it into the app and taps **Activate**.

A code works only on that learner's device and stops working at the end of the term (plus 7 days).

## Your own copy (free, unlimited)
In the Owner login panel, tap **Unlock this device as owner**. That phone or computer then has every feature with no payment and no expiry, and its button shows 👑 Owner (tap it to reopen the owner panel). Repeat on each device you use, from the same website address as the app.

## Two things to do
- **Change the password.** The first password was given to you in the chat. In the Owner login panel, use *Change password*. It downloads a new `config.js`; upload it over the old one.
- **Check the term dates.** `config.js` has a `terms` list (2027 dates are placeholders). Replace them with the official calendar, and add next year's before it is needed. The price and free limits are in the same file.

## Good to know
- There is no separate owner page any more. Your owner key sits inside `config.js`, locked by your password. Anyone can read that locked file, so choose a long password (a few random words is ideal).
- Don't edit `publicKey` or `vault` in `config.js` by hand; every code would stop working.
- If an old `owner.html` is still on your website, delete it.
- If you ever change an app file, raise `VERSION` in `sw.js` so installed phones refresh.
- Free-version limits are kept on the learner's device, so someone determined can reset them by clearing site data. They cannot make a code.
