# Phase 5 editorial workflow

This is a local, single-operator CMS for review. It has no hosted staff accounts. Keep it on loopback. Publishing here never deploys to a domain.

## Review links

- [Editor](http://127.0.0.1:3198/) for the seven product cards, images, native copy and revision history.
- [Draft](http://127.0.0.1:3199/en/) after Build preview.
- [English review](http://127.0.0.1:3196/en/) and [French review](http://127.0.0.1:3196/fr/) after Publish locally.
- [Writer inventory](native-copy.csv) with source strings, equipment fields and 16 document slots. Give the writer a copy. This file is regenerated on editor startup. Enter reviewed text in the editor. CSV import is not automatic.

## Start locally

Use Node 24 with dependencies installed in the project root. Keep each process in its own terminal. The review export requires the preview service described in [enquiries.md](enquiries.md).

    node server/editor.mjs
    python -m http.server 3199 --bind 127.0.0.1 --directory references/editor/stage/out
    python -m http.server 3196 --bind 127.0.0.1 --directory out

Build preview populates the draft server. Publish locally requires an existing out directory, created by npm run build. Avoid parallel builds and concurrent editors. Use only sample enquiry data.

## How drafts are stored

A draft (references/editor/draft.json) holds only the fields that differ from content/site.json. The editor always starts from the live content and adds those edits. Blank or missing values never replace existing text: to change a text, type the new wording. Drafts in the older full-copy format are renamed to draft-old-<time>.json and not loaded. If content/site.json changes while the editor is open, saving is refused until the page is reloaded. Run the regression tests with:

    node --test server/editor.test.mjs

## Editorial responsibilities

1. An MCA equipment editor chooses the product, edits its name, application and image description, and uploads a rights-cleared photo. Use JPEG, PNG or WebP up to 8 MB. Check the 760 × 504 crop. Save draft.
2. A native French writer enters the French fields for each card and the grouped strings for navigation, metadata, pages, specification labels, image descriptions and form feedback. The language switch preserves the page, hash and selected product ID. Unsaved form details are not transferred.
3. The reviewer selects Build preview. Open the draft link after completion. Check mobile wrapping, terminology, values, units, photo permissions and approvals. English fallback on the FR routes signals outstanding copy.
4. The local publisher selects Publish locally. The editor rebuilds an isolated copy, checks ten HTML files and updates the local export after success. For rollback, load a prior revision into the draft, review it and publish again. Keep references/editor/history and media backed up with content/site.json and public. Test revisions may contain temporary QA labels.
5. For actual production agree the host, costs, staff identities, authentication, role enforcement, retention, backups and deployment trigger with MCA. The local roles above describe tasks only. Do not expose the editor to the internet.

## Release controls

The route templates live under src/app/[locale]. A default build excludes FR until nativeApproved is set in content/site.json after independent review. Editor saves are for review and reset that flag on local publish. Review builds use MCA_REVIEW=1 and must stay private. Technical approval remains per product in src/app/catalogue.ts.

Approved documents go in public/datasheets/en or public/datasheets/fr only after manual review. The documents map in content/site.json uses keys such as en/profile or fr/dual. Values contain filename (letters, numbers, underscore or hyphen and .pdf) and approved (boolean). Keep unapproved originals outside public. The build checks file existence and approval. The profile link appears in the footer and product links on Equipment. Validate each file's version, language, size, phone opening and card match before sign-off. No client PDFs have been approved or supplied for download.

## Evidence

- Ten routes checked at 375, 390, 768, 1024, 1280, 1440 and 1920 px. Browser switches retained rental, transformers and a changed contact selection.
- Test edits and a WebP upload persisted in a draft, published to both local languages and were restored through revision history.
- An intentionally invalid staging-only TypeScript file caused a failed build. Hashes for both review equipment pages and published data stayed unchanged. The fixture was retired after testing.
- Native approval, actual staff acceptance, live hosting and all document checks remain outstanding.

