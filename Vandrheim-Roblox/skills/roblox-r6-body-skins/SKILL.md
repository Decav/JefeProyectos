---
name: roblox-r6-body-skins
description: Create, upload, and validate Roblox R6 classic shirt and pants body-skin textures (585x559) with full-bleed limb coverage and clean head/accessory setup for Vandrheim NPCs and enemies.
---

# Vandrheim R6 Body-Skin Workflow

Use this skill to dress Roblox R6 rigs (`Humanoid.RigType = R6`) with high-detail classic `Shirt` and `Pants` textures (`585x559` RGBA) paired with clean Roblox accessories or Mesh AI faction gear—never blocky geometric armor or clothing parts.

## 1. Core Principles (Zero-Iteration Rules)

- **100% Full-Bleed Limb & Torso Coverage (mandatory):**
  - Every UV island (`64x128`, `128x128`, `128x64`, `64x64`) MUST have `alpha = 255` across **100% of its pixels**—no antialiased soft borders against white/transparent, no margins, and no anatomical silhouette cutouts.
  - **Never** reuse an R15 template mask with soft edges on an R6 block: any semi-transparent edge pixel exposes raw `BodyColors` along the rectangular seams of R6 limbs.
  - Leave `alpha = 0` **only** in the empty gutters outside the UV islands.
- **Keep Clothing in UV Maps, Not 3D Blocks:** Paint tunics, breastplates, tabards, belts, pauldrons, chainmail, bracers, cuffs, trousers, robe hems, and boots directly into `Shirt` and `Pants`. Never build skirts, mantles, or cloaks out of rectangular `Part`s.
- **Classic `Part` + `SpecialMesh(Head)` for Faces:**
  - Always use a `Part` named `Head` (`Size = 1.5, 1, 1`, `Material = SmoothPlastic`) with a `SpecialMesh` (`MeshType = Enum.MeshType.Head`, `Scale = 1.25, 1.25, 1.25`) and a transparent `Decal` (`Name = "face"`, `Face = Enum.NormalId.Front`).
  - **Never** apply a face `Decal` onto a `MeshPart` head—cylindrical MeshPart UVs stretch and misalign the face.
  - For symmetric `256x256` RGBA face decals: center eyes at `x = 88` and `168`, `y = 112`, eyebrows around `y = 82`, and mouth around `y = 152` (or scale `2x` for `512x512`).
- **Hair vs. Faction Gear:**
  - For human/civilian NPC hair, prefer standard Roblox catalog `Hat`/`Accessory` assets (via `search_asset` + `insert_asset`, stripping any scripts and welding `Handle` to `Head`) instead of Mesh AI hair or stacked `Part`s.
  - Reserve `Mesh AI` (`generate_mesh`) for faction helmets, weapons, staves, and unique silhouettes.

## 2. Generate or Paint Source Artwork

- **Option A (ImageGen plates):** Generate front/back torso plates and full-bleed rectangular arm/leg sheets (edge-to-edge, no background).
- **Option B (Procedural textured cloth in Python `PIL` + `numpy`, fallback when ImageGen quota is exhausted or for clean cloth uniforms):**
  - Generate `make_cloth_patch(w, h, base_rgb)` with subtle woven fabric noise (`±3..5` per channel) and gentle horizontal edge shading (`-10 * x^2`) so limbs and torso look rich and 3D rather than flat plastic.

## 3. Exact 585x559 R6 UV Map Layout & Vertical Bands

Export `Shirt` and `Pants` as `585x559` PNG RGBA.

### Shirt (`585x559`)
- **Torso:**
  - Up `(231, 10)` `128x64` | Front `(231, 74)` `128x128` | Down `(231, 203)` `128x64`
  - Right Side `(165, 74)` `64x128` | Left Side `(361, 74)` `64x128` | Back `(427, 74)` `128x128`
  - *Belt band:* `y = 174..194` across all 4 vertical torso faces (`x = 165, 231, 361, 427`) so the belt wraps seamlessly 360 degrees.
- **Right Arm (`L, B, R, F`):**
  - Up `(217, 286)` `64x64` (sleeve top)
  - L `(19, 352)` `64x128` | B `(85, 352)` `64x128` | R `(151, 352)` `64x128` | F `(217, 352)` `64x128`
  - Down `(217, 484)` `64x64` (100% hand skin or glove color)
- **Left Arm (`F, L, B, R`):**
  - Up `(308, 286)` `64x64` (sleeve top)
  - F `(308, 352)` `64x128` | L `(374, 352)` `64x128` | B `(440, 352)` `64x128` | R `(506, 352)` `64x128`
  - Down `(308, 484)` `64x64` (100% hand skin or glove color)
- **Exact Vertical Bands inside each `64x128` Arm face (`local y = 0..127`):**
  - `y = 0..75` (`76 px`, global `352..427`): sleeve / shoulder trim / bracer (`y = 56..73`).
  - `y = 76..83` (`8 px`, global `428..435`): cuff / wrist trim.
  - `y = 84..127` (`44 px`, global `436..479`): hand skin or glove. **Never** place skin above `local y = 84` (`global y = 436`) or pale skin will bleed onto the lower forearm.

### Pants (`585x559`)
- **Pelvis:** same torso UV coordinates as Shirt (`231, 10`, `231, 74`, `231, 203`, `165, 74`, `361, 74`, `427, 74`).
- **Right Leg (`L, B, R, F`):** same Right Arm UV coordinates (`217, 286`, `19..217, 352`, `217, 484`).
- **Left Leg (`F, L, B, R`):** same Left Arm UV coordinates (`308, 286`, `308..506, 352`, `308, 484`).
- **Exact Vertical Bands inside each `64x128` Leg face (`local y = 0..127`):**
  - `y = 0..71` (`72 px`, global `352..423`): trousers / robe skirt.
  - `y = 72..79` (`8 px`, global `424..431`): robe hem / boot cuff trim.
  - `y = 80..127` (`48 px`, global `432..479`): boot / greave, plus `Down` (`64x64` at `(217, 484)` / `(308, 484)`) filled 100% with boot sole color.

## 4. Upload, Rig Assembly & Verification Checklist

1. **Pre-upload check:** Inspect both `585x559` PNGs with `read_file` and verify `alpha == 255` across 100% of every island.
2. **Upload:** Start a temporary local HTTP server (`python -m http.server <port> --directory <textures_dir>`), call `upload_image` with `http://127.0.0.1:<port>/<file>.png`, then immediately kill the server task.
3. **Clean R6 Rig Assembly:**
   - Clone a clean R6 base rig (e.g. `ReplicatedStorage.Assets.Models.Enemies.frostfang_raider` stripped of enemy gear, scripts, `Sound`, `ParticleEmitter`, `PointLight`, `Highlight`, and `ProximityPrompt`) or build a fresh R6 rig with `Humanoid.RigType = Enum.HumanoidRigType.R6` and `PrimaryPart = HumanoidRootPart`.
   - Set `BodyColors` to skin tone and `SmoothPlastic` on all 6 base R6 parts (`Head`, `Torso`, `Left Arm`, `Right Arm`, `Left Leg`, `Right Leg`).
   - Apply `Shirt.ShirtTemplate`, `Pants.PantsTemplate`, and `Head.face.Texture`.
   - Attach hair (`Hat` / `Accessory` welded to `Head`) and weapon/staff (`WeldConstraint` or `WeaponJoint` `Motor6D` on `Right Arm`) with `CanCollide = false`, `Massless = true`.
4. **Studio Visual QA:** Capture front and side views (`screen_capture`) and inspect via `read_file` to confirm zero seam gaps on arms/legs, centered face, and clean accessory fit.
5. **Registry:** Record all uploaded IDs in `ASSETS_POLICY.md`.
