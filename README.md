# Geo-Run

*A walk through the green*

Geo-Run helps urban runners plan a route around their schedule, check lighting and drinking fountains, and follow a detour when a street is blocked. The mobile prototype also lets runners choose which activity details to share.

**[Try Geo-Run](https://pallax03.github.io/Geo-Run/)** · [Figma prototype](A4/README.md#3-interactive-medium-fidelity-prototype-figma) · [Report draft (PDF)](https://github.com/pallax03/Geo-Run/releases/download/report-latest/Geo-Run-Final-Report.pdf)

[![App CI](https://github.com/pallax03/Geo-Run/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/pallax03/Geo-Run/actions/workflows/deploy.yml)

## Design preview

<p align="center">
  <img src="A4/fixed/02-Route.png" width="25%" alt="Route preview with estimated time and water stops">
  <img src="A4/fixed/04-Recalculating.png" width="25%" alt="Recalculating the route during a run">
  <img src="A4/fixed/05-RouteUpdated.png" width="25%" alt="Updated turn instructions after the detour">
</p>

## Project materials

| Assignment | Focus | Resources |
| --- | --- | --- |
| A1 | Needfinding | [Domain](A1/domain.md) · [Interview guide](A1/questions.md) · [Needs and solutions](A1/userneeds-solutions.md) · [Slides](A1/slidesA1-HCI.pdf) |
| A2 | Storyboards and paper prototypes | [Tasks](A2/task-analysis.md) · [Phone](A2/prototype-smartphone.pdf) · [Watch](A2/prototype-smartwatch.pdf) · [Slides](A2/slidesA2-HCI.pdf) |
| A4 | Medium-fidelity design | [Design rationale and Figma](A4/README.md) · [Screens](A4/fixed/) |
| A5 | High-fidelity prototype and usability testing | [Application](app/) · [Testing documentation](A5/README.md) |

## Run locally

Use Node.js 22.12 or later and npm.

```sh
cd app
npm ci
npm run dev
```

See the [application guide](app/README.md) for checks and deployment. The [group repository](https://github.com/sofialottii/Geo-Run) is the source of truth. The [temporary fork](https://github.com/pallax03/Geo-Run) hosts the live demo and builds the report on its separate report branch.

## Team

Alex Mazzoni, Irene Sofia Lotti and Alessandro Verna<br>
Human–Computer Interaction · University of Bologna · Cesena Campus
