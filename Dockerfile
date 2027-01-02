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
mkdir /tmp/tex /out /logs
log="/logs/$1.latexmk.log"
# Keep failed runs exportable. Only a validated PDF reaches /out.
if ! max_print_line=240 latexmk -pdf -file-line-error -interaction=nonstopmode -halt-on-error \
    -outdir=/tmp/tex main.tex >"$log" 2>&1; then
    if test -f /tmp/tex/main.log; then cp /tmp/tex/main.log "/logs/$1.log"; fi
    grep -m1 -A2 -E '^.*:[0-9]+: |^! ' "$log" >"/logs/$1.errors" || tail -n 8 "$log" >"/logs/$1.errors"
    exit 0
fi
cp /tmp/tex/main.log "/logs/$1.log"
if grep -A2 -E 'undefined references|Reference .* undefined|Overfull .hbox|Overfull .vbox|Missing character' "/logs/$1.log" >"/logs/$1.errors"; then
    exit 0
fi
pdfinfo /tmp/tex/main.pdf
cp /tmp/tex/main.pdf "/out/$1.pdf"
SCRIPT

COPY --chmod=755 <<'SCRIPT' /usr/local/bin/check-pdf
#!/bin/sh
set -eu
if ! test -s "/out/$1.pdf"; then
    echo "$1 failed. Run docker build --target logs --output type=local,dest=build/logs ."
    cat "/logs/$1.errors"
    exit 1
fi
SCRIPT

FROM debian:bookworm-slim AS report-images
RUN apt-get update && apt-get install -y --no-install-recommends python3-pil \
    && rm -rf /var/lib/apt/lists/*
COPY report/assets/ /source/
RUN --network=none python3 - <<'PY'
from pathlib import Path
from PIL import Image

for source in Path("/source").rglob("*.webp"):
    target = Path("/images") / source.relative_to("/source")
    target.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as image:
        if "A" in image.getbands():
            image.save(target.with_suffix(".png"))
        else:
            image.save(target.with_suffix(".jpg"), quality=90, optimize=True)
PY

FROM latex AS report-build
COPY report/ ./
COPY --from=report-images /images/ assets/
# Let graphicx select the generated PNG or JPEG inside the build only.
RUN find . -name '*.tex' -exec sed -i 's/\.webp}/}/g' {} +
RUN --network=none compile Geo-Run-Final-Report

FROM latex AS usability-build
COPY A5/usability-test/ ./
RUN --network=none compile Geo-Run-Usability-Testing

FROM scratch AS logs
COPY --from=report-build /logs/ /
COPY --from=usability-build /logs/ /

FROM report-build AS report-check
RUN --network=none check-pdf Geo-Run-Final-Report

FROM usability-build AS usability-check
RUN --network=none check-pdf Geo-Run-Usability-Testing

FROM scratch AS report
COPY --from=report-check /out/ /

FROM scratch AS usability
COPY --from=usability-check /out/ /

FROM scratch AS documents
COPY --from=report / /
COPY --from=usability / /
