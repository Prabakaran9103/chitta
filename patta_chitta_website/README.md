# Patta / Chitta Website (Vercel-ready)

This is a browser-based website, not a local Python app. It has no npm dependencies and uses one Vercel serverless function as a secure API proxy.

## Deploy without installing packages locally

1. Create/sign in to a Vercel account at https://vercel.com/.
2. Create a new GitHub repository and upload the contents of this folder, OR use Vercel's dashboard to import the repository.
3. In Vercel, import the project. It should detect the static HTML and `/api` function automatically.
4. In Project Settings → Environment Variables, add:
   - Name: `LANDLENS_KEY`
   - Value: your own LandLens API key
   - Apply to Production (and Preview if needed).
5. Deploy. Open the generated `*.vercel.app` address on phone or laptop.

## API key and access

You must obtain your own LandLens API key from Verified.RealEstate. Account registration may require OTP. The key is stored as a server-side environment variable and is never sent to the browser. Do not paste your API key into `index.html`, share it, or commit it to GitHub.

This website does not circumvent OTP, CAPTCHA, account verification, or government access restrictions. It only avoids asking for an OTP on every lookup if the provider's API key permits the requested API call.

## API integration assumptions

The serverless endpoint currently calls:
`POST https://verified.realestate/api/v1/tools/fetch_land_record`

It sends a Bearer API key and forwards the submitted JSON fields:
`record_type`, `district_code`, `taluk_code`, `village_code`, `patta_number`, `survey_number`, `sub_division`, `ward_code`, `block_code`.

These endpoint, authentication, and field names must match the current LandLens documentation and your account permissions. If the provider has changed its API contract, the backend function needs to be adjusted. The site only displays a PDF link if the API response includes a secure HTTPS document URL.

## Notes

- District/Taluk/Village inputs currently accept codes, not names. Use the provider's documented revenue-directory endpoint to obtain codes; do not guess.
- The website is an independent client, not an official Tamil Nadu Government site.
- A stored ownership snapshot is not necessarily an official certificate.
- Do not use it for bulk collection of landowner information.
