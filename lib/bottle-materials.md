# sams_bottle.glb — mesh & material notes

Inspected with `@gltf-transform` (Sketchfab-16.67.0 export, ~31 KB).

## World scale / orientation

| | Value |
|---|---|
| Scene bbox | `(-0.039, 0, -0.039)` → `(0.039, 0.266, 0.039)` |
| Height (Y) | ~0.266 units (~26.6 cm if 1 unit = 1 m) |
| Hierarchy | `Sketchfab_model` → FBX (`s=0.01`) → `Termo` (`s=100`) → meshes — net scale ≈ 1 |
| Up axis | Y-up after Sketchfab/FBX rotations; load as-is via `useGLTF` |

Hero display scale in scene: **~8.5** (≈ 2.25 units tall).

## Meshes → materials

| Mesh | Material | Role | Recolor? |
|---|---|---|---|
| `Termo_Green_0` | `Green` | Body / powder-coat shell | **Yes** — colorways |
| `Termo_Rubber_0` | `Rubber` | Cap gasket / grip ring | No (keep black rubber) |
| `Termo_Metal_0` | `Metal` | Cap / lid metal | No (keep steel) |

### Default PBR factors (asset)

| Material | baseColor (approx) | metalness | roughness |
|---|---|---|---|
| Green | `#2A5427` | 0.13 | 0.22 |
| Rubber | `#000000` | 0 | 1 |
| Metal | `#818181` | 1 | 0.14 |

## UV / branding

All three meshes declare `TEXCOORD_0`, but **every UV is `(0, 0)`** — no usable unwrap and no textures in the file.

**Decision:** do **not** apply a "SAM'S" decal. Branding stays in HTML. A projected plane label would not map correctly onto the body.

## Runtime color API

`lib/flask-color-store.ts` maps `glacier | mineral | midnight` → body (`Green`) color / metalness / roughness. Collection calls `setFlaskColorId(...)`.
