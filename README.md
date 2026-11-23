# CyberFest 2027

CyberFest 2027 is a cybersecurity conclave hosted by the Digital Defence Club at CBIT, Hyderabad on 29–30 January 2027. The site includes CTF, Hackathon, workshops, the agenda, prizes, and registration information.

## Run locally

With Node.js 22 or newer:

```sh
git clone https://github.com/Kritt29/cf-2027.git
cd cf-2027
node tools/serve.mjs
```

Open http://localhost:5174/. Use `node tools/serve.mjs 4193` if port 5174 is busy. Press Ctrl+C to stop the server. React and fonts load from external CDNs.

## Make changes

- Edit templates, styles, and behavior in `src/`. Schedule lives in `src/Schedule.html`, `src/Schedule.css`, and `src/Schedule.js`.
- Run `node tools/build.mjs` to regenerate `index.html` and the scripts in `app/`.
- Refresh the preview and commit the source and generated files together. No dependency install or build is needed to serve a fresh clone.

Vercel serves the repository root using the existing static configuration. See [DEPLOY.md](DEPLOY.md) for the preview and release workflow.
