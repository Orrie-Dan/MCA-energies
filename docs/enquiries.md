# Phase 4 enquiry handoff

The review export uses a local Node 24 process with no outbound delivery. The static export and service run separately. Use sample data only.

## Run locally

From the project root, in one PowerShell terminal run:

    $env:MODE='preview'
    node server/enquiries.mjs

In another terminal run:

    $env:NEXT_PUBLIC_ENQUIRY_URL='http://127.0.0.1:3197/enquiries'
    $env:NEXT_PUBLIC_ENQUIRY_PREVIEW='1'
    $env:MCA_REVIEW='1'
    npm run build
    python -m http.server 3196 --bind 127.0.0.1 --directory out

Visit http://127.0.0.1:3196/en/contact/?equipment=container. Do not upload this review export. Run node server/test.mjs for simulated inbox tests. Run python references/qa/phase4.py against the local servers with Playwright and Edge.

## Before live delivery

- Confirm all office details with MCA. Add phone (international format), email, whatsapp (international number) and mapPin (verified coordinates as a string) to each offices entry in src/app/content.ts. Without pins the page labels the maps as city overviews. Validate the actual map locations and WhatsApp recipients on mobile.
- Obtain the country allocation, fallback inbox and sending domain. Preview rules AE to Dubai and CI to Abidjan are fixtures only. All remaining test countries use a simulated fallback.
- The proposed email transport is Resend. No provider account has been created. Confirm the provider with MCA. Verify the sender and supply server-only MODE=live, SITE_ORIGIN (exact HTTPS origin without trailing slash), FROM (bare address), RESEND_API_KEY, DUBAI_INBOX, ABIDJAN_INBOX, FALLBACK_INBOX and COUNTRY_ROUTES (JSON object mapping uppercase ISO country codes to dubai or abidjan). Use a private environment, never a public frontend variable for these settings.
- Run node server/enquiries.mjs on Node 24 with src/app/catalogue.ts and countries.ts available. Configure HOST and PORT for the chosen host. Expose /enquiries via HTTPS. Apply a per-client limit at the trusted edge. The built-in ten requests per minute counter uses the direct socket peer, so a proxy can cause visitors to share a quota. Resolve proxy handling before launch.
- In a fresh build environment omit MCA_REVIEW and NEXT_PUBLIC_ENQUIRY_PREVIEW. Set NEXT_PUBLIC_ENQUIRY_URL to the approved HTTPS endpoint. A missing endpoint disables submission. Keep the site private until launch approval.
- With explicit permission, verify controlled mailbox receipt and reply-to for each route before enabling customer traffic. Provider acceptance alone does not verify inbox delivery. Add approved French form copy and repeat tests during localisation.

