---
name: roblox-r15-body-skins
description: Create, validate, and preview Roblox R15 classic shirt and pants textures (585x559) with solid full-bleed UV islands and zero seam bleeding for Vandrheim. Use for body-skin artwork, not 3D accessories or gameplay integration.
metadata:
  short-description: Create fitted R15 body-skin textures without skin seams
---

# Vandrheim R15 Body-Skin Workflow

Use this skill for clothing painted onto Roblox R15 body parts through classic `Shirt` and `Pants` templates (`585x559` PNG RGBA). The deliverable is a pair of UV-aligned, full-bleed PNGs and, when authorized, a preview on an isolated R15 rig in `Workspace.ModelTest`.

## 1. Core Principles (Zero Skin-Line Rules)

- **Never use legacy `EST-07` alpha masks:** Older masks under `Assets/Clothing/EST-07/` leave `y = 286..294` transparent on shoulder/leg `Up` islands and contain ~2,442 semi-transparent (`alpha < 255`) border pixels, which cause Roblox R15 to bleed raw `BodyColors` (skin lines) along shoulders, torso, and limb seams.
- **Solid `alpha = 255` + 5 px Outward Overpaint (Mandatory):**
  - Every UV island must be **100% opaque (`alpha = 255`)** with **0 semi-transparent pixels (`semi_px == 0`)** inside or on the borders of islands.
  - Before resizing/pasting any source island (`Shirt`/`Pants` plate), **crop 2 px inward** from the source island edges to strip any white or antialiased border pixels from the source artwork.
  - After placing all islands, **dilate RGB and `alpha = 255` outward by 5 px** (`overpaint` / bleed) so Roblox texture filtering never samples `alpha = 0` at UV boundaries.
- **Verified Reference Layout:** Use `Assets/Clothing/EST-57-TowerHorn/tower_horn_classic_shirt_r15_v4.png` and `Assets/Clothing/EST-57-TowerHorn/tower_horn_classic_pants_r15_v4.png` as the canonical clean `585x559` R15 full-bleed UV reference.
- **Slot Separation:** Chest/torso, shoulders, sleeves, bracers, and gloves go in the `Shirt` map; trousers, thigh plates, knee guards, and boots go in the `Pants` map. Do not build separate 3D parts for body-skin slots.

## 2. Exact 585x559 R15 Full-Bleed UV Coordinates

### Shirt (`585x559` PNG RGBA)
- **Torso:**
  - `Up`: `(231, 8)` `128x66`
  - `Front`: `(231, 74)` `128x128`
  - `Down`: `(231, 202)` `128x64`
  - `Right Side`: `(165, 74)` `66x128`
  - `Left Side`: `(359, 74)` `66x128`
  - `Back`: `(425, 74)` `130x128`
- **Right Arm (`L, B, R, F`):**
  - `Up`: `(215, 284)` `68x68`
  - `L`: `(17, 352)` `68x128` | `B`: `(83, 352)` `68x128` | `R`: `(149, 352)` `68x128` | `F`: `(215, 352)` `68x128`
  - `Down`: `(215, 480)` `68x68`
- **Left Arm (`F, L, B, R`):**
  - `Up`: `(306, 284)` `68x68`
  - `F`: `(306, 352)` `68x128` | `L`: `(372, 352)` `68x128` | `B`: `(438, 352)` `68x128` | `R`: `(504, 352)` `68x128`
  - `Down`: `(306, 480)` `68x68`

### Pants (`585x559` PNG RGBA)
- **Right Leg (`L, B, R, F`):** same Right Arm UV coordinates (`215, 284`, `17..215, 352`, `215, 480`).
- **Left Leg (`F, L, B, R`):** same Left Arm UV coordinates (`306, 284`, `306..504, 352`, `306, 480`).
- **Pelvis (optional if not covered by Shirt):** same Torso UV coordinates (`231, 8`, `231, 74`, `231, 202`, `165, 74`, `359, 74`, `425, 74`).

*Note:* After pasting each island into the `585x559` canvas, run a 5-iteration 4-neighbor RGB + `alpha = 255` dilation pass so every island has solid 5 px overpaint and `semi_px == 0`.

## 3. Verify and Preview

1. **Programmatic check:** Verify `size == (585, 559)`, `mode == "RGBA"`, and `np.sum((alpha > 0) & (alpha < 255)) == 0` (zero semi-transparent pixels).
2. **Visual UV inspection:** Open both flattened `585x559` PNGs with `read_file` to confirm zero light/white border lines between adjacent faces and clean front/back/side continuity.
3. **Upload & Studio Preview (only when authorized):**
   - Upload via temporary local HTTP server + `upload_image`, then kill the server immediately.
   - Mount `ShirtTemplate` and `PantsTemplate` on a clean isolated R15 rig in `Workspace.ModelTest` (ensure `ModelTest_StudioLights` or similar preview lighting is active if the arena is in shadow).
   - Capture front, back, and side views (`screen_capture`) and inspect via `read_file` to confirm zero skin lines on shoulders, arms, torso, and legs.
4. **Keep boundaries clean:** Do not modify production rigs, `ItemConfig`, or runtime code; record uploaded IDs in `ASSETS_POLICY.md` once approved.
