# Zotero

## 1. Cuenta y grupo

1. Crea tu cuenta en <https://www.zotero.org/user/register> e instala **Zotero 7+** y el **Zotero Connector** del navegador.
2. Comenta tu usuario de Zotero en tu sub-issue de _Zotero_.
3. Acepta la invitación a la biblioteca de grupo **PM10-PM2.5**.

## 2. Cómo agregar un paper

1. Guárdalo con el Zotero Connector **dentro de la biblioteca del grupo** (no en "My Library").
2. Revisa tipo de item, autores y **fecha**: la llave de cita se arma con ellos.
3. Ponlo en su colección: `00 Estado del arte`, `01 Bases de datos`, `02 Imputación`, `03 Modelos`, `04 Simulación`.
4. Agrega un tag con tus iniciales y, si lo leíste, una nota corta: qué datos usa, qué modelo, qué métrica y qué horizonte.

## 3. Exportar a `references.bib` (maintainer)

Instala [Better BibTeX](https://retorque.re/zotero-better-bibtex/). Clic derecho en la biblioteca del grupo → _Export_ → **Better BibLaTeX**, marca _Keep updated_ y guarda en la raíz del repo como `references.bib`.

- Citation key formula: `auth.lower + year + shorttitle(1,0).lower` (→ `authorYEARword`).
- _Fields to omit from export_: `file, note`.

## 4. Conector de Zotero para Claude (MCP)

No hay conector oficial de Zotero en el directorio de Claude. La opción más usada es el servidor comunitario **[zotero-mcp](https://github.com/54yyyu/zotero-mcp)**: buscar, leer, anotar y agregar papers a la biblioteca desde Claude.

```bash
uv tool install zotero-mcp-server
zotero-mcp setup
```

- **Local** (Zotero de escritorio abierto): `ZOTERO_LOCAL=true`.
- **Biblioteca de grupo por web**: crea una API key en <https://www.zotero.org/settings/keys> con acceso al grupo, y usa `ZOTERO_API_KEY`, `ZOTERO_LIBRARY_ID=<id del grupo>`, `ZOTERO_LIBRARY_TYPE=group`.

Ejemplo en [`.mcp.json.example`](../.mcp.json.example): cópialo a `.mcp.json` (ignorado por git). **Nunca subas tu API key.**
