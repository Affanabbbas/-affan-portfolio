AFFAN ABBAS PORTFOLIO CONTENT BUNDLE

WHAT IS INCLUDED
- content.js: replacement data for the Projects and Research sections.
- assets/portfolio/: original illustrative SVG diagrams used by the project and research cards.
- projects.js.patch.txt: three small edits required for projects with unspecified years.
- research.js.patch.txt: edits required for the research timeline's Publication/Research categories and non-contiguous years.

INSTALLATION IN VS CODE

1. Make a backup of your current content.js, projects.js and research.js.

2. Copy this bundle's content.js into the main folder of your portfolio project, replacing the old content.js.

3. Copy the whole assets/portfolio folder into your existing project assets folder. The final paths should look like:
   your-portfolio/
     content.js
     projects.js
     research.js
     assets/
       portfolio/
         biomedical-signals.svg
         graph-learning.svg
         gene-network.svg
         ...

   Do not delete or replace the template's other assets.

4. Open projects.js and apply the three edits described in projects.js.patch.txt. These edits are needed because some project years are not stated in the CV or LinkedIn information.

5. Open research.js and apply the seven edits described in research.js.patch.txt. These edits let the timeline distinguish published papers from under-review/in-progress research.

6. Save all files. In the VS Code terminal, run:
   node --check content.js
   node --check projects.js
   node --check research.js

7. Start the local site from the project root:
   python3 -m http.server 8000

   Then open http://localhost:8000 in your browser. Hard-refresh with Ctrl+Shift+R if old content remains cached.

CONTENT INCLUDED
- 12 project cards, with three featured on the homepage.
- 8 research records: five published papers, two manuscripts under review and one in-progress study.
- The RAG/book-retrieval descriptions from the CV and LinkedIn are combined into one project card to avoid duplication.
- Projects without a known year are marked "Date not specified" after the projects.js compatibility edit.
- The Vision-Language project is included from the CV, but its exact public repository URL could not be verified. Its link therefore points to the GitHub profile rather than an assumed repository URL.
- LinkedIn-only projects point to the LinkedIn profile because a separate public code repository was not provided or verified.

RESEARCH ACCURACY NOTES
- The blood-pressure manuscript and GCNII manuscript are marked as under review, not published.
- The explanation-faithfulness study is marked as in progress and has no claimed final result.
- For the graph experiments, 78.83% is attributed to GCNII + UTRP. The combined AdvSkip-GNN (UTRP + FGSM) configuration is shown separately at 74.42%.
- The cyber-threat detection README reports a single-seed result; the project card states that limitation.
- SVGs are conceptual diagrams created for the portfolio. They are not presented as screenshots or original experimental figures.

After installation, check the links from the live site before publishing it publicly.
