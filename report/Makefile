.PHONY: build clean
build:
	docker build -t geo-report - < Dockerfile
	mkdir -p build
	docker run --rm --network none --user "$$(id -u):$$(id -g)" -e HOME=/tmp -v "$(CURDIR):/workspace:ro" -v "$(CURDIR)/build:/out" geo-report sh -ec '\
		mkdir /tmp/tex; latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=/tmp/tex main.tex; \
		! grep -E "undefined references|Reference .* undefined|Overfull .hbox|Overfull .vbox|Missing character" /tmp/tex/main.log || exit 1; \
		pdfinfo /tmp/tex/main.pdf; cp /tmp/tex/main.pdf /out/Geo-Run-Final-Report.pdf'
clean:
	$(RM) build/Geo-Run-Final-Report.pdf
