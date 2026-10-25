# CF 2027 — standalone production build

Static site. No build step. `index.html` is the root app at `/`.

```
index.html          page shell (fonts, React 18.3.1 from jsDelivr with unpkg fallback)
app/app.js.gz       the full site (components + runtime), gzip, unpacked in the browser
assets/*.webp       bird emblem pieces (14), emblem, CBIT + DDC logos (lossless)
vercel.json         cache headers
```

## Option A: Vercel CLI (fastest, about 1 minute)
```
cd cf-2027
npx vercel@latest login          # once
npx vercel@latest deploy --prod  # accept defaults: project name "cf-2027", no build command, output "."
```
The live URL will be https://cf-2027.vercel.app (or cf-2027-<suffix>.vercel.app if the name is taken).

## Option B: GitHub
1. Push the contents of this folder to a new repo (e.g. `cf-2027`).
2. In Vercel, choose Add New, then Project, and import the repo.
3. Set Framework Preset to "Other". Leave Build Command empty and set Output Directory to `.`.
4. Deploy.

## Make it publicly viewable
In Vercel, open Project Settings, then Deployment Protection. If Vercel Authentication covers production,
set it to "Standard Protection" or turn it off. Otherwise visitors are asked to log in.
