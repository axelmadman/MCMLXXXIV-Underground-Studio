# MCMLXXXIV Underground Studio

Offline browser workstation prototype v0.1. Open index.html in a current desktop Chrome or Edge browser. No server, account or dependencies. Click Play to enable audio. Import a sample into a selected pad; Chop divides it into 16 equal slices. Save embeds sample data in JSON (large files can consume substantial memory). WAV export renders four repetitions plus two seconds of tails. Original procedural drum and synth sounds, not circuit-accurate emulations. No third-party samples included.

## Controls
Toggle sequencer steps, right-click acid steps to change pitch, shift-click acid steps to toggle accent. Adjust track levels beside track names. Sample start/end, reverse and tuning apply per pad. Stop stops scheduling; existing audio tails decay.

## Not implemented
Native Windows executable, VST3/CLAP, full instrument banks, MIDI, recording, transient detection, independent time stretch, song arrangement, automation, slide, resampling, stem export, advanced effects. Browser audio and UI require manual testing. No claim of parity with commercial instruments.

## GitHub
Create a private repository and upload these files or initialize Git locally. No license selected; choose a license before public distribution. Keep imported copyrighted samples and personal projects out of the repository.

## V0.2 Junglist Edition
Ten local palette skins with a shared graffiti banner on the street variants; original synthesized break kit, jungle pattern starter, 1–8 bars, Alt-click step editing (pitch, velocity, rolls, sample reverse), adjustable Reese detune and sub, and sampler bit reduction. Load the break kit, select Jungle pattern, then Play. Rolls are subdivisions of a sixteenth note. No external assets or network calls. Browser audio and listening tests remain required. Native plugins, transient detection, recording and full arrangement are not implemented. The banner is concept art, not interactive controls.

## v0.3 Breakbeat Engine (development)
Import a sample, select its pad, click Use selected sample, then Detect transients. Adjust sensitivity and detect again. Click the waveform to add a cut; right-click removes the nearest internal cut. Map slices replaces all pads after confirmation. Existing pad pitch/reverse and step rolls remain available. Save projects to preserve mapped slices. Unmapped markers are temporary. Detection is an energy-rise heuristic, not tempo-aware. Run `node breakbeat.test.js` for core tests. Browser playback and listening tests are still required.

## v0.3.1 Mixer
Drag knobs vertically, scroll, use arrow keys or double-click to reset. Each channel has gain, pan, mute, solo and a post-channel peak meter. Master has pre/output meters and optional fast compressor limiting (not a true-peak brickwall limiter). Channel gain has 6 dB headroom at maximum. Mixer settings persist in projects and apply to offline export. Browser audio verification required.
