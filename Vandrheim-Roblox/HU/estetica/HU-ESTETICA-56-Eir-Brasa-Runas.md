# HU-ESTETICA-56: Eir, Brasa Menor, runas e iconos de Codex (diseñador)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Arte / Valgard / Campaña
**Prioridad:** Media — reemplaza placeholders del vertical slice
**Estado:** Abierta — lista para diseño
**Tipo:** Producción de modelos, props e iconos (diseñador; sin código)
**Fase GDD:** Campaña / Valgard / Codex
**Depende de:** HU-R6.67 (vertical slice del Capítulo 1), HU-ESTETICA-04/13 (Hearthbound Gold y handoff), HU-ESTETICA-53 (props de Valgard), HU-R6.59 (Codex), `LORE.md`, `ASSETS_POLICY`
**No modifica:** código, quests, stats, loot, UI, prompts, colisiones de gameplay ni economía. El dev integra; el diseñador no escribe scripts.

---

### Narrativa (INVEST)

**Como** diseñador,
**quiero** dar identidad visual a Eir, la Brasa Menor y las runas de Valgard,
**para** que el primer capítulo narrativo no dependa de placeholders y el jugador reconozca los objetos de lore.

**Como** equipo,
**quiero** un paquete acotado de modelos, props e iconos,
**para** reemplazar los placeholders de R6.67 sin tocar lógica ni bloquear la implementación.

---

### Descripción / Contexto

R6.67 se implementa con placeholders: Eir usa un NPC existente, la Brasa Menor es un brasero simple, las runas son props genéricos y el Codex usa iconos genéricos. Esta HU entrega el arte final de ese vertical slice:

* **Eir, Guardiana de la Brasa** — modelo/atuendo final sobre el rig de NPC de Valgard.
* **Brasa Menor** — altar/brasero central de Valgard.
* **Tres runas** — Plaza, Forja y Espejo Glacial.
* **Cinco iconos de Codex** — Brasa, Eir y las tres runas.
* El **Fragmento rúnico virtual** usa el icono genérico de quest item; no requiere icono propio en el vertical slice.
* **Opcional:** siluetas propias de Brenna y Halvar si el tiempo lo permite.

**Criterio de hecho global:** los assets existen con nombres y escalas correctas, se integran sin scripts ni efectos dentro del modelo, mantienen la identidad Hearthbound Gold/Vandrheim y reemplazan los placeholders de R6.67 sin cambiar su lógica.

---

### 1. Eir, Guardiana de la Brasa

**Rol:** NPC principal de la campaña; serena, cansada, guardiana de la memoria. No es una guerrera de primera línea.

**Rig y estructura:**

* Reutilizar el rig R15 de los NPCs de Valgard existentes; no crear un rig nuevo.
* `Model` con `PrimaryPart = HumanoidRootPart`, `Humanoid` y partes soldadas; sin scripts, `AnimationController`, sonidos ni partículas.
* Altura similar a los NPCs actuales; escala 1.0.
* El dev maneja el prompt, la quest y la posición; el modelo solo aporta la silueta.

**Diseño:**

* Túnica larga en azul noche con bordes pergamino; capa corta con forro dorado.
* Detalles de guardiana: brazalete rúnico, cinturón con pequeñas llaves/brasas, cabello recogido.
* Bastón corto con un pequeño brasero/cristal en la punta; opcional, no debe tapar el prompt ni la UI.
* Paleta: `#1B2A3A`, `#F4EDE0`, `#C89445`, acentos `#E0B96A`; sin armadura pesada.
* Rostro legible a distancia de conversación; sin expresiones complejas.
* No incluir texto, iconos de quest ni efectos.

**Ubicación:** misma carpeta de NPCs de Valgard que use el proyecto; nombre exacto `Eir`.

---

### 2. Brasa Menor

**Rol:** altar/brasero central que Eir custodia; objeto de lore y de la quest `main_01_primer_eco`.

**Diseño:**

* Base de piedra oscura con vetas de hielo, aro de hierro y runas grabadas alrededor.
* Copa/brasero central con brasas doradas; luz cálida que contrasta con el azul de Valgard.
* Altura aproximada 3–4 studs; debe leerse desde la plaza y no tapar el paso.
* Runas abstractas, sin texto legible; pueden repetir motivos de las runas del mundo.
* Sin fuego simulado con partículas dentro del modelo; dejar un `Attachment`/punto de anclaje para que el dev agregue VFX si corresponde.

**Estructura:**

* `Model` con `PrimaryPart` en la base; piezas soldadas.
* Colisión solo en la base; detalles decorativos sin colisión.
* Sin scripts, `PointLight` ni `ParticleEmitter`; el dev controla la luz/VFX.
* Pivote en la base, apoyado en el suelo.

**Ubicación:** misma carpeta de props de Valgard (EST-53); nombre exacto `Prop_BrasaMenor`.

---

### 3. Runas inspeccionables

Tres props de lore, cada uno con silueta propia para que el jugador los recuerde:

| Asset | Lugar | Silueta | Detalle |
|---|---|---|---|
| `Prop_Runa_Plaza` | Plaza Central | Obelisco bajo de piedra | Nombres de los nueve reinos gastados; el décimo ausente |
| `Prop_Runa_Forja` | Forja | Losa inclinada con borde de hierro | Brasa y martillo; calor que imita a la Brasa |
| `Prop_Runa_Espejo` | Espejo Glacial | Piedra redonda cubierta de hielo | Cara reflejada/ondas; voz que devuelve otra |

**Reglas:**

* Escala legible pero no bloqueante; altura 2–3 studs.
* Runas abstractas, sin texto real; el texto lo pone la UI.
* Un punto de brillo/inserción para que el dev agregue VFX; no partículas en el modelo.
* Base estable, pivote en el suelo, colisión solo en la base.
* Sin scripts, sonidos ni `ProximityPrompt` (lo agrega el dev).

**Ubicación:** misma carpeta de props de Valgard; nombres exactos de la tabla.

---

### 4. Iconos de Codex

Cinco iconos para las entradas de lore del vertical slice:

| Icono | Uso | Motivo |
|---|---|---|
| `Icon_Lore_Brasa.png` | La Brasa de Vandrheim | Brasa/altar con runas |
| `Icon_Lore_Eir.png` | Eir, Guardiana de la Brasa | Silueta de Eir con bastón/brasa |
| `Icon_Lore_Runa_Plaza.png` | Runa de la Plaza | Obelisco con nueve marcas y una vacía |
| `Icon_Lore_Runa_Forja.png` | Runa de la Forja | Yunque/llama y runa |
| `Icon_Lore_Runa_Espejo.png` | Runa del Espejo | Piedra helada con reflejo/onda |

**Fragmento rúnico:** al ser un quest item virtual, no necesita icono propio; el LootPopup/tracker usa el icono genérico de quest item. Si más adelante se convierte en ítem físico, se puede agregar un icono específico.

**Reglas:**

* 512×512 PNG con alfa transparente; exportar también 256×256 y 64×64 para previsualización.
* Estilo de icono de juego: trazo limpio, legible a 32 px, sin texto.
* Paleta Hearthbound Gold/Vandrheim; el dorado y el azul hielo deben leerse sobre fondo oscuro.
* Sin marcos de UI; el marco lo pone el Codex.
* Ubicación: `Assets/Icons/Lore/`.

---

### 5. Opcional: Brenna y Halvar

Si el tiempo lo permite, dar silueta propia a los dos NPCs de apoyo del slice:

* **Brenna, la Herrera:** delantal de cuero, brazos fuertes, martillo pequeño; paleta hierro/cobre.
* **Halvar, el Maestro de Caravanas:** capa de viaje, bufanda, mapas/correas; paleta cuero/azul.

Pueden ser variantes de NPCs existentes con accesorios y recolor; no bloquear la entrega principal si no se hacen.

---

### 6. Especificaciones técnicas

| Tema | Requisito |
|---|---|
| Eir | R15 NPC existente; `Humanoid`, `HumanoidRootPart`, `PrimaryPart`; sin scripts/partículas |
| Brasa | Modelo de prop; pivote en base; colisión solo en base; sin luz/partículas |
| Runas | Modelos de prop; pivote en base; colisión solo en base; sin prompts |
| Iconos | PNG 512×512, alfa, 256/64 de preview |
| Nombres | Exactos de las tablas; sin espacios ni sufijos |
| Ubicación | NPCs/props en la carpeta existente de Valgard; iconos en `Assets/Icons/Lore/` |
| Fuentes/master | `Assets/Source/Design/EST-56-Eir-Brasa/` |
| Registro | `ASSETS_LIST.md`/`ASSETS_REGISTRY` tras aprobación |

**Sin scripts, `AnimationController`, `Sound`, `ParticleEmitter`, `Trail` ni `PointLight` dentro de los modelos.** El dev controla VFX, luz, prompts y quest.

---

### 7. Entregables

1. `Eir` con atuendo final.
2. `Prop_BrasaMenor`.
3. `Prop_Runa_Plaza`, `Prop_Runa_Forja`, `Prop_Runa_Espejo`.
4. Cinco iconos de Codex.
5. El fragmento rúnico usa el icono genérico de quest; no se entrega icono propio.
6. Opcional: `Brenna` y `Halvar`.
6. Previews de cada asset: frontal, lateral, escala junto al jugador/NPC y en Valgard.
7. `ENTREGA.md` con nombres, escala, triángulos, texturas, materiales, pivotes y puntos de anclaje.
8. Registro en `ASSETS_LIST.md`/`ASSETS_REGISTRY` tras aprobación.

---

### 8. Criterios de Aceptación (Gherkin)

#### Escenario 1: Eir integrable

* **GIVEN** el modelo `Eir`
* **WHEN** el dev lo coloca en Valgard
* **THEN** tiene `Humanoid`, `HumanoidRootPart` y `PrimaryPart` correctos
* **AND** no contiene scripts, partículas ni sonidos

#### Escenario 2: Brasa Menor

* **GIVEN** `Prop_BrasaMenor`
* **WHEN** se coloca en la plaza
* **THEN** tiene pivote en la base, colisión solo en la base y un punto de anclaje para VFX
* **AND** no tapa el paso ni el prompt de Eir

#### Escenario 3: Runas distinguibles

* **GIVEN** las tres runas juntas
* **WHEN** se miran a distancia de juego
* **THEN** se distinguen por silueta y detalle
* **AND** no tienen texto legible ni prompts

#### Escenario 4: Iconos de Codex

* **GIVEN** los cinco iconos
* **WHEN** se muestran a 32/64 px
* **THEN** se reconocen y no se confunden entre sí
* **AND** tienen alfa transparente y estilo consistente
* **AND** el fragmento virtual usa el icono genérico sin necesitar un asset propio

#### Escenario 5: Integración sin lógica

* **GIVEN** los assets integrados
* **WHEN** se juega el vertical slice
* **THEN** quest, prompts, Codex y textos siguen funcionando
* **AND** no hay errores rojos por los modelos

---

### 9. Alcance

#### Incluye

* Eir, Brasa Menor, tres runas y cinco iconos de Codex; el fragmento virtual usa el icono genérico.
* Previews, metadatos y registro.
* Opcional: Brenna y Halvar.

#### No incluye

* Código, quests, prompts, VFX, luces, sonidos ni UI.
* Nuevos NPCs fuera de Eir/Brenna/Halvar.
* Cambios a Valgard, dungeon, economía o balance.
* Animaciones nuevas: Eir usa las animaciones de NPC existentes.

---

### 10. Definition of Done (DoD)

* [ ] Eir con atuendo final y rig compatible.
* [ ] Brasa Menor con pivote/colisión correctos y punto de VFX.
* [ ] Tres runas distinguibles y sin prompts.
* [ ] Cinco iconos de Codex con alfa y legibilidad; el fragmento virtual usa el icono genérico.
* [ ] Sin scripts/partículas/luces dentro de los modelos.
* [ ] Previews y `ENTREGA.md`.
* [ ] Assets registrados tras aprobación.
* [ ] R6.67 puede reemplazar placeholders sin cambios de lógica.

---

### 11. Estimación orientativa

3–5 sesiones del diseñador: Eir, Brasa, tres runas, cinco iconos, previews y documentación. Brenna/Halvar suman 1–2 sesiones si se incluyen.

---

### 12. Historial

| Fecha | Cambio |
|---|---|
| 2026-11-28 | HU creada: arte final de Eir, Brasa Menor, tres runas y cinco iconos de Codex para el vertical slice R6.67; placeholders permitidos hasta la entrega. |
| 2026-11-28 | Ajuste: el fragmento rúnico es virtual y usa el icono genérico de quest; no requiere icono propio en esta HU. |
