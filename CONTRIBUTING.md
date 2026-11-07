# Contributing

## Flujo de trabajo

```text
issue → rama desde main → commits → PR a main → review y merge
```

1. **Toma tu issue** en el [Project](https://github.com/users/Mmateo101/projects/3) y muévelo a _In progress_.
2. **Rama.** Desde el issue usa _Create a branch_ (queda como `<issue>-<titulo>`).
3. **Commits** pequeños y descriptivos (`data: agrega loader de RAMA`, `docs: resumen de paper X`).
4. **PR a `main`** con `Closes #<issue>` en la descripción. Mueve la tarjeta a _In review_.
5. **Review.** El Project Manager revisa y hace merge.

Tareas que no son código (leer papers, Zotero, responder foros) **no necesitan PR**: comenta en tu sub-issue lo que hiciste y ciérralo.

## Estados del tablero

| Estado      | Significa                                 |
| ----------- | ----------------------------------------- |
| Backlog     | Idea o tarea futura, todavía sin asignar  |
| Ready       | Asignada y lista para empezar             |
| In progress | Alguien está trabajando en ella           |
| In review   | Hay un PR o entregable esperando revisión |
| Done        | Terminada                                 |

## Foros (Discussions)

- **Announcements:** avisos del Project Manager.
- **Ideas:** propuestas de bases de datos, métodos o mejoras.
- **Q&A:** dudas técnicas.
- **Show and tell:** avances (gráficas, resultados).
- **General:** retrospectivas tipo _Improvements_.

## Código

- Lo reutilizable va en `src/pm_prediction/<módulo>.py`; los notebooks solo **llaman** funciones del paquete.
- Notebooks: `notebooks/NN-iniciales-tema.ipynb` (ej. `01-mv-exploracion-rama.ipynb`).
- **Nunca subas datos** (`data/` y `Datos/` están en `.gitignore`). Documenta de dónde se descargan en `data/README.md`.

## Bibliografía

Todas las referencias viven en la **biblioteca de grupo de Zotero** (ver [docs/zotero.md](docs/zotero.md)). `references.bib` se genera desde ahí con Better BibTeX.

- **Nunca edites `references.bib` a mano**; corrige el item en Zotero.
- Solo el maintainer hace commit de `references.bib`.
- Llaves de cita `authorYEARword` (ej. `zhang2023deep`). El workflow _Check bibliography_ lo valida; localmente: `python scripts/check_bib.py`.

## Manuscrito

Todo está en `docs/manuscript/`; escribe en `sections/`, no en `main.tex`. Compila con `make pdf` (LaTeX local, Docker o Codespaces). El PDF en `build/` nunca se sube.
