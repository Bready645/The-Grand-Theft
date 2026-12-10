# TGT — The Grand Theft

**Project Omniverse** is the codename for a from-scratch rebuild of TGT. The shipped game name remains **TGT / The Grand Theft**.

## Run

This is a browser-first ES-module project using Three.js from its public CDN import map. Serve the repository root with any static web server (for example, `npx serve .`) and open the local URL. Opening `index.html` directly may be blocked by browser module/CORS rules.

## Current build — Foundation milestone

- New project structure and original Three.js scene setup.
- Procedurally assembled Port Azure starter district with roads, buildings, parks, trees and waterfront.
- Third-person walking/sprinting controller and chase camera.
- A drivable starter car with steering, acceleration, braking/reverse and wheel rotation.
- District HUD, minimap, full map overlay, pause menu and local save snapshot.
- Dynamic time-of-day lighting.

## Controls

- WASD: move / drive
- Shift: sprint on foot
- E: enter or exit the nearby car
- M: open map
- Esc: pause / close map
- Click the game view to capture mouse for camera look

## Honest scope

This is the first playable foundation, not the complete AAA-scale game described in the master brief. Traffic routing, pedestrian schedules, detailed interiors, mission content, vehicle simulation depth, audio, weather, and robust save slots remain future milestones. The starter city uses original procedural geometry rather than copied game assets.

## Architecture

- `src/core`: runtime and lifecycle
- `src/world`: city construction and district data
- `src/player`: player controller
- `src/vehicles`: vehicle framework
- `src/systems`: environment simulation
- `src/ui`: HUD and map rendering
