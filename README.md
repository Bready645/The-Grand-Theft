# The Grand Theft

A browser-based, 3D open-city action sandbox. Explore a handcrafted city, drive a wide range of vehicles, visit shops, set map waypoints, and interact with the world — directly in your browser.

**Play online:** https://bready645.github.io/The-Grand-Theft/  
**Source code:** https://github.com/Bready645/The-Grand-Theft

## Features

- **Handcrafted city:** A fixed city layout with named locations and recognizable landmarks.
- **Walk-in buildings:** Enter buildings through their doorways and use shops from inside.
- **City map and waypoints:** Press **M** to open the full map, then click a location to set a waypoint. Your position and facing direction are shown on the map and minimap.
- **32 vehicle classes:** Includes everyday cars, sports cars, supercars, hypercars, muscle cars, SUVs, off-road vehicles, pickups, vans, buses, trucks, motorcycles, scooters, dirt bikes, bicycles, emergency vehicles, and more.
- **Driving and exploration:** Get into vehicles, drive around the city, and switch between walking and driving.
- **Shops and equipment:** Visit the clinic, cafe, gun store, and Grand City Motors dealership. The dealership offers all 32 vehicle classes for purchase.
- **In-game smartphone:** Press **P** to open Contacts, Messages, GPS, Camera, Vehicle, Bank, Dealer, and Dialer apps. Fictional in-game contacts include 911, 311, 555-0109 (taxi), 555-0142 (mechanic), and 555-0188 (dealership).
- **Open-world activity:** Explore the city, encounter pedestrians and police, and respond to changing wanted levels.
- **Online mode (expanded):** Host a room or join a friend's room with a short room code. PeerJS establishes peer-to-peer WebRTC connections. The host broadcasts shared-world snapshots for parked vehicles, police units, helicopters, pedestrians, projectiles, wanted level, and session time; connected players' positions and vehicle/on-foot states are also shared. The host owns shared NPC and police simulation to reduce divergent world states.
- **Pause menu (new):** Press **Esc** during gameplay to pause, resume, open settings, or return to the main menu.
- **Settings:** Adjust graphics presets, render scale, visual effects, audio, and split-screen mode.

## Getting started

### Play in your browser

Open the [live game](https://bready645.github.io/The-Grand-Theft/) in a modern browser with WebGL enabled, then choose **Play** for a local session or **Online Mode** to host or join a room. The host shares the displayed `tgt-xxxxxxxx` room code; friends enter it under Join Game. The host's online badge can be clicked to copy the room code. The host must remain connected for the shared session to continue.

### Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Serve the files using a local web server, or open `index.html` in a browser that supports the game's WebGL requirements.

There is no separate game installer required for the browser version.

## Controls

| Key / input | Action |
| --- | --- |
| **W / A / S / D** | Move or drive |
| **Space** | Jump on foot; handbrake while driving |
| **Mouse click** | Shoot when armed |
| **E** | Enter or exit a vehicle; interact with a shop |
| **F** | Draw or holster your weapon |
| **Mouse click** | Shoot when armed |
| **1 / 2 / 3** | Switch weapon |
| **M** | Open or close the city map |
| **P** | Open or close the in-game phone |
| **Esc** | Open the pause menu; close the map/phone first when one is open |
| **Y / H / G / J** | Adjust the camera |

Some actions depend on your current state (for example, shop interactions only work when you are inside the relevant shop).

## Saving and game data

The game stores supported settings and gameplay data locally in your browser. Personal saves, money, owned vehicles, and inventory are not yet cloud-account synchronized. Online mode synchronizes live session-world snapshots, not persistent cross-device profiles.

Clearing the browser's site data may remove local saves and preferences.

## Technology

The game is built as a browser experience using:

- HTML, CSS, and JavaScript
- WebGL for 3D rendering
- PeerJS and WebRTC for peer-to-peer online sessions (requires an internet connection); the host relays authoritative shared-world snapshots
- Browser APIs for input, audio, and local persistence

## Project status

The Grand Theft is an actively developed project. Features, controls, performance, and visuals may change as development continues. The vehicle models and city are stylized game assets rather than licensed real-world vehicle models.

Bug reports and improvement ideas are welcome through the repository's [Issues](https://github.com/Bready645/The-Grand-Theft/issues).

## Contributing

1. Fork the repository.
2. Create a branch for your change.
3. Make and test your changes locally.
4. Open a pull request with a clear description of what changed.

Please include steps to reproduce when reporting a bug, along with your browser and operating system where relevant.

## License

No license has been specified for this repository. Unless a license is added, the default copyright rules apply; do not assume the code or assets are licensed for reuse or redistribution.
