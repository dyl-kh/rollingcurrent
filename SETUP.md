# Rolling Current publishing guide

## Connect the website

1. Confirm the public business email in `src/data/contact.ts`. It also appears in the contact section and on submission errors.
2. Create a form at [Web3Forms](https://app.web3forms.com/) using the recipient's business inbox. Verify that inbox and copy the form access key. This public key goes into the browser bundle. Never use an email password or private API token here.
3. In [GitHub Actions variables](https://github.com/dyl-kh/rollingcurrent/settings/variables/actions), add a repository variable named `VITE_WEB3FORMS_ACCESS_KEY`. For local testing put the same variable in `.env.local` and restart Vite. Without the key the form offers an email draft.
4. Publish the reviewed changes to main, including the root `.pages.yml`, `content/`, `public/`, source files and deployment workflow. Keep local environment files and generated dist files out of the commit. If the key changes after deployment, run the Pages workflow again.
5. Sign into [Pages CMS](https://app.pagescms.org/) with GitHub. Install its GitHub App for this repository, open the main branch and check Configuration for errors. Invite Liam as a collaborator by email.
6. Verify an edit on the live site after the Pages deployment completes. Test a service enquiry and a build enquiry with the inbox owner's agreement. Check receipt, spam folder, subject, contact fields and reply address. A successful website message confirms acceptance by Web3Forms, not inbox delivery.

## Editing in Pages CMS

Saving on main starts a public deployment. Allow the workflow to finish before refreshing the site.

- **Gallery builds** — Choose a unique title. Keep the filename stable once published so links continue to work. Match the category spelling to reuse a gallery filter. Upload a cover, then add extra photos with descriptions. Add build sheet sections and individual checklist items. Select the services used.
- **Services** — Choose a unique URL name using lowercase letters, numbers and hyphens. Keep it unchanged. Remove references in gallery builds and related services before deleting a service.
- **Homepage** — Tick featured on builds and services. Lower display numbers appear first. The homepage shows up to three featured builds and all featured services. The gallery gives the first build the large card.
- **About us** — Replace the placeholder photo with a landscape photo. Leave a blank line between story paragraphs.
- **Media** — Resize large originals before uploading. Files in public/uploads are public. Check you have permission to publish each photo.

Changing the displayed email address does not redirect form submissions. To change delivery, verify the new destination with Web3Forms, update the repository variable and rebuild.
