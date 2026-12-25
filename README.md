# Khushwant Maurya — Portfolio refresh

A responsive, project-led portfolio prepared for the existing GitHub Pages address:

**https://khushwanmaurya.github.io**

The site is built with HTML, CSS and JavaScript. Portfolio content is stored in one editable JSON file at `content/portfolio.json`. Decap CMS provides a browser-based editor at `/admin/`, so you can add or update entries without modifying the website code.

## Included in this package

- Responsive, dark editorial design for mobile and desktop.
- Project case studies with challenge, contribution, implementation, outcome, photographs, repository and demo-video links.
- Sections for internships, research presentations, events/training, awards, certificates, education, skills and leadership.
- A profile editor for your introduction, portrait, contact links and résumé.
- A Decap CMS administration page at `/admin/`.
- Existing GitHub media reused by path: profile photograph, medicine-dispenser photograph, digital-clock photograph, function-generator photograph and three certificate PDFs.

## One-time setup before the CMS can log in

GitHub Pages is static hosting. Decap Turbo provides sign-in and commits the changes you make in the editor back to the GitHub repository.

1. **Back up the existing repository first.** Download a ZIP of the current repository or create a backup branch. Preserve the existing `CNAME`, GitHub Actions workflows and all media folders.
2. Open the repository that publishes the existing site: `khushwanmaurya/khushwanmaurya.github.io`.
3. Upload the contents of this package (not the enclosing `khushwant_portfolio_refresh` folder) into the root of that same repository on its `main` branch. The existing root `index.html` will be replaced; keep all other existing media and certificate folders. Do not delete the existing `Project_and_myPics`, `Certificates_Pics`, `Certificate_pdf`, `My_Resume.pdf` or other files. The website continues to use the same domain and GitHub Pages settings.
4. Open [Decap Turbo](https://turbo.decapcms.org/), create an account, and connect the GitHub account that owns this repository. Install/authorize the Decap Turbo GitHub App for this repository.
5. In Decap Turbo, create a site with these settings:
   - Repository: `khushwanmaurya/khushwanmaurya.github.io`
   - Branch: `main`
   - Config path: `admin/config.yml`
   - Admin interface URL: `https://khushwanmaurya.github.io/admin/`
6. The supplied `admin/config.yml` is already filled with your Site ID: `1fbda577-0f4b-4622-9c35-d2ee48aec892`. Do not replace it. Upload the package contents to `main` as described above.
7. Invite your own email address as an editor in Decap Turbo. After GitHub Pages publishes the update, open **https://khushwanmaurya.github.io/admin/** and sign in.

The Turbo backend uses the Site ID to identify your site. Do not add a GitHub personal access token, OAuth secret, or other private credential to this public repository. The GitHub connection in ChatGPT and the Decap Turbo CMS connection are two separate integrations.

## How to update the portfolio after setup

Open `/admin/`, sign in and open **Portfolio Manager → All Portfolio Content**. That editor contains the profile and all content lists:

- **Add a project:** Add an entry under Projects. Fill in the overview, challenge, your own contribution, implementation, outcome, technologies, photographs, repository URL and demo-video URL. Mark only one project as featured to give it the larger card.
- **Add a certificate:** Add an entry under Certificates & Memberships. Enter the issuer, title and description, upload the PDF, and optionally upload a preview image or add a verification URL.
- **Add research or a presentation:** Add an entry under Research & Presentations. Include the event, date, mentor, short abstract and paper/poster link.
- **Add an event or workshop:** Add an entry under Events & Training. You can list participation even if the event did not result in an award.
- **Add an internship:** Add an entry under Internships & Experience and describe your actual responsibilities and tools.
- **Update your profile or résumé:** Edit the Profile fields. Upload a new photograph or résumé PDF and update your education, skills, languages and social links.
- **Add a demonstration video:** Upload the video to YouTube (or another stable video host) and paste its public URL into the project's demo-video field. Avoid committing large video files to the Git repository.

Uploaded images and certificate PDFs are saved into `assets/uploads/` in your GitHub repository. The public website uses those paths after deployment; a separate storage account is not required for ordinary portfolio-sized files.

## Existing files reused by this design

- Profile photograph: `Project_and_myPics/khush_pic.jpg`
- Medicine dispenser: `Project_and_myPics/IMG-20251017-WA0020.jpg`
- Digital clock: `Project_and_myPics/IMG_20250522_054622_275.jpg`
- Function generator: `Project_and_myPics/1743007880797.jpg`
- Résumé: `/My_Resume.pdf`
- Hackathon certificates: `Certificate_pdf/Nimesha_Hackathon.pdf`, `Certificate_pdf/Aravali_ideathon.pdf`, `Certificate_pdf/MSIT_Envisage4.0.pdf`

The smart autonomous vehicle and energy-meter project cards are ready for their own photographs and video links to be added from the editor.

## Content accuracy checks before publishing

The two résumé PDFs contain conflicting details, so ambiguous values have been omitted or kept broad:

- CGPA appears as **7.24/10** in the six-page résumé and **7.5/10** in the one-page résumé. The website does not publish a CGPA.
- Techno Trendz internship dates differ between the detailed and one-page résumé. The site uses the broad label **2025–2026** until exact periods are confirmed.
- Smart Medicine Dispenser and Smart Autonomous Vehicle project date ranges differ. The cards do not publish start/end dates.
- The detailed résumé lists separate IIC and IEI project-competition awards. Both are included once, avoiding the duplicated IEI entry in the one-page version.

Please verify the disputed details before adding precise dates or CGPA. Avoid publishing your date of birth, full residential address, personal reference contact details or other information not needed in a professional portfolio.

## Local preview (optional)

With Python installed, run this from the project directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. The page loads the compressed CSS and JavaScript assets and reads `content/portfolio.json`. The CMS login will not work locally until the Decap Turbo site is configured with the deployed site's admin URL.
