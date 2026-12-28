# Khushwant Maurya — Embedded Systems & IoT Portfolio (2026)

A project-led engineering portfolio built for the existing GitHub Pages address:

**https://khushwanmaurya.github.io**

The design uses a warm editorial layout, Plus Jakarta Sans typography, a restrained olive accent, responsive project cards, animated reveal-on-scroll, a reading-progress indicator, and accessible reduced-motion behaviour. It is intentionally built around engineering evidence rather than a generic personal landing page.

## Current sections

1. Hero profile and two separate résumé downloads.
2. Selected projects with the requested demonstration-video order and source links.
3. Three internship terms: two Embedded Systems Internships at Techno Trendz and the BCH Electric industrial internship.
4. Four research / poster presentations.
5. Hackathons, awards, debate and quiz recognition.
6. Certificates, IEI professional memberships, IEI ₹45,000 project funding, NPTEL courses and training records.
7. Education, technical toolkit, leadership, languages and contact.

## Project video order

- Latest IoT Smart Medicine Dispenser demonstration: https://youtu.be/WCXi2GieFeE?si=LPLbEoTixwrba8Du
- Earlier fifth-semester Medicine Dispenser: https://youtu.be/ox_g9S6LETk?si=UccwWTOLyHQwTmOB
- Smart Energy Meter: https://youtu.be/HE8u3w8vODk?si=CspDeVd8ehqmyPC7
- DIY Digital Clock: https://youtu.be/1aytkT7s9E8?si=IqQ08uLzTD6At5r_
- AI & IoT Elephant Movement / HEC SIH25167: https://youtu.be/Zx-i8s5OGcU?si=texSGMbT0Hv5_Erz
- Cable Specimen: https://youtu.be/Aqyjc61sweA?si=6jjUtwJCD32wBGE8

Additional channels and content:
- TechJunctionhub: https://www.youtube.com/@TechJunctionhub
- Shorts: https://www.youtube.com/@TechJunctionhub/shorts
- LinkedIn: https://www.linkedin.com/in/khushwant-maurya/
- GitHub: https://github.com/khushwanmaurya

## Repository files

- `index.html` — page structure and accessible navigation.
- `styles.css` — responsive editorial visual system and motion.
- `app.js` — loads content JSON and renders entries.
- `content/portfolio.json` — all editable profile, projects, internships, research, events, awards and certificate metadata.
- `admin/config.yml` and `admin/index.html` — Decap CMS setup.
- `assets/resumes/` — detailed and one-page résumé PDFs.
- `assets/uploads/` — destination folder for images and certificate files uploaded through CMS.

## CMS workflow

The CMS is configured for Decap Turbo GitHub backend. The Site ID is already present in `admin/config.yml`; the site dashboard must continue to point to:

- Repository: `khushwanmaurya/khushwanmaurya.github.io`
- Branch: `main`
- Config path: `admin/config.yml`
- Admin URL: `https://khushwanmaurya.github.io/admin/`

After deployment, open `https://khushwanmaurya.github.io/admin/`, sign in and use the Portfolio Manager. You can update the hero, two résumé links, project demonstrations, gallery, internship experience, research, training, awards and certificate evidence without editing code. CMS saves commit changes to the selected Git branch and trigger GitHub Pages deployment.

## Certificate upload order / recommended filenames

Upload official scans as PDF wherever possible. In the CMS, open **Portfolio Content & Evidence → Certificates, licences & memberships** and add a new record. Fill in title, issuer, type, validity / score / funding amount, description, upload PDF and (optionally) preview image or verification URL. Keep one record per credential.

Recommended files to upload in this order:

1. `IEI_Project_Funding_45000.pdf` — IEI funding / sanction certificate for ₹45,000.
2. `IEI_Student_Membership.pdf` — IEI student professional membership (validity stated through Feb 2032 in the detailed résumé).
3. `IEI_Students_Chapter_Membership.pdf` — Students’ Chapter certificate (stated valid through 2027).
4. `NPTEL_AI_for_Investments_IIT_Kanpur.pdf` — 52/100.
5. `NPTEL_Polymer_Process_Engineering_IIT_Roorkee.pdf` — 67/100.
6. `NPTEL_Operations_Supply_Chain_IIT_Madras.pdf` — 60/100.
7. `NPTEL_Dairy_Food_Process_IIT_Kharagpur.pdf` — 69/100.
8. `Techno_Trendz_Internship_Jun_Jul_2026.pdf` — second internship certificate.
9. `Techno_Trendz_Internship_Nov_Dec_2025.pdf` — first internship certificate.
10. `BCH_Electric_Internship.pdf` — paid electrical wireman internship.
11. `Counter_UAV_Training_Aug_2026.pdf` — 10-day training certificate.
12. `Robotic_Operations_Application_40_Hours.pdf` — value-added course.
13. `IDEATHON_2026_First_Prize.pdf` — award certificate.
14. `IIC_Project_Competition_Third_Prize.pdf` — award certificate.
15. `IEI_Project_Competition_Third_Prize.pdf` — award certificate.
16. `NexHack_2025_Top_20.pdf` — finalist proof.
17. `Debate_Quiz_Achievements.pdf` — only if consolidated proof exists.

Already stored in the repository and linked:
- `Certificate_pdf/Nimesha_Hackathon.pdf`
- `Certificate_pdf/Aravali_ideathon.pdf`
- `Certificate_pdf/MSIT_Envisage4.0.pdf`

Only upload certificates for achievements actually issued. If there is no formal certificate, add an organiser result page or official event link instead of manufacturing proof.

## Résumé accuracy safeguards

The supplied detailed and one-page résumés conflict on CGPA (7.24 vs 7.5), and some earlier internship/project dates also differ. The portfolio omits CGPA and avoids over-precise dates except where the detailed résumé lists exact dates. Please resolve the CGPA discrepancy before adding it to the public page. The Robotic Operations course period is also ambiguous in the detailed résumé (the dates span an unusually long period); confirm the certificate's actual issue date before replacing the neutral note.

The HEC/SIH25167 presentation link is kept distinct from the Smart Autonomous Vehicle portfolio entry because these are separate project descriptions in the material provided. Do not merge the technical details unless you verify they are the same system.

## Keep the public portfolio professional

- Do not publish your date of birth, full residential address, personal phone numbers, reference contacts or private internship material.
- The Techno Trendz Shorts are linked only as user-provided public videos; ensure company permission remains valid before featuring any clip.
- Do not upload internal schematics, unreleased product files, confidential company data or third-party personal information.
- Use project photos you own or have permission to publish. Add a short alt description for each photograph.

## Deployment procedure

1. Keep `main` as the production branch; this package is staged separately for review.
2. Review and merge the GitHub pull request only after checking the preview and files.
3. GitHub Pages will publish the updated site at the same domain.
4. Keep the current domain and repository; no domain migration is required.
