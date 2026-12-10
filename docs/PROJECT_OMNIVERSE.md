# Project Omniverse — The Grand Theft

Project Omniverse is the long-term open-world expansion plan for **The Grand Theft**. The game and repository keep their existing name and identity. Omniverse is the internal project/update codename, not a replacement title.

## Engineering direction

The supplied master brief describes a full AAA-scale destination. That is a multi-stage production effort, not a single safe code change. Development will therefore proceed as tested, playable milestones inside this repository. Existing working gameplay is preserved while systems are progressively separated into reusable modules.

The game remains an original project: original setting, characters, missions, locations, assets, implementation, and presentation. It may take broad inspiration from the ambition of modern open-world games, but it does not reuse GTA assets, source code, characters, maps, or missions.

## Milestone roadmap

1. **Engine foundation** — modular engine utilities, spatial partitioning, diagnostics, and repeatable tests.
2. **World foundation** — district data, road graph, terrain regions, and a streaming-ready sector model.
3. **Buildings and interiors** — authored building definitions, collision/interaction boundaries, and connected enterable spaces.
4. **Character and animation** — responsive movement, contextual transitions, and animation state management.
5. **Vehicles and physics** — vehicle-specific handling, suspension, tire response, damage presentation, and camera modes.
6. **Population simulation** — road-aware traffic, pedestrian navigation, schedules, and scalable AI update budgets.
7. **Emergency simulation** — dispatch state, search/pursuit behaviors, and emergency-service integration.
8. **Story and activities** — original mission framework, side activities, world events, and rewards.
9. **Businesses and economy** — shops, dealerships, garages, inventory, ownership, and persistent transactions.
10. **Phone, maps, and UI** — connected apps, navigation, notifications, and accessible menus.
11. **Environment and audio** — weather, time-of-day, lighting, ambience, and vehicle audio profiles.
12. **Persistence and performance** — versioned saves, world streaming, LOD, pooling, profiling, and graphics presets.
13. **Quality pass** — browser/device testing, regression checks, and performance budgets.

## Current implementation in this branch

- Adds a reusable uniform-grid spatial index in `src/engine/spatial-index.js`.
- Registers city buildings in the index as they are created.
- Uses local spatial queries for building visibility candidates, proximity checks, and collision broad-phase checks rather than scanning the complete building array for each query.
- Adds a standalone Node test file at `tests/spatial-index.test.cjs`.

This is the first engine-foundation milestone. It does **not** claim that the complete Omniverse roadmap, streaming, new districts, interiors, multiplayer, or AAA-level systems are already implemented.

## Run the focused test

With Node.js installed:

```sh
node tests/spatial-index.test.cjs
```

## Compatibility and constraints

- The current playable browser build remains the delivery target for this milestone.
- The spatial index is independent of WebGL and can later be reused by streamed sectors, traffic, pedestrians, and interaction queries.
- World streaming, asynchronous asset loading, LOD, and broader simulation scheduling are future milestones and should be measured before being enabled by default.
