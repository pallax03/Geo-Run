# Geo-Run

*A walk through the green*

Geo-Run helps urban runners plan a route around their schedule, check lighting and drinking fountains, and follow a detour when a street is blocked. The mobile prototype also lets runners choose which activity details to share.

**[Try Geo-Run](https://pallax03.github.io/Geo-Run/)** · [Figma prototype](A4/README.md#3-interactive-medium-fidelity-prototype-figma) · [Report draft (PDF)](https://github.com/pallax03/Geo-Run/releases/download/report-latest/Geo-Run-Final-Report.pdf)

[![App CI](https://github.com/pallax03/Geo-Run/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/pallax03/Geo-Run/actions/workflows/deploy.yml)

## Project materials

| Assignment | Focus | Resources |
| --- | --- | --- |
| A1 | Needfinding | [Domain](A1/domain.md) · [Interview guide](A1/questions.md) · [Needs and solutions](A1/userneeds-solutions.md) · [Slides](A1/slidesA1-HCI.pdf) |
| A2 | Storyboards and paper prototypes | [Tasks](A2/task-analysis.md) · [Phone](A2/prototype-smartphone.pdf) · [Watch](A2/prototype-smartwatch.pdf) · [Slides](A2/slidesA2-HCI.pdf) |
| A4 | Medium-fidelity design | [Design rationale and Figma](A4/README.md) · [Screens](A4/fixed/) |
| A5 | High-fidelity prototype and usability testing | [Application](app/) · [Smartphone test protocol](A5/usability-test/README.md) |

## Build both HCI documents

Run this command from the repository root with Docker Desktop or Docker with BuildKit on macOS, Windows or Linux.

```sh
docker build --target documents --output type=local,dest=build .
```

The ignored `build/` folder contains [the final report](build/Geo-Run-Final-Report.pdf) and [the smartphone test protocol and participant sheets](build/Geo-Run-Usability-Testing.pdf). Use target `report` or `usability` for one PDF. See [report instructions](report/README.md) for publication and [test instructions](A5/usability-test/README.md) for the pilot.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
cd app
npm ci
npm run dev
```

See the [application guide](app/README.md) for checks and deployment. The [group repository](https://github.com/sofialottii/Geo-Run) is the source of truth. The [temporary fork](https://github.com/pallax03/Geo-Run) hosts the live demo and builds both documents on its separate report branch.

## Team

Alex Mazzoni, Irene Sofia Lotti and Alessandro Verna<br>
Human–Computer Interaction · University of Bologna · Cesena Campus
