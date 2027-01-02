# Geo-Run final report

From the repository root, use Docker with BuildKit to export [the report](../build/Geo-Run-Final-Report.pdf).

```sh
docker build --target report --output type=local,dest=build .
```

Use target `documents` to also build the [smartphone protocol](../A5/usability-test/README.md). The root Dockerfile supplies LaTeX, fonts and PDF checks.

Store images as WebP under `report/assets/<section>/` and include the `.webp` extension in LaTeX references. The Docker build uses Pillow to generate PNGs for transparent images and JPEGs for the rest. It strips the WebP extension from references inside the container so pdfLaTeX can select the generated files.

If a build fails, export diagnostics for both documents from the repository root.

```sh
docker build --target logs --output type=local,dest=build/logs .
cat build/logs/*.errors
```

Each document has a short `.errors` summary, the full `.latexmk.log` output and a `.log` file when TeX produced one. Paths in errors are relative to `report/` or `A5/usability-test/`. The `logs` target only exports diagnostics. Run the original PDF build again to verify a fix.

On failure, GitHub Actions prints both error summaries in "Show LaTeX errors for both documents" and keeps the `latex-logs` artifact for seven days.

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

## Publication

On the temporary fork, open pull requests against `report` for review. Changes to the document inputs or workflow build both PDFs as separate seven-day artifacts. Only pushes to `report` and manual runs on that branch update the [public prerelease](https://github.com/pallax03/Geo-Run/releases/tag/report-latest). A failed build leaves the previous PDFs available. The release tag points to an empty tree. Its notes identify the actual build commit.

Review the PDFs before pushing, including title-page contact details, links, photos and quotes. The published protocol includes participant sheets. Only include anonymised answers and observations. Keep signed forms and identifying information out of Git and uploads.

## Moving the report

Keep both source directories, the root Dockerfile and .dockerignore together. Before retiring the fork, update `appURL` and `protocolURL` in metadata.tex to the permanent destinations, rebuild, and verify the QR code and links. The layout draws on
https://github.com/unibo-disi-cesena/thesis-template (CC0).
