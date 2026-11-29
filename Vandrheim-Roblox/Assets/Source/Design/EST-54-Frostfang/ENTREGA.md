# ENTREGA HU-ESTETICA-54: Modelos y animaciones del Colmillo de Escarcha

**Estado:** Aprobado por el PO (`ApprovalStatus = "Approved"`)
**Fecha:** 2026-11-27
**Ubicación en Studio:** `ReplicatedStorage.Assets.Models.Enemies`

---

## 1. Modelos entregados

Los 5 humanoides utilizan rig **Roblox R6 estándar (`Roblox-R6-BodySkin-v1`)** con **Body Skins `585×559` full-bleed**, caras genéricas transparentes (`Decal` en `Head`) y accesorios Mesh AI (`HelmetMesh`, armas y props). El sabueso (`frostfang_hound`) utiliza el rig cuadrúpedo `Motor6D-MeshAI-Quadruped-v1`.

Todos los modelos tienen `PrimaryPart = HumanoidRootPart`, `Humanoid.RigType = R6`, `Anchored = false`, `CanCollide = false` / `Massless = true` en todas las piezas excepto `HumanoidRootPart`, y `0` scripts, sonidos o partículas.

| # | `modelId` | Nombre display | Rig | Escala vs ref. | BoundingBox (X, Y, Z) | Shirt / Pants IDs | Cara (`Decal`) |
|---|---|---|---|---|---|---|---|
| 1 | `frostfang_raider` | Merodeador del Colmillo | Roblox R6 + BodySkin | 1.00x | (4.45, 6.19, 2.72) | `139361783574337` / `82964376787700` | `112507942892658` |
| 2 | `frostfang_harpooner` | Arponero del Colmillo | Roblox R6 + BodySkin | 0.98x | (3.92, 5.46, 5.59) | `104119390109061` / `79271647387416` | `75619498443659` |
| 3 | `frostfang_shaman` | Chamán del Colmillo | Roblox R6 + BodySkin | 1.00x | (4.40, 5.95, 5.10) | `134748963094990` / `120321983061895` | `75619498443659` |
| 4 | `frostfang_brute` | Bruto del Colmillo | Roblox R6 + BodySkin | 1.25x | (5.00, 6.25, 5.77) | `94927800085818` / `112902915199762` | `112507942892658` |
| 5 | `frostfang_warlord` | Jefe de Guerra del Colmillo | Roblox R6 + BodySkin | 1.35x | (5.45, 8.60, 7.27) | `132249210650188` / `91404522616668` | `112507942892658` |
| 6 | `frostfang_hound` | Sabueso del Colmillo | Cuadrúpedo MeshAI | 1.05x lobo | (4.30, 3.60, 2.31) | MeshAI PBR integrado | Integrada |

---

## 2. Jerarquía, Joints y Accesorios

### Humanoides R6 (5 modelos)
- **Partes corporales R6:** `HumanoidRootPart`, `Torso`, `Head`, `Left Arm`, `Right Arm`, `Left Leg`, `Right Leg` (`SmoothPlastic`, `BodyColors` `#9E7A60`).
- **Joints base (`Motor6D`):** `RootJoint` (`HumanoidRootPart -> Torso`), `Neck` (`Torso -> Head`), `Left Shoulder` (`Torso -> Left Arm`), `Right Shoulder` (`Torso -> Right Arm`), `Left Hip` (`Torso -> Left Leg`), `Right Hip` (`Torso -> Right Leg`).
- **Armas y accesorios por modelo:**
  - `frostfang_raider`: `HelmetMesh` (`109890093399750`) soldado a `Head`; `Weapon` (`frostfang_raider_axe`, `WeaponJoint`) en `Right Arm`; `Shield` (`frostfang_round_shield`, `ShieldJoint`) en `Left Arm`.
  - `frostfang_harpooner`: `HelmetMesh` (`91009055427990`) soldado a `Head`; `Weapon` (`frostfang_harpoon`, `WeaponJoint`) en `Right Arm`; `Quiver` (`frostfang_quiver`, `QuiverJoint`) en `Torso`.
  - `frostfang_shaman`: `HelmetMesh` (`110538867204752`) soldado a `Head`; `Weapon` (`frostfang_staff`, `WeaponJoint`) en `Right Arm`.
  - `frostfang_brute`: `Weapon` (`frostfang_greataxe`, `WeaponJoint`) en `Right Arm`.
  - `frostfang_warlord`: `HelmetMesh` (`80757318863597`) soldado a `Head`; `Weapon` (`frostfang_waraxe`, `WeaponJoint`) en `Right Arm`; `Horn` (`frostfang_horn`) y `Banner` (`frostfang_banner`) soldados al `Torso`.

### Cuadrúpedo (`frostfang_hound`)
- **Partes:** `HumanoidRootPart`, `Torso`, `Head`, `Tail`, `IceMane`, `FrontLeftLeg`, `FrontRightLeg`, `BackLeftLeg`, `BackRightLeg`.
- **Joints (`Motor6D`):** `RootJoint`, `Neck`, `TailJoint`, `IceManeJoint`, `FrontLeftHip`, `FrontRightHip`, `BackLeftHip`, `BackRightHip`.

---

## 3. Animaciones validadas en Play

| Modelo | Idle / Walk | Ataque básico | Especial (`KeyframeSequence`) |
|---|---|---|---|
| `frostfang_raider` | Idle: `humanoid` (`131367916642722`) / Walk: `frostfang_r6_walk_v1` (1.20s loop, `Movement`) | `frostfang_r6_attack_v1` (0.87s) y `frostfang_r6_attack_v2` (0.83s, `Action`) | — |
| `frostfang_harpooner` | Idle: `humanoid` (`131367916642722`) / Walk: `frostfang_r6_walk_v1` | `frostfang_r6_attack_v1` / `v2` | — |
| `frostfang_shaman` | Idle: `humanoid` (`131367916642722`) / Walk: `frostfang_r6_walk_v1` | `frostfang_r6_attack_v1` / `v2` | — |
| `frostfang_brute` | Idle: `humanoid` (`131367916642722`) / Walk: `frostfang_r6_walk_v1` | `frostfang_r6_attack_v1` / `v2` | `frostfang_r6_brute_slam_v1` (1.27s, `Action`, `1.2s` telegraph) |
| `frostfang_warlord` | Idle: `humanoid` (`131367916642722`) / Walk: `frostfang_r6_walk_v1` | `frostfang_r6_attack_v1` / `v2` | `frostfang_r6_warlord_horn_roar_v1` (1.40s, `Action`) + comparte `frostfang_r6_brute_slam_v1` |
| `frostfang_hound` | Reutiliza `quadruped` walk (`117577418525051`, 0.53s) | Reutiliza `quadruped` attack (`90158245694419`, 0.70s) | — |

- **Fuentes JSON:** `Assets/Animations/frostfang_r6_walk_v1.json`, `frostfang_r6_attack_v1.json`, `frostfang_r6_attack_v2.json`, `frostfang_r6_brute_slam_v1.json`.
- **Almacenamiento en Studio:** `ServerStorage.RBX_ANIMSAVES.frostfang_r6` y dentro de `AnimSaves` de cada modelo en `ReplicatedStorage.Assets.Models.Enemies`.

---

## 4. Caras genéricas creadas (`Assets/Images/NPCs/Faces/`)

- `Face_Enemy_Barbarian_Fierce.png` (`rbxassetid://112507942892658`)
- `Face_Enemy_Scout_Cold.png` (`rbxassetid://75619498443659`)
- `Face_Ally_Warrior_Noble.png` (`rbxassetid://81935775347377`)
- `Face_Ally_Villager_Friendly.png` (`rbxassetid://135600150024753`)

---

## 5. Previews finales

- Frontal y escala junto a `helada_frost_knight`: `Previews/EST54_Frostfang_Front_Scale.jpg`
- Lateral: `Previews/EST54_Frostfang_Side.jpg`
- Trasera: `Previews/EST54_Frostfang_Back.jpg`
