OUTR MCA Website

A responsive static website focused only on the Master of Computer Applications (MCA) programme at Odisha University of Technology and Research, Bhubaneswar.

Files
- index.html: page structure
- style.css: responsive design
- script.js: navigation, semester tabs, faculty and resource rendering
- data.js: MCA programme information, faculty records and syllabus structure
- images/outr-logo.png: optional university logo
- photos/: optional faculty photos

Run locally
1. Extract the ZIP.
2. Open index.html in a browser, or use VS Code Live Server.

Content notes
- Programme overview and six-regular-faculty statement are based on the official OUTR MCA programme page.
- The syllabus subjects and semester credits are transcribed from the OUTR MCA syllabus PDF marked effective from 2023-24. Check OUTR for any newer revision.
- OUTR's public MCA page says the programme has six regular faculty members but does not publish a subject-wise teaching allocation. The six faculty cards are the six senior/regular faculty records at the beginning of the supplied school faculty dataset; confirm current MCA teaching allocation with OUTR before relying on it.
- The programme page states the intake was increased from 30 to 40. This may be subject to current admission notices.
- Faculty photos and the university logo are optional local assets. If not added, faculty cards display initials and the logo is hidden.
- Contact details point to OUTR's published university contact.

Official references
- https://www.outr.ac.in/school-of-computer-sciences/pg-2/master-in-computer-applicationmca
- https://outr.ac.in/public/uploads/10-CS-Syllabus-MCA_1.pdf
- https://www.outr.ac.in/

Demo login and registration
- Student Login: student-login.html
- Professor Login: professor-login.html
- Registration: register.html
- Demo dashboard: dashboard.html
- auth.css and auth.js provide the shared login, registration and demo-session flow.

Important authentication limitation
The login and registration pages are a front-end demonstration only. Demo accounts are saved in the current browser's localStorage and passwords are hashed in the browser, but this is NOT secure production authentication. There is no server-side account verification, university identity validation, password reset, access control or protected data API. Do not use real university passwords or sensitive information. Before publishing this portal for actual students or professors, connect a secure backend or a managed identity provider, verify student roll numbers and faculty IDs, enforce roles on the server, and store sessions securely.

Run the authentication demo
1. Open the project folder in VS Code.
2. Start the site with Live Server (localhost) or host it over HTTPS.
3. Register a demo student or professor account.
4. Open the matching login page and sign in with the same details.
5. The browser opens the demo dashboard. Logging out clears the demo session.


HERO BACKGROUND SLIDESHOW
The homepage hero now has a working three-image background slideshow. It changes automatically every 5 seconds and includes previous/next arrows and slide indicators. The images are loaded from Unsplash, so an internet connection is required for them to appear. Replace the image URLs in setupHeroSlider() inside script.js with official OUTR campus photographs when available.
