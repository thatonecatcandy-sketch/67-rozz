# Scene

A responsive front-end prototype for setting up a roleplay story and trying a chat interface.

## Run it

Open `index.html` in a browser. No build step or dependencies are required.

## Current scope

- Story setup with a scene prompt, character names, and tone.
- Responsive story/chat views, starter suggestions, and editable setup.
- The chat experience is explicitly a demo: it does not generate AI replies or research characters online.

## Connecting a real AI

Add a server-side endpoint for character research and message generation, then call it from `app.js`. Keep provider credentials on the server; never expose API keys in browser code. Make clear to users when research is unavailable and avoid presenting unverified character details as sourced facts.
