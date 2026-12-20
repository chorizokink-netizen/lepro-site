# LEPRO — DROP 001

A fully static, responsive fashion editorial site built as a bespoke LEPRO adaptation of the information architecture reviewed from the local public GUIDI snapshot.

## Pages
- `index.html` — homepage
- `collection.html` — exactly one look in the catalog
- `product.html` — one editorial product detail page with six photographs, interactive gallery and honest pre-launch information

## Launch
Upload the **contents** of this folder to the configured document root of `lepro.lppl.design` on your existing hosting. No build step or external package manager is required. All image files are under `assets/`.

You can test locally using `python -m http.server 8080` in this folder and open `http://localhost:8080`.

## Domain / DNS
The site **has not been connected to the domain**. Do not edit the existing `lppl.design` DNS or document root. Create a separate subdomain/virtual host/document root when the owner approves. OVH DNS nameservers were detected, but the web hosting configuration has not been verified.

## Honest product status
One presentation / one look only. No invented price, availability, sizes, payment checkout, or materials. The CTA goes to the public LEPRO Instagram profile for inquiries. Before commercial launch, confirm the official product description, name, size matrix, price, shipping, returns, checkout provider, and image rights.

## Images
The original LEPRO editorial photos supplied in the conversation were used in this downloadable bundle. White-background studio packshots can be substituted later without changing the layout.

## GitHub
Source project is prepared for the `lepro-launch` branch of `chorizokink-netizen/cloud-relay-deploy-test`, with the static site in `lepro-site/`. Avoid merging into `main` or changing existing host integrations until deployment is confirmed.
