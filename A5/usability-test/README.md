# Geo-Run smartphone usability test

Edit [main.tex](main.tex) for the blank protocol. It shares the report's preamble and metadata. From the repository root, run

```sh
docker build --target usability --output type=local,dest=build .
```

Open [the protocol](../../build/Geo-Run-Usability-Testing.pdf). Print one participant sheet per person. Keep completed sheets, signatures and identifiable photos outside the repository. The public workflow publishes the entire compiled document.

## Pilot on a phone

Use a dedicated browser profile. Restoring the demo replaces local Geo-Run data. Verify the app revision before testing. The report branch and GitHub Pages can differ. To test the local checkout on a trusted network, run these commands from `app/` with the phone on the same Wi-Fi.

```sh
npm ci
npm run build
npm run preview -- --host
```

Open the network URL on the phone and tap **Inizia** if shown. Record the app commit, browser and phone model. Use the same version throughout. Check that the map loads. Before every task restore the demo and apply the setup on the scenarios page without the participant watching.

- T1. Check that switching off Prestazioni hides the performance details. The distance remains visible. Reopen settings to verify persistence.
- T2. With automatic rerouting off, requesting 3 km, more fountains and sidewalks can give 18 minutes and three fountains. Check the saved activity in the profile.
- T3. A guided 3.5 km request with more lighting and fountains can give 21 minutes, 92% lighting and three fountains. Wait for automatic rerouting. Record what the participant notices without pointing out the change. Check the activity after saving.

These values are pilot examples. Accept other routes meeting the published criteria. Keep observations and questionnaire responses for the team's analysis. Only include approved, anonymised findings in the report.
