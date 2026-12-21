---
version: "0.1.2"
level: pair
processes:
  ideation: none
  requirements-analysis: none
  architecture-design: hint
  implementation: copilot
  testing: none
  ci-cd-configuration: assist
  documentation-writing: assist
components:
  index.html: copilot
  css/*: copilot
  js/*: pair
  .github/workflows/*: assist
---

## Notes

- **HCI Core (`none`)**: Needfinding, tasks, storyboards, paper prototypes, heuristic evaluation, Figma screens, and usability testing with real users are 100% done by the team.
- **Prototype Code (`copilot` / `pair`)**: AI is used only to generate the HTML/CSS/JS boilerplate for the A5 prototype based on our `A4/` Figma design. All code and mock data are reviewed and adjusted by the team.
- **Setup & Docs (`hint` / `assist`)**: Used for choosing lightweight frontend libraries, GitHub Pages workflow setup.