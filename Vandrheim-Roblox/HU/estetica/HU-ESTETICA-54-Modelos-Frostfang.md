# HU-ESTETICA-54: Modelos y animaciones del Colmillo de Escarcha (diseñador)

**Proyecto:** Vandrheim (Roblox MVP)
**Épica:** Arte / Enemigos / Eventos de mundo
**Prioridad:** Media-Alta — habilita visualmente la facción de HU-R6.61
**Estado:** Abierta — lista para diseño
**Tipo:** Producción de modelos y animaciones (diseñador; sin código de gameplay)
**Fase GDD:** Arte / Enemigos / Valgard
**Depende de:** HU-R6.61 (caravanas, campamentos y facción), HU-ESTETICA-02 (contrato de modelos de enemigos), HU-ESTETICA-53 (props de caravana/campamento), `ASSETS_POLICY`, `EnemyAnimationConfig`, `AnimationRegistry`, `ServerStorage.RBX_ANIMSAVES`, `ReplicatedStorage.Assets.Models.Enemies`
**No modifica:** stats, daño, loot, IA, `EnemyConfig`, `EnemyService`, VFX, SFX, UI ni economía. El diseñador no escribe código.

---

### Narrativa (INVEST)

**Como** diseñador,
**quiero** un paquete cerrado de modelos y animaciones para los enemigos del Colmillo de Escarcha,
**para** que la facción de R6.61 tenga silueta, escala y movimiento coherentes sin inventar rigs ni sistemas nuevos.

**Como** equipo,
**quiero** reutilizar el rig y las animaciones existentes siempre que sea posible,
**para** reducir tiempo, mantener compatibilidad con `EnemyService` y evitar animaciones duplicadas.

---

### Descripción / Contexto

HU-R6.61 agrega la facción **Colmillo de Escarcha** con seis enemigos nuevos. Esta HU entrega exclusivamente el arte:

* 5 modelos humanoides R6 con rig `Motor6D-MeshAI-v1`, armas y variantes de silueta.
* 1 modelo cuadrúpedo para el sabueso, basado en el lobo de escarcha.
* El mapeo de animaciones reutilizadas de otros modelos existentes.
* Animaciones nuevas **solo** si una pose no se puede resolver con las existentes.
* Previews, metadatos y validación visual para que el dev integre por `modelId`.

**Criterio de hecho global:** los seis modelos existen en `ReplicatedStorage.Assets.Models.Enemies` con el nombre exacto de su template, respetan el rig y la jerarquía de los enemigos existentes, se distinguen por rol y spec, reutilizan las animaciones acordadas y quedan documentados con previews y presupuestos para su integración.

---

### Referencia técnica obligatoria

Antes de modelar, inspeccionar en Studio:

* `ReplicatedStorage.Assets.Models.Enemies.helada_frost_knight` — referencia de rig humanoide R6, jerarquía, escala y joints de arma/escudo.
* `ReplicatedStorage.Assets.Models.Enemies.helada_frost_archer` — referencia de arquero/ranged.
* `ReplicatedStorage.Assets.Models.Enemies.helada_frost_wolf` — referencia del rig cuadrúpedo.
* `ReplicatedStorage.Config.EnemyAnimationConfig` — familias y animaciones por defecto.
* `ReplicatedStorage.Assets.Animations.AnimationRegistry` — animaciones de habilidades y ataques.
* `ServerStorage.RBX_ANIMSAVES` — KeyframeSequences existentes que se pueden reutilizar.

**Regla:** no crear un rig R15 estándar. Los enemigos usan el rig segmentado R6/Motor6D existente para que las animaciones y `EnemyService` sigan funcionando.

---

### Modelos a entregar

| # | `modelId` / nombre del modelo | Nombre display | Rig | Escala relativa | Rol visual |
|---|---|---|---|---|---|
| 1 | `frostfang_raider` | Merodeador del Colmillo | R6 humanoide | 1.00× knight | Melee básico con hacha y escudo pequeño |
| 2 | `frostfang_harpooner` | Arponero del Colmillo | R6 humanoide | 0.98× knight | Ranged con arpón, carcaj y capa corta |
| 3 | `frostfang_shaman` | Chamán del Colmillo | R6 humanoide | 1.00× knight | Caster con bastón de escarcha y tótems |
| 4 | `frostfang_brute` | Bruto del Colmillo | R6 humanoide | 1.25× knight | Élite melee con hacha a dos manos |
| 5 | `frostfang_warlord` | Jefe de Guerra del Colmillo | R6 humanoide | 1.35× knight | Jefe con hacha de guerra, cuerno y banderín |
| 6 | `frostfang_hound` | Sabueso del Colmillo | Cuadrúpedo | 1.05× lobo | Melee rápido con arnés y marcas de la facción |

**Ubicación:** `ReplicatedStorage.Assets.Models.Enemies`.
**Nombre exacto:** snake_case en inglés, idéntico al `modelId` de `EnemyConfig`; sin guiones, espacios ni sufijos.

---

### Identidad visual

#### Paleta

| Uso | Color aproximado |
|---|---|
| Piel / rostro | `#8A6A52` a `#B08A6A` |
| Pelo / barba | `#2E2A26` a `#4A3B2F` |
| Pieles y capas | `#4A3B2F`, `#5A4636` |
| Cuero | `#5A3A28` |
| Tela de facción | `#7A3B2E` (rojo apagado) |
| Hierro oxidado | `#4B4F55`, `#6B5A45` |
| Hielo / cristal | `#8FD3E8`, `#B9E6F2` |
| Hueso / cuernos | `#D8CFC0` |
| Ojos | `#9FE8FF` con emisión sutil |

#### Materiales

* Piel: `SmoothPlastic` o textura suave; sin brillo excesivo.
* Pieles/cuero: material tipo `Fabric` con rugosidad alta.
* Hierro: `Metal` oscuro, desgastado; no cromado.
* Hielo: translúcido controlado, solo en hojas, puntas y cristales; no usar transparencia en todo el cuerpo.
* Tela: mate, con desgaste en bordes.
* Usar `MaterialVariant` existentes si están disponibles; los nuevos deben registrarse en `ASSETS_REGISTRY`.

#### Silueta por rol

* **Merodeador:** capa corta, hacha 1H, escudo redondo pequeño, casco con un cuerno roto. Es el volumen base.
* **Arponero:** más delgado, capucha, arpón largo, carcaj y correas; silueta vertical con un arma que se lee a distancia.
* **Chamán:** bastón alto con cristal, tótems y huesos; capa con flecos; silueta más ritual y menos blindada.
* **Bruto:** hombros anchos, brazos gruesos, hacha a dos manos; ocupa más espacio y se lee como élite.
* **Jefe de Guerra:** el más alto, casco con cuernos grandes, banderín a la espalda, hacha de guerra y cuerno en el cinturón; debe dominar la composición.
* **Sabueso:** lobo con arnés de cuero, placas de hierro y marcas de colmillo; sin jinete.

---

### Contrato de rig y jerarquía

#### Humanoides (5)

Cada modelo debe replicar la estructura de `helada_frost_knight`:

* `Model` raíz con `Name = modelId`, `PrimaryPart = HumanoidRootPart`.
* `Humanoid` hijo directo, `RigType = R6`; no fijar stats que el server sobrescribe.
* `HumanoidRootPart` (Part) con colisión principal; tamaño de referencia `2.3 × 2.3 × 1.3` y pivote a nivel de pies.
* 7 piezas corporales base:
  * `Torso`
  * `Head`
  * `RightUpperArm`
  * `LeftUpperArm`
  * `RightUpperLeg`
  * `LeftUpperLeg`
  * `HumanoidRootPart`
* Joints `Motor6D` con los nombres existentes: `RootJoint`, `Neck`, `RightShoulder`, `LeftShoulder`, `RightHip`, `LeftHip`.
* Arma en `RightUpperArm` mediante `Motor6D` llamado `WeaponJoint` (o `SwordJoint` si se reutiliza el naming del knight).
* Escudo del merodeador en `LeftUpperArm` mediante `ShieldJoint`.
* No agregar antebrazos, manos ni pantorrillas animadas: si el diseño necesita volumen extra, usar piezas soldadas a la pieza superior correspondiente, no nuevos joints.
* Todas las piezas decorativas: `CanCollide = false`, `CanTouch = false`, `CanQuery = false`, `Massless = true`.
* `Anchored = false` en todas las piezas; sin partes sueltas.
* Sin `Script`, `LocalScript`, `AnimationController`, `Sound`, `ParticleEmitter` ni `Trail` dentro del modelo.
* Mantener la orientación frontal de los modelos existentes; no cambiar `facingOffset` ni la convención de ejes.

#### Sabueso (1)

Replicar la estructura de `helada_frost_wolf`:

* `Humanoid` R6, `HumanoidRootPart` con colisión, `Torso`, `Head`, `Tail`, `IceMane`, `FrontLeftLeg`, `FrontRightLeg`, `BackLeftLeg`, `BackRightLeg`.
* Arnés del Colmillo soldado al torso; bolsas/correas sin colisión.
* Mantener los nombres de las patas y del torso para que la animación cuadrúpeda existente funcione.
* Sin jinete, sin silla funcional, sin scripts.

#### Metadatos sugeridos

* `RigVersion = "Motor6D-MeshAI-v1"` (humanoides) / `"Motor6D-MeshAI-Quadruped-v1"` (sabueso).
* `Animatable = true`.
* `AssetSource = "MeshAI / producción propia"`.
* `EST54Generated = true`.
* `ApprovalStatus = "Pending"` hasta la revisión del PO.

---

### Armas y props integrados

| Asset | Uso | Requisito |
|---|---|---|
| `frostfang_raider_axe` | Hacha 1H del merodeador | Hoja de hierro oxidado, mango envuelto, astillas de hielo |
| `frostfang_round_shield` | Escudo pequeño del merodeador | Madera/cuero con refuerzo de hierro y colmillo pintado |
| `frostfang_harpoon` | Arpón del arponero | Asta larga, punta barbada, cuerda enrollada; legible a 35 studs |
| `frostfang_staff` | Bastón del chamán | Madera retorcida, cristal de escarcha, huesos/plumas |
| `frostfang_greataxe` | Hacha a dos manos del bruto | Hoja ancha y pesada, mango reforzado, marcas de uso |
| `frostfang_waraxe` | Hacha de guerra del jefe | Más ornamentada, pomo con cuerno, hoja con grabados |
| `frostfang_horn` | Cuerno del jefe | Colgado al cinturón; visible en la silueta |
| `frostfang_banner` | Banderín del jefe | Tela roja apagada con colmillo blanco; sin física compleja |
| `frostfang_harness` | Arnés del sabueso | Cuero, placas y correas; soldado al torso |

**Regla:** las armas son MeshParts separadas, unidas por `Motor6D`; no van soldadas rígidas a la mano si la animación debe moverlas. No incluir scripts de daño ni hitboxes.

---

### Animaciones: reutilizar primero

La prioridad es **no crear animaciones nuevas**. Usar las existentes y crear una `KeyframeSequence` solo si la pose no funciona con el rig/arma.

#### Mapeo recomendado

| Modelo | Idle / Walk | Ataque básico | Especial |
|---|---|---|---|
| `frostfang_raider` | `humanoid` idle `131367916642722` / walk `128160630540571` | `melee_slash` `95287293188446` o ataque `humanoid` `70924722710381` | — |
| `frostfang_harpooner` | `humanoid` idle/walk | `bow_shoot` `84356300036542` o `ranged_shot` | — |
| `frostfang_shaman` | `humanoid` idle/walk | `cast_magic` `125228195573183` o `magic_offensive_1` | — |
| `frostfang_brute` | `humanoid` idle/walk | `greatsword_autoattack` `93059051416888` o `greatsword_melee_slash` `104194586090854` | `monster_helada_frostwarden_dual_fist_ground_slam_v1` (KeyframeSequence existente) |
| `frostfang_warlord` | `humanoid` idle/walk | `greatsword_autoattack_2` `123707552545123` | `monster_helada_frostwarden_dual_fist_ground_slam_v1` + `monster_helada_frostwarden_roar_v1` para el cuerno |
| `frostfang_hound` | cuadrúpedo walk `117577418525051` | cuadrúpedo attack `90158245694419` | — |

**Notas:**

* Las IDs de `AnimationRegistry`/`EnemyAnimationConfig` son la referencia vigente; si cambian, el dev actualiza la config, no el modelo.
* Las KeyframeSequences de `ServerStorage.RBX_ANIMSAVES` se pueden reutilizar directamente en Studio; el dev las publica o las referencia al integrar.
* El ataque `humanoid` de familia es el fallback si un arma no encaja con la animación específica.
* El sabueso no tiene idle dedicado en `EnemyAnimationConfig`; usar la pose idle del lobo existente o el walk a velocidad 0 como fallback, sin crear una animación nueva.
* No duplicar animaciones existentes con otro nombre solo para “personalizar”; primero validar la reutilización.

#### Cuándo crear una animación nueva

Solo si:

* el arma se desconecta visualmente del rig,
* la pose no se lee con la silueta del rol (por ejemplo, el arpón atravesando el cuerpo),
* el golpe de área no coincide con el telegraph de 1.2 s,
* el sabueso necesita una variante de ataque que el lobo no cubre.

Si se crea:

* Nombre: `frostfang_<modelo>_<accion>_v1` (ej. `frostfang_brute_slam_v1`).
* Guardar en `ServerStorage.RBX_ANIMSAVES.frostfang_<modelo>/`.
* Loop solo para idle/walk; ataques one-shot; sin root motion.
* Validar con el modelo final y con el arma equipada.
* Documentar en `ENTREGA.md` si es reutilizada o nueva.

---

### Presupuesto técnico

| Modelo | Triángulos objetivo | Texturas | Materiales |
|---|---:|---|---:|
| Merodeador / arponero / chamán | 3,000–6,000 | 1–2 × 1024² | 4–6 |
| Bruto | 6,000–9,000 | 2 × 1024² | 5–7 |
| Jefe de Guerra | 7,000–10,000 | 2 × 1024² | 5–8 |
| Sabueso | 4,000–6,000 | 1–2 × 1024² | 4–6 |

* Preferir atlas compartido por facción para reducir draw calls.
* No usar mallas densas, pelo con miles de cardos ni transparencias apiladas.
* `ModelLevelOfDetail = Automatic`; no crear LODs manuales en esta HU.
* Previews y assets fuente en `Assets/Source/Design/EST-54-Frostfang/` (masters, previews y `ENTREGA.md`).

---

### Entregables

1. Seis modelos en `ReplicatedStorage.Assets.Models.Enemies` con los nombres exactos.
2. Armas, escudo, arnés y banderín integrados como MeshParts con joints.
3. Mapeo de animaciones reutilizadas y, si aplica, KeyframeSequences nuevas en `RBX_ANIMSAVES`.
4. Preview de cada modelo: frontal, lateral, trasera y en escala junto al caballero helado o al jugador.
5. `ENTREGA.md` con:
   * tabla de modelos, escala, triángulos, texturas y materiales,
   * jerarquía y nombres de joints,
   * animaciones reutilizadas/nuevas con IDs o nombres,
   * problemas conocidos y pendientes,
   * confirmación de que no hay scripts ni efectos dentro del modelo.
6. Registro de assets en `ASSETS_REGISTRY` cuando el PO apruebe.

---

### Criterios de Aceptación (Gherkin)

#### Escenario 1: Modelos entregados

* **GIVEN** la lista de seis modelos
* **WHEN** se inspecciona `ReplicatedStorage.Assets.Models.Enemies`
* **THEN** cada modelo existe con el `modelId` exacto y `PrimaryPart = HumanoidRootPart`

#### Escenario 2: Rig humanoide válido

* **GIVEN** un modelo humanoide
* **WHEN** se revisa su jerarquía
* **THEN** tiene `Humanoid` R6, las 7 piezas base y los Motor6D `RootJoint`, `Neck`, `RightShoulder`, `LeftShoulder`, `RightHip`, `LeftHip`
* **AND** las piezas decorativas están soldadas y sin colisión

#### Escenario 3: Sabueso cuadrúpedo

* **GIVEN** `frostfang_hound`
* **WHEN** se compara con `helada_frost_wolf`
* **THEN** conserva `Humanoid`, `HumanoidRootPart`, `Torso`, `Head`, `Tail`, `IceMane` y las cuatro patas con los mismos nombres
* **AND** el arnés está soldado sin bloquear las patas

#### Escenario 4: Identidad y rol

* **GIVEN** los seis modelos juntos
* **WHEN** se miran a distancia de combate
* **THEN** se distinguen merodeador, arponero, chamán, bruto, jefe y sabueso por silueta, arma y escala
* **AND** el jefe es claramente el más imponente

#### Escenario 5: Armas y joints

* **GIVEN** un modelo con arma
* **WHEN** se reproduce idle, walk y ataque
* **THEN** el arma sigue la mano sin desconectarse ni atravesar el cuerpo
* **AND** el escudo del merodeador sigue el brazo izquierdo

#### Escenario 6: Animaciones reutilizadas

* **GIVEN** el mapeo de animaciones de esta HU
* **WHEN** se prueban idle, walk y ataque en cada modelo
* **THEN** las animaciones existentes funcionan sin deformar el rig
* **AND** el ataque elegido se lee con el arma equipada
* **AND** no se duplicaron animaciones sin motivo

#### Escenario 7: Presupuesto y limpieza

* **GIVEN** los modelos finales
* **WHEN** se revisan triángulos, texturas y descendientes
* **THEN** respetan el presupuesto
* **AND** no contienen Script, AnimationController, Sound, ParticleEmitter ni Trail

#### Escenario 8: Integración visual

* **GIVEN** los modelos y las animaciones aprobadas
* **WHEN** el dev los enlaza por `modelId` y los spawnea en la arena
* **THEN** aparecen con su modelo real, animan y mueren sin errores rojos
* **AND** no empujan al jugador ni arrastran piezas sueltas

#### Escenario 9: Documentación

* **GIVEN** la entrega del diseñador
* **WHEN** se revisa `ENTREGA.md`
* **THEN** están la escala, triángulos, texturas, materiales, joints, animaciones y pendientes
* **AND** las previews permiten validar la identidad sin abrir Studio

---

### Alcance

#### Incluye

* 5 modelos humanoides y 1 cuadrúpedo del Colmillo de Escarcha.
* Armas, escudo, arnés, cuerno y banderín integrados.
* Mapeo de animaciones reutilizadas y animaciones nuevas solo si son necesarias.
* Previews, metadatos y `ENTREGA.md`.
* Validación visual con el rig y las animaciones existentes.

#### No incluye

* Código, `EnemyConfig`, `EnemyService`, IA, stats, loot o balance.
* VFX, SFX, UI, minimapa o telegraphs.
* Props de campamento/caravana (los cubre EST-53).
* Animaciones de jefes de dungeon, clases jugables o monturas.
* Modelos de la facción para cinemáticas o NPCs aliados.

---

### Definition of Done (DoD)

* [ ] Seis modelos con nombre exacto en `ReplicatedStorage.Assets.Models.Enemies`.
* [ ] Rig humanoide R6/Motor6D y cuadrúpedo compatibles con los modelos existentes.
* [ ] Armas, escudo, arnés, cuerno y banderín con joints correctos.
* [ ] Identidad visual y escala por rol aprobadas por el PO.
* [ ] Mapeo de animaciones reutilizadas validado; nuevas solo si están justificadas.
* [ ] Presupuesto de triángulos/texturas/materiales respetado.
* [ ] Sin scripts, AnimationController, partículas, sonidos ni partes sueltas.
* [ ] Previews y `ENTREGA.md` completos.
* [ ] Assets registrados en `ASSETS_REGISTRY` tras aprobación.
* [ ] El dev puede integrar por `modelId` sin retrabajo de rig.

---

### Estimación (orientativa)

5–7 sesiones del diseñador: blockout y siluetas, modelado/texturizado de cinco humanoides y el sabueso, armas/props, pruebas de animación reutilizada, previews y documentación.

---

### Historial

| Fecha | Cambio |
|---|---|
| 2026-11-25 | HU creada para el diseñador: modelos y animaciones del Colmillo de Escarcha para HU-R6.61, con rig R6/Motor6D, reutilización prioritaria de animaciones y presupuestos por modelo. |
