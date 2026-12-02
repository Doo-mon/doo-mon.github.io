# Zhihao Zhan — Embodied Intelligence

An English academic homepage with a dark technical aesthetic, an interactive first-person particle robot workspace, a particle field, and original figures from the research papers. Built with HTML, CSS, and JavaScript; no build step, external fonts, or runtime dependencies.

## Preview locally

Open `index.html` directly in a browser, or run:

```sh
cd /Users/zhanzhihao/workspace/codes/personal_web
python3 -m http.server 8765 --bind 127.0.0.1
```

Visit http://127.0.0.1:8765. Press Ctrl+C to stop the server.

## Edit the site

The supplied cat image is stored unchanged at `assets/avatar.png` and selected by `avatar` in `profile.js`. `avatarCrop` controls the display-only crop: normalized center coordinates `x` / `y` and `zoom`. The current crop centers the cat in the portrait sphere. Replace the path and set `{ "x": 0.5, "y": 0.5, "zoom": 1 }` for an uncropped square portrait. Leave `avatar` empty for the neutral placeholder.

- `profile.js`: biography, publications, news, education, experience, awards, and contact details.
- `index.html`: page structure and metadata.
- `styles.css`: layout, colors, responsive styles, and portrait sphere shading.
- `script.js`: content rendering, full publication titles, resource links, and figure/detail dialogs.
- `robot-arms.js`: perspective desk, particle arm assembly, inverse kinematics, sphere physics, and image-textured fragments.
- `particles.js`: responsive canvas particles, pointer interaction, and motion controls.
- `assets/favicon.svg`: site icon.

All entries in `projects` appear together in one research list, with their individual venue or review status preserved. `fullTitle` contains the full paper title; `authors` currently records the author's role. Each `links` entry contains a verified label/URL pair. `image`, `imageAlt`, `imageSource`, and `imageCredit` describe the original paper figure. All asset paths are relative, supporting both user sites and project subpaths on GitHub Pages.

## Motion and accessibility

The hero contains a perspective workbench. Move the pointer into it to assemble two particle arms; move away to return them to diffuse clouds. On touch devices, grabbing the sphere activates the arms. While operating the arms, the name, introduction, and both hero buttons gently blur and fade, then return to normal when the pointer leaves or a touch grab ends. Focused links remain clear for keyboard navigation. When not holding the sphere, click the empty tabletop to dismiss the arms and restore clear text. Moving within the workspace keeps this reading mode; leave and re-enter, or grab the sphere, to resume. Drag the portrait sphere to lift it, move down across the tabletop to bring it closer, and release to drop or roll it. Release velocity determines its momentum. The arms follow the pointer inside the workspace. After release, the sphere moves independently while the arms follow subsequent pointer movement; grabbing it again reconnects the arms. Table contact adds a small bounce and friction; rolling or tossing it past an edge makes it fall and shatter into fragments carrying the original avatar texture. **Reset sphere** restores it. Resizing the scene also resets it safely.

Keyboard: focus the sphere, use arrow keys to move (Shift for larger steps), Enter/Space to grab or release, Escape to release, and Home to reset. The reset control remains available after shattering. All essential biography and research content is independent of the simulation.

The compact motion button pauses the background, arm assembly, and physics. Manual positioning remains available while paused. The preference is saved locally; reduced-motion preferences pause automatic effects, hidden tabs pause all motion, and the robot scene stops rendering outside the viewport. The robot canvas uses one requestAnimationFrame update per display frame (about 60 fps on a 60 Hz screen). Pointer events update state without triggering duplicate scene draws. The static tabletop is cached on a separate canvas, particle geometry and trigonometry are precomputed, and layout reads are kept out of the drawing loop. The robot pixel ratio is capped at 1.5, the static desk and background at 2, and small screens use fewer particles. Physics uses small substeps with a single portrait DOM update per rendered frame. The simulation is a stylized interaction rather than a robotics simulator. It uses native Canvas 2D with perspective projection and requires no external runtime or build step.

The particle-to-arm interaction takes visual inspiration from [E0.5](https://www.x-era.ai/e05/index.html); the dual-arm scene and physics are implemented locally. Publication images are original paper figures: eight unchanged PNGs from arXiv HTML and two figure crops from official CVF PDFs, explicitly approved by the author. Click a figure to enlarge it. Figure provenance is recorded in `assets/papers/sources.json`.

## Content sources

Research and biographical details come from the resume supplied by the author. TAG is marked **accepted to AAAI 2027**, following the author's latest confirmation. E0.5, AtomicRL, and RADAR remain **under review** according to the resume. Updates without a confirmed month display the confirmed year.

All ten publications display their full titles. arXiv and PDF links are included for eight papers; DisCo and SC-NAFSSR use official CVF paper links. Verified public GitHub resources are included for E0, RSS, E0.5, AtomicVLA, and SC-NAFSSR. Project and ACL Anthology links are included where verified. Hugging Face links are omitted as requested. No public implementation repository was confirmed for TAG, AtomicRL, DisCo, or JoyAI-RA 0.1, so no speculative code links are shown.

E0.5 uses the latest arXiv v2 title (December 1, 2026) and figure. Its author contribution description remains based on the supplied resume. All ten local figures and their exact sources are listed in `assets/papers/sources.json`; original author/publisher rights are retained. The original resume is not included in the site. Contact information is limited to the academic email and GitHub profile.

## GitHub Pages

This is a local version. No repository has been created and nothing has been published.

1. Create a GitHub repository and place these files at its root. For a user homepage, use `Doo-mon.github.io` (subject to the actual account); a normal repository also works as a project site.
2. Push to `main`.
3. Open **Settings → Pages → Build and deployment**, and select **Deploy from a branch**.
4. Select `main` and `/(root)`, then save.
5. Once deployment completes, use the URL shown by GitHub Pages.

The included `.nojekyll` file enables direct static publication.

[GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
