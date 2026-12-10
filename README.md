# Perfect Global Solutions - Website

React + Vite + Tailwind CSS. 5 pages. Contact form sends email through SMTP using a Netlify Function.

## 1. Run on your computer (Node 20.19 or newer)
    npm install
    npm run dev            # pages only; the contact form will NOT send here

To test the contact form: copy `.env.example` to `.env`, fill it in, then run
    npx netlify-cli dev    # open http://localhost:8888

## 2. SMTP settings (check your email provider's help page)
| Provider         | SMTP_HOST            | SMTP_PORT |
|------------------|----------------------|-----------|
| Hostinger        | smtp.hostinger.com   | 465       |
| Zoho (India)     | smtp.zoho.in         | 465       |
| Google Workspace | smtp.gmail.com       | 465       |
| Microsoft 365    | smtp.office365.com   | 587       |

- SMTP_USER = full business email address.
- SMTP_PASS = an app password if your provider offers one.
- Some free email plans do not allow SMTP. Microsoft 365 may need SMTP AUTH switched on.
- Never put the password in the code or on GitHub.

## 3. Go live free on Netlify
1. Create a **private** GitHub repository and upload this folder (`.env` is already ignored).
2. netlify.com > Add new project > Import from GitHub. Build settings are read from `netlify.toml`.
3. Add SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO under Environment variables.
4. Redeploy, then send a test enquiry from the Contact page.

## 4. Connect your domain
1. Netlify > Domain management > Add your domain.
2. At your domain company, add ONLY the A and CNAME records Netlify shows you.
3. **Do not delete or change MX or TXT records**, and keep the current nameservers,
   otherwise the business email can stop working.
4. HTTPS is issued automatically.

## 5. Security
Included: HTTPS/HSTS, Content-Security-Policy and other headers, server-side validation,
rate limit (5 per minute per IP), spam honeypot, same-origin check, size limit,
plain-text email, TLS-only SMTP, secrets kept in environment variables.

You should also: turn on 2-step login for GitHub, Netlify, email and domain accounts,
turn on domain lock, and run `npm audit` now and then.

## Free plan limit
Netlify Free has a monthly credit limit (300 at the time of writing) and the site pauses
if it is used up. Each production deploy costs 15, so group your changes.

## Edit content
- Phone, email, address, social links: `src/config.js`
- Colours: `src/index.css`
- Page text: `src/pages/`
- Images: `public/img/` (replace with original high-quality files, same names)
