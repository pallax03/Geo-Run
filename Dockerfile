FROM debian:bookworm-slim AS latex

# Generic TeX environment for all assignments in this repository.
RUN apt-get update \
    && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
        ca-certificates \
        latexmk \
        texlive-fonts-recommended \
        poppler-utils texlive-lang-english lmodern \
        texlive-lang-italian \
        texlive-latex-base \
        texlive-latex-extra \
        texlive-latex-recommended \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace

COPY report/metadata.tex report/preamble.tex ./
COPY --chmod=755 <<'SCRIPT' /usr/local/bin/compile
#!/bin/sh
set -eu
mkdir /tmp/tex /out
latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=/tmp/tex main.tex
if grep -E 'undefined references|Reference .* undefined|Overfull .hbox|Overfull .vbox|Missing character' /tmp/tex/main.log; then
    exit 1
fi
pdfinfo /tmp/tex/main.pdf
cp /tmp/tex/main.pdf "/out/$1"
SCRIPT

FROM latex AS report-build
COPY report/ ./
RUN --network=none compile Geo-Run-Final-Report.pdf

FROM latex AS usability-build
COPY A5/usability-test/main.tex ./
RUN --network=none compile Geo-Run-Usability-Testing.pdf

FROM scratch AS report
COPY --from=report-build /out/ /

FROM scratch AS usability
COPY --from=usability-build /out/ /

FROM scratch AS documents
COPY --from=report / /
COPY --from=usability / /
