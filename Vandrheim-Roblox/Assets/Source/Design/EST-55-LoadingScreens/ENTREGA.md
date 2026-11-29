# Entrega HU-ESTETICA-55: Fondos de Pantalla de Carga

## 1. Tabla de Imagenes, Contexto y Archivos

| # | Archivo | Contexto | Master (1920x1080 PNG) | Produccion (1280x720 PNG) | Ruta de Produccion |
|---|---|---|---|---|---|
| 1 | `Loading_World_01_Valgard.png` | Hub / mundo (variante 1) | 2128 KB | 1115 KB | `Assets/Images/Loading/Loading_World_01_Valgard.png` |
| 2 | `Loading_World_02_Caminos.png` | Mundo / regreso (variante 2) | 2327 KB | 1212 KB | `Assets/Images/Loading/Loading_World_02_Caminos.png` |
| 3 | `Loading_World_03_Colmillo.png` | Mundo / eventos (variante 3) | 1938 KB | 1015 KB | `Assets/Images/Loading/Loading_World_03_Colmillo.png` |
| 4 | `Loading_Prologue_Caida.png` | Prologo (fija) | 2032 KB | 1055 KB | `Assets/Images/Loading/Loading_Prologue_Caida.png` |
| 5 | `Loading_Senda_Jotunn.png` | Senda del Jotunn (fija) | 1952 KB | 1013 KB | `Assets/Images/Loading/Loading_Senda_Jotunn.png` |
| 6 | `Loading_Helada_Dungeon.png` | La Helada (fija) | 2556 KB | 1321 KB | `Assets/Images/Loading/Loading_Helada_Dungeon.png` |

## 2. Paleta y Notas de Iluminacion

- **Fondo nocturno / zonas seguras:** `#101A24` a `#1B2A3A` (cielo nocturno limpio en el 0-18% superior y viñeta inferior oscura en el 0-30% inferior).
- **Bruma y energia glacial:** `#2E4A5E`, `#7FB6C9`, `#B9E6F2`.
- **Luz calida y acentos Hearthbound Gold:** `#C89445`, `#E0B96A` (ventanas, faroles, fogata, braseros y runas de la Senda).
- **Faccion Colmillo de Escarcha:** `#7A3B2E`, cuero `#4A3B2F` / `#5A3A28` y emblema `#D8CFC0`.
- **Estilo:** ilustracion semi-realista/painterly sin texto, sin logotipo quemado, sin barra, sin botones y sin marcos de UI en produccion.

## 3. Zonas Seguras y Recorte Movil

- **Franja superior (0-18%):** cielo nocturno o boveda oscura de bajo contraste para garantizar legibilidad del logotipo `Assets/Images/Brand/Vandrheim__logotipo_nordico_glacial.png` centrado arriba.
- **Centro (40-60%):** sujeto y arquitectura principal centrados para sobrevivir al recorte 9:16 en dispositivos moviles.
- **Franja inferior (0-30%) y esquina inferior derecha (18%x18%):** terreno en penumbra con bajo detalle para texto pergamino (`#F4EDE0`), barra dorada y boton `Omitir`.
- **Previews:** generadas para escritorio (`Previews/Desktop/`, 1920x1080) y movil (`Previews/Mobile/`, 1080x1920) con logotipo y UI simulada.

## 4. Pesos y Dimensiones

- **Masters:** `Assets/Source/Design/EST-55-LoadingScreens/Masters/` — 1920x1080 PNG, sRGB, sin canal alfa.
- **Produccion:** `Assets/Images/Loading/` — 1280x720 PNG optimizado (todos entre 1013 KB y 1321 KB, cumpliendo el limite `<= 1.5 MB` por imagen para subida limpia a Roblox).

## 5. Pendientes / Riesgos

- **Upload a Roblox Cloud:** las seis imagenes quedan registradas en `ASSETS_POLICY.md` como `Pendiente de subida` hasta aprobacion del PO y obtencion de sus `rbxassetid://` para integracion en `HU-R6.66`.
