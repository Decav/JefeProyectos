# Entrega HU-ESTETICA-56: Eir, Brasa Menor, Runas e Iconos de Codex

## 1. Modelos y Props en Roblox Studio

| Asset | Tipo | Ubicacion en Hub / Master | Dimensiones (studs) | PrimaryPart / Pivote | Colision | Punto de Anclaje VFX |
|---|---|---|---|---|---|---|
| `Eir` | NPC R15 (`Model` + `Humanoid`) | `Workspace.Hub.Village.CentralPlaza.Eir` / `ReplicatedStorage.Assets.Models.NPCs.Eir` | `4.00 x 5.46 x 2.16` | `HumanoidRootPart` | Rig base R15; accesorios `CanCollide = false` | N/A |
| `Prop_BrasaMenor` | Prop de Lore | `Workspace.Hub.Village.CentralPlaza.Prop_BrasaMenor` / `ReplicatedStorage.Assets.Models.Props.Prop_BrasaMenor` | `3.52 x 3.23 x 3.52` | `BasePedestal` (base en suelo) | Solo `BasePedestal` | `GoldenEmbers.VFXAnchor` |
| `Prop_Runa_Plaza` | Prop de Lore | `Workspace.Hub.Village.CentralPlaza.Prop_Runa_Plaza` / `ReplicatedStorage.Assets.Models.Props.Prop_Runa_Plaza` | `1.80 x 2.92 x 1.80` | `BaseStone` (base en suelo) | Solo `BaseStone` | `ObeliskShaft.VFXAnchor` |
| `Prop_Runa_Forja` | Prop de Lore | `Workspace.Hub.Village.BlacksmithForge.Prop_Runa_Forja` / `ReplicatedStorage.Assets.Models.Props.Prop_Runa_Forja` | `2.10 x 2.46 x 1.70` | `BaseStone` (base en suelo) | Solo `BaseStone` | `TiltedSlab.VFXAnchor` |
| `Prop_Runa_Espejo` | Prop de Lore | `Workspace.Hub.HeladaZone.Prop_Runa_Espejo` / `ReplicatedStorage.Assets.Models.Props.Prop_Runa_Espejo` | `2.64 x 2.50 x 2.20` | `IcePedestal` (base en suelo) | Solo `IcePedestal` | `RoundRunestone.VFXAnchor` |

### Notas tecnicas de los modelos
- **Paleta:** `#1B2A3A` (azul noche), `#F4EDE0` (pergamino), `#C89445` / `#E0B96A` (dorado Hearthbound Gold), `#4B4F55` (hierro), `#7FB6C9` / `#B9E6F2` (hielo).
- **Materiales:** `Fabric`, `Leather`, `Wood`, `Metal`, `Slate`, `Ice`, `Neon`, `SmoothPlastic`.
- **Higiene SDD:** cero `Script`, `LocalScript`, `AnimationController`, `Sound`, `ParticleEmitter`, `PointLight`, `Trail` o `ProximityPrompt` dentro de los modelos. Todas las piezas secundarias estan soldadas con `WeldConstraint`.

## 2. Iconos de Codex (`Assets/Icons/Lore/`)

| Icono | Uso | Master / Produccion | Previews |
|---|---|---|---|
| `Icon_Lore_Brasa.png` | La Brasa de Vandrheim | `512x512` PNG RGBA (alfa transparente) | `_256.png`, `_64.png` en `Previews/Icons/` |
| `Icon_Lore_Eir.png` | Eir, Guardiana de la Brasa | `512x512` PNG RGBA (alfa transparente) | `_256.png`, `_64.png` en `Previews/Icons/` |
| `Icon_Lore_Runa_Plaza.png` | Runa de la Plaza | `512x512` PNG RGBA (alfa transparente) | `_256.png`, `_64.png` en `Previews/Icons/` |
| `Icon_Lore_Runa_Forja.png` | Runa de la Forja | `512x512` PNG RGBA (alfa transparente) | `_256.png`, `_64.png` en `Previews/Icons/` |
| `Icon_Lore_Runa_Espejo.png` | Runa del Espejo | `512x512` PNG RGBA (alfa transparente) | `_256.png`, `_64.png` en `Previews/Icons/` |

- **Fragmento runico virtual:** usa el icono generico de quest item segun el alcance de la HU.

## 3. Pendientes / Notas

- **Opcional Brenna y Halvar:** no incluidos en esta entrega para priorizar el vertical slice principal.
- **Upload de iconos a Roblox Cloud:** los cinco iconos quedan en `ASSETS_POLICY.md` como `Pendiente de subida` hasta aprobacion del PO.
- **Capturas de viewport en Studio:** al haberse reabierto Studio recientemente, conviene revisar `Eir`, `Prop_BrasaMenor` y las tres runas directamente en el viewport de Valgard/HeladaZone para ajustar posicion exacta respecto a los `ProximityPrompt` de `R6.67`.
