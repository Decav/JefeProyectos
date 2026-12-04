# Entrega HU-ESTETICA-57: Iconos de Joyeria y Body Skin R15 del Trofeo del Cuerno Roto

## 1. Resumen de Entregables

### Iconos de Armadura (Revisados y Ubicados)
- `Assets/Icons/Items/Armor/TowerHorn/Icon_Item_tower_horn_chest.png` (512x512 RGBA)
- `Assets/Icons/Items/Armor/TowerHorn/Icon_Item_tower_horn_gloves.png` (512x512 RGBA)
- `Assets/Icons/Items/Armor/TowerHorn/Icon_Item_tower_horn_legs.png` (512x512 RGBA)

### Iconos de Joyeria — Reliquias de los Nueve (`Assets/Temp/ReliquiasNueve/`)
- `Assets/Temp/ReliquiasNueve/Icon_Item_relic_nine_collar.png` (512x512 RGBA, 264 KB, fondo transparente)
- `Assets/Temp/ReliquiasNueve/Icon_Item_relic_nine_ring_atk.png` (512x512 RGBA, 244 KB, fondo transparente)
- `Assets/Temp/ReliquiasNueve/Icon_Item_relic_nine_ring_matk.png` (512x512 RGBA, 341 KB, fondo transparente)

### Body Skin R15 — Trofeo del Cuerno Roto (`Assets/Temp/FrostfangR15/`)
- `Assets/Temp/FrostfangR15/tower_horn_classic_shirt_r15_v4.png` (585x559 RGBA, full-bleed sin huecos de mascara)
- `Assets/Temp/FrostfangR15/tower_horn_classic_pants_r15_v4.png` (585x559 RGBA, full-bleed sin huecos de mascara)

## 2. Validacion Tecnica del Mapa UV (`v3`)

- **Dimensiones:** `585x559` PNG RGBA en ambos mapas.
- **Validacion alfa pixel a pixel:** `diff_alpha_pixels = 0` comparado contra las mascaras canonicas `Assets/Clothing/EST-07/hunter_classic_shirt_r15.png` y `hunter_classic_pants_r15.png`. Cero pixeles opacos fuera de islote.
- **Correcciones aplicadas respecto a `v2`:**
  - Re-mapeo completo de cada isla UV (`Torso Up/Down/Front/Back/Sides` y `Arms/Legs Up/Down/4 caras`) desde el arte painterly `585x559` del Warlord hacia los islotes exactos `R15` de `EST-07`, manteniendo la misma calidad pictorica en todas las caras (cero bloques planos).
  - Tapas superiores de hombros (`Up`) cubiertas al 100% con hombrera de acero oscuro y ribete bronce (elimina la franja clara sobre los hombros).
  - Dilatacion de bordes previa al recorte con la mascara canonica para eliminar pixeles claros o semitransparentes en las costuras (`diff_alpha_pixels = 0`).
- **Coherencia con iconos aprobados:** acero oscuro desgastado, ribetes bronce, pelaje marron, tabardo carmesi con emblema de colmillo blanco y cuero marron oscuro.

## 3. Referencias Utilizadas

- `Assets/Icons/Items/Armor/TowerHorn/Icon_Item_tower_horn_chest.png`, `..._gloves.png`, `..._legs.png`
- `Assets/Clothing/EST-07/hunter_classic_shirt_r15.png` y `hunter_classic_pants_r15.png`
- `Assets/Temp/FrostfangR15/tower_horn_classic_shirt_r15_v2.png` y `tower_horn_classic_pants_r15_v2.png`

## 4. Subida y Previews en Studio (Aislado en `Workspace.ModelTest`)

- **Rig de preview:** `Workspace.ModelTest.HU57_TowerHorn_R15_Preview` (sin tocar rigs de produccion).
- **Shirt R15 (`v4`):** `rbxassetid://119959578259450`
- **Pants R15 (`v4`):** `rbxassetid://120164500692142`
- **Capturas:**
  - `Assets/Temp/FrostfangR15/Previews/tower_horn_r15_front_v3.jpg`
  - `Assets/Temp/FrostfangR15/Previews/tower_horn_r15_back_v3.jpg`
  - `Assets/Temp/FrostfangR15/Previews/tower_horn_r15_side_v3.jpg`
- **Pendientes:** aprobacion final del PO para mover los 3 iconos de `Assets/Temp/ReliquiasNueve/` a su carpeta final y registrar los `rbxassetid://` de `v3` y joyeria en `ASSETS_POLICY.md`. (Nota: `Workspace.ModelTest` queda en sombra con la iluminacion de crepusculo actual; las capturas se tomaron en Edit sin alterar `Lighting`.)
