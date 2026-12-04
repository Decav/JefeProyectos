# HU-ESTETICA-57: Iconos de joyería y body skin R15 del Trofeo del Cuerno Roto

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Assets / Items / Torre del Cuerno Roto
**Prioridad:** Alta — arte final para los sets épicos de la torre
**Estado:** Completada — entrega del diseñador; IDs registrados; QA visual pendiente
**Tipo:** Producción de iconos y body skin (diseñador; sin código de gameplay)
**Fase GDD:** Items / Endgame / Torre
**Depende de:** HU-R6.74 (set de armadura Trofeo del Cuerno Roto), HU-R6.75 (set de joyería Reliquias de los Nueve), HU-ESTETICA-54 (referencia visual del Frostfang Warlord), `skills/roblox-r15-body-skins/SKILL.md`, `ASSETS_POLICY.md`, plantillas R15 de `Assets/Clothing/EST-07/`, aprobación del PO sobre los 3 iconos de armadura ya entregados
**Componentes observados:** `Assets/Temp/Icon_Item_frostfang_warlord_chest.png`, `..._gloves.png`, `..._legs.png`, `Assets/Source/Design/EST-54-Frostfang/Textures/Shirt_Frostfang_Warlord_585x559.png`, `Pants_Frostfang_Warlord_585x559.png`, `Assets/Clothing/EST-07/*_classic_*_r15.png`, iconos `Icon_Item_collar_frost` / `Icon_Item_ring_frost`
**No modifica:** código, `ItemConfig`, loot, stats, UI ni assets ya aprobados; no integra nada en Studio.

---

### Narrativa (INVEST)

**Como** jugador que consigue el Trofeo del Cuerno Roto y las Reliquias de los Nueve,
**quiero** iconos de joyería y un body skin R15 que se vean como el trofeo de Skall,
**para** que el set se sienta coherente en la mochila, el equipo y el avatar.

**Como** equipo,
**quiero** que el diseñador entregue los 3 iconos de joyería y las dos texturas R15 (shirt/pants),
**para** completar el arte del set sin bloquear la lógica de R6.74/R6.75.

---

### Descripción / Contexto

El diseñador ya entregó los **3 iconos de armadura** del set (`chest`, `gloves`, `legs`) en `Assets/Temp/`, basados en el Frostfang Warlord. Falta:

1. **Iconos de joyería** de las Reliquias de los Nueve: collar, anillo ATK y anillo MATK.
2. **Body skin R15** del Trofeo del Cuerno Roto: shirt (torso + brazos/guantes) y pants (piernas/grebas).
3. **Revisión y cierre** de los 3 iconos de armadura ya entregados: aprobación, renombre y movimiento a la carpeta final.

**Hallazgo importante:** el Frostfang Warlord usa **R6** (`Roblox-R6-BodySkin-v1`, texturas 585×559, confirmado en la entrega EST-54). **No se puede aplicar la textura R6 directamente a R15**: cambia el layout UV. El body skin del jugador debe repintarse sobre la **plantilla R15** y reaplicar la máscara alfa.

**Criterio de hecho global:** el diseñador entrega 3 iconos de joyería 512×512 RGBA con transparencia y estilo consistente con los iconos de armadura, más un shirt y un pants R15 de 585×559 RGBA que respetan la máscara alfa, se leen como el Trofeo del Cuerno Roto y cubren torso/brazos/guantes y piernas/grebas; los 3 iconos de armadura quedan aprobados, renombrados y ubicados en su carpeta final.

---

### Especificaciones Técnicas / Contratos

#### 1. Iconos de joyería (3)

| Ítem | Archivo propuesto | Diseño |
|---|---|---|
| Gargantilla de los Nueve | `Icon_Item_relic_nine_collar.png` | Collar/gorjal de acero oscuro y bronce, nueve placas rúnicas alrededor del cuello, colgante central de colmillo roto blanco, tela carmesí, pelaje marrón y gema roja |
| Anillo del Filo Nueve (ATK) | `Icon_Item_relic_nine_ring_atk.png` | Anillo de sello de acero oscuro con motivo de colmillo/hoja, banda de bronce con nueve runas, gema carmesí |
| Anillo del Sello Nueve (MATK) | `Icon_Item_relic_nine_ring_matk.png` | Anillo de sello de acero oscuro con sello de nueve runas, banda de bronce, gema azul escarcha y acento carmesí |

Reglas:

* **Formato:** PNG RGBA **512×512**, fondo transparente, sin marco, sin texto.
* **Encuadre:** 3/4, centrado, objeto ~85% del lienzo, misma cámara/luz que los iconos de armadura.
* **Estilo:** painterly, fantasy, coherente con `Icon_Item_frostfang_warlord_*` y `Icon_Item_collar_frost`/`Icon_Item_ring_frost` (pero sin hielo azul dominante).
* **Paleta:** acero oscuro desgastado, bronce, cuero marrón, carmesí profundo, pelaje marrón, blanco hueso, rojo/azul de gema.
* **Legibilidad:** a 64 px debe distinguirse collar vs anillo ATK vs anillo MATK.
* **Sin** armas, personajes, manos ni fondo.

#### 2. Body skin R15 (shirt + pants)

**Referencia visual:** los 3 iconos de armadura y las texturas R6 del Warlord. **No copiar la textura R6**: usarla solo como referencia de diseño.

**Plantillas:** usar la plantilla R15 correspondiente de `Assets/Source/References/Roblox-Classic-Clothing-Templates/` y la máscara alfa canónica de `Assets/Clothing/EST-07/` (o la que indique el flujo R15). Respetar los islotes UV; no redibujar ni reordenar.

| Archivo | Cobertura | Diseño |
|---|---|---|
| `tower_horn_classic_shirt_r15_v1.png` | Torso + brazos/guantes | Peto de acero oscuro, manto de pelaje marrón en cuello/hombros, tabardo carmesí con emblema de colmillos blancos, ribetes de bronce, cinturón de cuero; guanteletes de acero con puños de pelaje |
| `tower_horn_classic_pants_r15_v1.png` | Piernas/grebas | Pantalón de cuero marrón oscuro, grebas y rodilleras de acero desgastado, ribetes de bronce, puños de pelaje sobre botas de acero |

Reglas:

* **Formato:** PNG RGBA **585×559**; no usar 512×512 para el body skin.
* **Alfa:** cada píxel alfa debe coincidir con la máscara R15; fuera de la plantilla, transparente; dentro, conservar los valores alfa de la máscara. Reaplicar la máscara después de pintar.
* **Mapas separados:** shirt (torso y brazos/guantes) y pants (piernas/grebas); no crear mallas 3D ni accesorios separados.
* **Continuidad:** costuras y caras frontales/traseras/laterales coherentes; el tabardo y el emblema deben leerse en el frente del torso.
* **Gloves:** se pintan en el mapa del shirt (brazos/manos), no como pieza 3D.
* **Greaves/boots:** se pintan en el mapa del pants.
* **Paleta y motivos:** los mismos que los iconos de armadura; el body skin debe verse como la versión vestida del set, no como una armadura genérica.
* **R6/R15:** prohibido aplicar la textura R6 del Warlord directamente; el layout no coincide. Si se usa como referencia, reconstruir el diseño en los islotes R15.
* **Preview:** montar shirt/pants en un rig R15 limpio y aislado en Studio; revisar frente, espalda y laterales; reportar capturas. No tocar el rig de producción.

#### 3. Revisión de los 3 iconos de armadura ya entregados

* Archivos actuales: `Assets/Temp/Icon_Item_frostfang_warlord_chest.png`, `..._gloves.png`, `..._legs.png`.
* Validar: 512×512 RGBA, transparencia limpia, encuadre 3/4, estilo y paleta.
* Si el PO los aprueba:
  * renombrar a `Icon_Item_tower_horn_chest.png`, `..._gloves.png`, `..._legs.png`;
  * mover a `Assets/Icons/Items/Armor/TowerHorn/`;
  * registrar en `ASSETS_POLICY.md` cuando se suban a Roblox (el dev/PO aporta los `rbxassetid`).
* No rehacerlos salvo que el PO pida ajustes; esta HU los toma como referencia para joyería y body skin.

#### 3.1 IDs registrados (2026-12-02)

| Asset | rbxassetid |
|---|---|
| `Icon_Item_tower_horn_chest` | `rbxassetid://85430968642698` |
| `Icon_Item_tower_horn_gloves` | `rbxassetid://116775661928490` |
| `Icon_Item_tower_horn_legs` | `rbxassetid://83979970244191` |
| `Icon_Item_relic_nine_collar` | `rbxassetid://106736343991425` |
| `Icon_Item_relic_nine_ring_atk` | `rbxassetid://125645384466323` |
| `Icon_Item_relic_nine_ring_matk` | `rbxassetid://108047019730486` |
| `tower_horn_classic_shirt_r15_v4` | `rbxassetid://119959578259450` |
| `tower_horn_classic_pants_r15_v4` | `rbxassetid://120164500692142` |

#### 4. Referencias y restricciones

* Leer `skills/roblox-r15-body-skins/SKILL.md` antes de pintar.
* Referencias visuales:
  * `Assets/Temp/Icon_Item_frostfang_warlord_chest.png` (paleta y motivos).
  * `Assets/Temp/Icon_Item_frostfang_warlord_gloves.png`.
  * `Assets/Temp/Icon_Item_frostfang_warlord_legs.png`.
  * `Assets/Source/Design/EST-54-Frostfang/Textures/Shirt_Frostfang_Warlord_585x559.png` y `Pants_...` (solo referencia R6).
  * `Assets/Images/Enemies/Portraits/Portrait_Enemy_FrostfangWarlord.png` (diseño del personaje).
  * `Assets/Icons/Items/Accessories/Icon_Item_collar_frost.png` y `Icon_Item_ring_frost.png` (encuadre de joyería).
* No generar arte desde cero con IA sin control de UV; si se usa una herramienta generativa, reaplicar la máscara y validar cada píxel alfa.
* No subir a Roblox ni integrar en Studio sin autorización explícita.
* No modificar `ItemConfig`, HUs, código, economía ni assets aprobados.
* Los archivos nuevos quedaron en `Assets/Temp/` hasta la aprobación final; los IDs ya están registrados y los iconos de armadura están en su carpeta final.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Iconos de joyería

* **GIVEN** los 3 iconos de joyería entregados
* **WHEN** se revisan a 512×512
* **THEN** tienen fondo transparente, encuadre 3/4 y estilo coherente con los iconos de armadura
* **AND** collar, anillo ATK y anillo MATK se distinguen entre sí a 64 px
* **AND** no tienen texto, marco, manos ni fondo

#### Escenario 2: Body skin R15 válido

* **GIVEN** el shirt y el pants R15
* **WHEN** se comparan con la máscara canónica
* **THEN** dimensiones 585×559 y cada píxel alfa coincide con la máscara
* **AND** no hay píxeles opacos fuera de la plantilla
* **AND** no se usó la textura R6 directamente

#### Escenario 3: Cobertura de piezas

* **GIVEN** el body skin montado en un R15
* **WHEN** se revisa frente, espalda y laterales
* **THEN** el pecho, los guantes y las piernas se leen como el set
* **AND** el tabardo/emblema queda en el frente del torso
* **AND** las grebas/botas quedan en las piernas
* **AND** no hay costuras ni detalles fuera de islote

#### Escenario 4: Coherencia con los iconos

* **GIVEN** los iconos de armadura y el body skin
* **WHEN** se comparan paleta y motivos
* **THEN** acero oscuro, pelaje, carmesí y bronce coinciden
* **AND** el body skin no se ve como una armadura genérica

#### Escenario 5: Revisión de iconos de armadura

* **GIVEN** los 3 iconos entregados en `Assets/Temp/`
* **WHEN** el PO los aprueba
* **THEN** se renombran a `Icon_Item_tower_horn_*`
* **AND** se mueven a `Assets/Icons/Items/Armor/TowerHorn/`
* **AND** quedan registrados para su subida

#### Escenario 6: Handoff

* **GIVEN** la entrega del diseñador
* **WHEN** se revisa el manifiesto
* **THEN** incluye rutas, dimensiones, validación alfa, previews y limitaciones
* **AND** no se declara integrado ni aprobado sin revisión del PO

---

### Entregables

* `Assets/Temp/ReliquiasNueve/Icon_Item_relic_nine_collar.png` (512×512 RGBA).
* `Assets/Temp/ReliquiasNueve/Icon_Item_relic_nine_ring_atk.png` (512×512 RGBA).
* `Assets/Temp/ReliquiasNueve/Icon_Item_relic_nine_ring_matk.png` (512×512 RGBA).
* `Assets/Temp/FrostfangR15/tower_horn_classic_shirt_r15_v1.png` (585×559 RGBA).
* `Assets/Temp/FrostfangR15/tower_horn_classic_pants_r15_v1.png` (585×559 RGBA).
* Previews del R15 (frente, espalda, lateral) en `Assets/Temp/FrostfangR15/Previews/`.
* Nota de entrega con rutas, dimensiones, validación alfa, referencias y limitaciones.

---

### Alcance

#### Incluye

* 3 iconos de joyería.
* Shirt + pants R15 del Trofeo del Cuerno Roto.
* Revisión, renombre y movimiento de los 3 iconos de armadura si se aprueban.
* Validación alfa y preview R15.
* Nota de entrega.

#### No incluye

* Código, `ItemConfig`, loot, stats, UI o integración en Studio.
* Mallas 3D, accesorios, armas, cascos u hombreras separadas.
* Rehacer los iconos de armadura salvo pedido del PO.
* Subida a Roblox sin autorización.
* Body skin R6 ni reutilización directa de la textura R6.

---

### Definition of Done (DoD)

* [ ] 3 iconos de joyería 512×512 RGBA, transparentes y coherentes con la armadura.
* [ ] Shirt R15 585×559 con alfa idéntico a la máscara.
* [ ] Pants R15 585×559 con alfa idéntico a la máscara.
* [ ] Cobertura correcta de torso, guantes y piernas; sin detalles fuera de islote.
* [ ] Preview R15 frente/espalda/lateral.
* [ ] 3 iconos de armadura revisados; renombrados/movidos si el PO aprueba.
* [ ] Nota de entrega con rutas, dimensiones, validación y limitaciones.
* [ ] Sin código, sin assets aprobados modificados y sin subida no autorizada.

---

### Decisiones por defecto

| Tema | Default |
|---|---|
| Iconos de joyería | 512×512 RGBA, 3/4, transparente |
| Body skin | 585×559 RGBA, R15, shirt + pants |
| Referencia del Warlord | Solo visual; no copiar R6 |
| Gloves | Pintados en el shirt |
| Greaves/boots | Pintados en el pants |
| Iconos de armadura | Se revisan; renombre/movimiento solo con aprobación |
| Preview | R15 limpio y aislado en Studio |
| Subida a Roblox | Solo con autorización |

---

### Estimación (orientativa)

2–3 sesiones de diseño: 3 iconos de joyería, adaptación R15 del shirt, adaptación R15 del pants, validación alfa y previews.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-12-01 | Creación de HU-ESTETICA-57: iconos de joyería de Reliquias de los Nueve y body skin R15 del Trofeo del Cuerno Roto. El Frostfang Warlord es R6; el body skin del jugador se repinta sobre la plantilla R15. Los 3 iconos de armadura ya entregados se revisan y se renombran si el PO los aprueba. |
