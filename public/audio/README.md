# Background Music Asset

To use your own licensed or client-approved wedding music track:

1. Place an `.mp3` audio file at:
   `public/audio/nikah-theme.mp3`

2. The invitation music player (`src/utils/ambientAudio.ts`) automatically checks for `/audio/nikah-theme.mp3` and uses it with smooth fade-in and fade-out looping across all sections.

3. If no custom `.mp3` file is present, the player gently plays a built-in serene Web Audio API ambient instrumental chime/pad only after the visitor interacts with the invitation or toggles the music button.
