# Geo-Run final report

From this directory run **make build** with Docker and Make. The only output is
[the PDF](build/Geo-Run-Final-Report.pdf). Run **make clean** to remove it.

Edit metadata.tex and the English section files. Add recruitment and consent
details in section 2, the actual study protocol, methods, results and changes
in section 7 and team reflections in section 8. Before submission check the
Figma link without signing in, deposit the PDF in the group repository and
submit on Virtuale at least seven days before the exam.

## Sources

- A1 slides 5, 6 and 8, domain, interview notes, questions and synthesis.
  I1 and E1 correspond to Alessandro's notes, I2 and X2 to Sofia's,
  E2 and X1 to Alex's.
- A2 task analysis, storyboards and the seven phone and five watch sheets.
- A4 fixed frames and public Figma link. A5 application screenshots use demo data.
- The Dockerfile extends the supplied A5 example. All required assets live here.

## Publication

Push only to the report branch of pallax03/Geo-Run. Review every added image,
quotation and PDF link before pushing. The prerelease is public. Do not include
personal records, signatures or recognisable participant photos. The release tag
points to a separate empty tree so GitHub source archives exclude course files.
The release notes identify the actual build commit. The repository itself retains
its existing history. Keep a copy of this folder and the compiled PDF before
retiring the fork.

## Moving the report

Copy this directory without build/ to the group repository. Run make build
inside the copy. All figures and links are local to the LaTeX project.
Update appURL in metadata.tex before retiring the temporary site. This changes
both the printed link and QR code. Set protocolURL and academicYear when known.
Only Alex's university email and student ID are included in the public report. The layout draws on
https://github.com/unibo-disi-cesena/thesis-template (CC0).
