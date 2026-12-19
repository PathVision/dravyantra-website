# Content and maintenance guide

## Contact configuration
The confirmed email is office@pathvision.in. The user-provided Google Maps share link is included unchanged. Phone, GitHub and LinkedIn are intentionally blank because official public details were not supplied. To add them, edit config and implement/display only confirmed links (phone is already supported by the contact template). Before launch, select a form provider, create a form with the matching field names (name, email, organisation, category, message, consent), configure the verified recipient, spam controls, data retention and allowed website origin as appropriate.
Set formEndpoint to its HTTPS endpoint, e.g. the actual provider-specific public submission URL. Never place private API keys or credentials in static source. The provider must accept a browser POST using FormData and CORS, and return an appropriate HTTP success status. The UI only confirms submission when a successful HTTP response is returned. Until configured it provides a download fallback and direct email.
Update the enquiry consent wording and publish an appropriate privacy notice after confirming provider data processing and applicable requirements.
 
## Evidence control
Keep all development status accurate. Update R&D as milestones are completed. Do not claim fleet customers, signed partnerships, certifications, quantified savings or production capability without documentation. If later adding real metrics, include their sample size, baseline and field-validation limitations. Replace synthetic data or generated illustrative imagery only with authorized assets and clear captions. The four prospective fleet discussions are summarized without numbers as requested. No fleet testing has been claimed.
 
## Brand assets
Use the SVG symbol or wordmark files on high-contrast backgrounds. More detailed brand guidance is in brand.md.
 
## Publishing checklist
- Set the canonical HTTPS site URL and rebuild (sitemap generated automatically).
- Confirm official founder details, team role descriptions and optional photos.
- Confirm email, external form endpoint, live delivery, spam protection and mobile submission.
- Verify the Google Maps link opens the intended location.
- Use Chrome/Firefox/Edge and Safari as available. Test widths 390, 768, 1024, 1440 px; navigation, keyboard and escape key, all links, images, no overflow or overlapping text. Test with keyboard Tab and visible focus.
- Try synthetic demonstration with each vehicle and several diesel prices and idling scenarios; inputs should update figures and preserve the synthetic-data disclosure.
- Test blank, invalid, valid and failed submissions, and the download alternative.
- Run npm run build and npm test before every publication.
