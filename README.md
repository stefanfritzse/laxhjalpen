<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/9d76962f-bd7b-4ac6-a647-00627683f056

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


# Stefan Fritz - AI Personal Site

Following is info for the personal website hosted at [stefanfritz.se](https://stefanfritz.se).

## Hosting Details
- **Host:** Raspberry Pi 5 (`192.168.1.230`)
- **Web Server:** Caddy
- **Tunnel:** Cloudflare Tunnel
- **Remote Path:** `/var/www/stefanfritz`

### Prerequisites
- Windows: SSH private key at `C:\ProgramData\SambandsCentral\ssh\id_ed25519`.
- Linux: SSH private key at `~/.ssh/id_ed25519_sambandscentral` (auto-detected by `deploy.py`).
- Override key path with `DEPLOY_SSH_KEY` if needed.
- The user `stefan` on the Pi has been granted group ownership of the web directory, allowing direct file transfers without `sudo`.

## Project Structure
- `index.html`: Main HTML structure.
- `style.css`: All styling, animations, and responsive rules.
- `script.js`: Interactive elements (parallax, scroll reveal).

