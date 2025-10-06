# AI Prompts Log — Development Notes

This file documents prompts used with AI during development and a short reflection on how AI was used. Replace or extend entries as you iterate.

## Prompts Log

### Prompt 1 - to ChatGPT
- Prompt:
  "help me create a prompt to put into the copilot agent of Visual code to complete the assignment 5 task that I will upload the word doc of the assignment. Here are some details to help you make the prompt: Purpose: Meant to be a portfolio for myself (Katherine Sweet) a masters student at Indiana university and future technology consultant Content: About Me, Resume, Projects, Contact Design: My favorite color is light purple, but I would also like for this to look professional but also cute to represent me"

  - GPT Prompt Output:
  "You are my pair-programmer. Build a small, multi-page personal portfolio website for Katherine (Katie) Sweet, a master’s student at Indiana University and aspiring technology consultant. Follow the assignment spec exactly (multi-page site + contact form + AI prompt log). 

Assignment5 Ai Update
Deliverables (create these files in the workspace root)
index.html (homepage)
about.html
resume.html
projects.html
contact.html
thankyou.html (simple confirmation page after form submit)
styles.css (single shared stylesheet)
scripts.js (only for light form validation + mobile nav toggle)
images/ (create folder with placeholder files like headshot-placeholder.jpg, project1-placeholder.jpg, project2-placeholder.jpg)
.prompt/dev_notes.md (template to log at least 3 AI prompts + 150-word reflection)
README.md (how to run locally + what’s included)
Site content & structure
Purpose: Portfolio for Katherine Sweet (bio, resume, projects, contact).
Global nav (consistent on all pages): Home, About, Resume, Projects, Contact.
Responsive: desktop horizontal menu; collapses to a hamburger on small screens.
Footer (on all pages): © current year, “Katherine Sweet · Indiana University · Technology Consultant in training” + links to Email, LinkedIn, GitHub. Include a placeholder link to the GitHub repo (assignment requires it).
Homepage (index.html): Hero with name, role (“Master’s Student · Future Technology Consultant”), short intro paragraph, CTA buttons to “View Projects” and “Contact Me.”
About (about.html): A friendly, professional bio (use placeholders for details I’ll fill in), headshot image (images/headshot-placeholder.jpg), a short list of interests/skills.
Resume (resume.html): Sections for Education, Experience, Skills, Awards; include a “Download PDF” placeholder link. Nicely formatted using semantic HTML; no iframes for now.
Projects (projects.html): At least two project cards. Each card: title, short description, role/tech tags, image, and two buttons (Live Demo, GitHub). Use placeholders for URLs.
Contact (contact.html): Contact info + a form (details below).
Thank You (thankyou.html): Simple message confirming submission and a link back to Home.
Visual design (professional and cute; light purple theme)
Color tokens in styles.css:
--primary: #E9D9FF; (light purple)
--primary-600: #7D5FB2; (accent for headings/links)
--bg: #FFFFFF;
--text: #1F1F1F;
--muted: #6B7280;
--surface: #F7F7FB;
Use modern, readable system fonts (stack): ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial.
Aesthetic: soft card shadows, rounded corners (border-radius: 16px), generous whitespace, focus-visible outlines, and hover states.
Fluid, responsive typography using clamp(); mobile-first CSS; single column on small screens, 2–3 column grids where appropriate on larger screens.
Semantics & accessibility
Use <header>, <nav>, <main>, <section>, <footer> appropriately.
All images must have meaningful alt text.
Nav toggle must be keyboard accessible (button with aria-expanded + aria-controls).
Maintain sufficient color contrast and visible :focus outlines.
Links and buttons have discernible names; no empty anchors.
Form requirements (contact.html)
Create a form with labels linked via for + id and HTML5 validation:
First Name (required, type="text")
Last Name (required, type="text")
Email Address (required, type="email")
Password (required, type="password", minlength="8")
Confirm Password (required, must match Password)
Submit button
Validation details:
Use native required/type=email checks.
Add minimal JS in scripts.js only to verify that Confirm Password matches Password (inline error message under the field).
On successful submit, prevent default and then window.location.href = "thankyou.html".
Technical constraints
No frameworks (no Bootstrap/Tailwind). Plain HTML/CSS/vanilla JS only.
One CSS file (styles.css) shared by all pages.
All internal links must be relative and work locally (no build step).
Include a simple favicon placeholder if easy.
Test at narrow (<400px) and wide (~1200px+) widths with a responsive layout.
Page skeleton guidance (apply consistently)
Sticky header with logo/name left and nav right; collapses to hamburger.
Hero sections use a soft gradient using --primary subtly (no harsh backgrounds).
Cards for projects/resume items: .card { background: var(--surface); border: 1px solid #eee; }
Buttons: primary = --primary-600 background; subtle hover lift; disabled states.
.prompt/dev_notes.md (create a starter template and fill the first entry with this instruction)
Include sections:
Prompts Log (for at least 3 prompts)
Prompt: (what I asked the AI)
AI Output (summary or snippet):
Decision: accepted / modified / rejected (and why)
Reflection (~150 words)
Where AI saved time
Where AI made mistakes
How I balanced AI help with my own coding
Pre-populate the first log entry using this Copilot task brief as the initial prompt and summarize your own output.
Acceptance criteria (map to my rubric)
Content Quality: All pages exist with real structure and clear placeholder copy for my details.
Design & Layout: Consistent styling; responsive nav; good spacing and hierarchy; accessible color contrast and focus states.
Technical Correctness: Valid HTML/CSS; working links; scripts.js handles password match + mobile menu toggle; form routes to thankyou.html.
AI Documentation: .prompt/dev_notes.md added with the first log entry + reflection section scaffolded.
Professionalism: Clean file structure, comments that tell me where to personalize, and a short README.md explaining how to open locally and where to edit content.
Output format
Generate the files directly in the workspace. If that’s not possible, output file-by-file code blocks in this order so I can copy/paste:
styles.css
scripts.js
index.html
about.html
resume.html
projects.html
contact.html
thankyou.html
.prompt/dev_notes.md
README.md
Use clear comments like <!-- TODO: Replace with Katherine’s details --> where I should personalize content."

- I entered this prompt into Co-pilot as is, after reading it through

- Copilot Output (summary):
  Generated a full set of static files: `index.html`, `about.html`, `resume.html`, `projects.html`, `contact.html`, `thankyou.html`, `styles.css`, `scripts.js`, placeholder images, `.prompt/dev_notes.md`, and `README.md`. Implemented responsive nav, accessible toggle, password match validation, and relative links for local use. Included TODO comments where personal content should be replaced.

- Decision: accepted with modifications
  Reason: I accepted most of the proposals, but then went through each page individually and either made edits on my own or worked together with Copilot to make edits for bigger issues.

- Reflection (~150 words):
  This has probably been my favorite AiDD assignment so far. I learned the basics of HTML in my undergrad at IU, and had enjoyed it then, but to see how quickly I could put together a website with the co-pilot assistant was truly amazing. I also feel as though I have a better understand of HTML over python coding, so I thought I was able to work together with copilot better to get a better outcome. Overall, I was able to same so much time with the help of co-pilot, the creation of the pages can be extrememly tedious on your own (especially with the headers and footers), but to have them all primarily be created and then just have to go through and personalize or make edits, was such a time saver. In my S310 class, it would have taken me at least a week to build this website without AI. It was also extremely nice with CSS and formatting variables, especially since you have to ensure the references throughout each page are the same. The main areas I had to fix were with formatting and images in CSS. These were things that were personally preferences just from looking at the site, so it made sense that I had to make some manual changes.



