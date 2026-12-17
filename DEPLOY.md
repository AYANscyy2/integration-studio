# Give reviewers a working link (about 5 minutes)

The site is static: `index.html` and a few `.js` files. There is no build step, no server code and no keys. Host the **contents of `dist/`** and nothing else, so the internal handoff notes stay private.

## Option A — Netlify Drop (fastest, no Git)
1. Go to https://app.netlify.com/drop and sign in. A free account is enough.
2. Drag the **`dist` folder** onto the page.
3. You get a public URL like `https://<random>.netlify.app`. Rename it under *Site configuration → Change site name*, e.g. `integration-studio-concept`.
4. Open the link in a **private window** to confirm it works signed out.

## Option B — GitHub Pages (also gives reviewers the code)
1. Create a public repo, e.g. `integration-studio-concept`. Upload the files from `dist/` to the repo root.
2. *Settings → Pages → Deploy from branch → main / root*.
3. The link is `https://<user>.github.io/integration-studio-concept/`. It can take a minute to appear.

## Option C — Vercel
`npx vercel deploy dist --prod`, or drag `dist` into a new Vercel project with **Other** as the framework and no build command.

## Before you send the link
- In a signed-out private window, run: Calendly → Analyze documentation → Count meetings per person → Generate code & test → Missing permissions → Run test → Retry as an admin (sample) → Continue to approval → tick → Approve.
- Check that the "Concept" tag in the header and the disclaimer in the footer are visible.
- The existing private Sites host has one allowed user. Reviewers will get a 403 there, so don't send that link.
