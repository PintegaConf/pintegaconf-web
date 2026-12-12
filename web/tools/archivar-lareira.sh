#!/usr/bin/env bash
# Genera las webs archivadas de Lareira Conf 2025 y 2026 en web/ediciones/<año>/, que se sirven en
# pintegaconf.es/ediciones/<año>/. Son copias estáticas y congeladas: se generan una vez y se suben
# al repositorio. No hace falta volver a ejecutar esto salvo para regenerarlas.
#
#   web/tools/archivar-lareira.sh            (desde la raíz del repositorio, con Node 24 en el PATH)
#
# Origen: github.com/Gallegarmy/LareiraConf-MainPage (público, GPL-3.0), en commits fijos:
#   2025 → 73fb0c0 (5-4-2025, última versión de la web de 2025; ya era estática)
#   2026 → 865be58 (21-3-2026, última versión de la web de 2026; era un servidor Node)
# Cambios que se aplican antes de compilar (lo demás queda tal cual estaba):
#   - las dos: `base: "/ediciones/<año>"`, sin sitemap (era el de lareiraconf.es)
#   - 2026: salida estática en vez de servidor Node; fuera la API (confirmación de asistencia, sorteo,
#     votaciones, que escribían en Google Sheets con credenciales) y sus páginas, la copia antigua de
#     2025 (ahora es /ediciones/2025/) y dos páginas de pruebas; la votación de /premios/ dice que está
#     cerrada; rutas escritas a mano ("/assets/…", "/premios"…) con el prefijo de la edición.
set -euo pipefail

RAIZ=$(git rev-parse --show-toplevel)
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
git clone -q https://github.com/Gallegarmy/LareiraConf-MainPage.git "$TMP/repo"

compilar() { # año commit
  local dir="$TMP/$1"
  git -C "$TMP/repo" worktree add -q "$dir" "$2"
  (cd "$dir" && parchear_"$1" && npm ci --ignore-scripts --no-audit --no-fund && npx astro build)
  rm -rf "$RAIZ/web/ediciones/$1"
  mkdir -p "$RAIZ/web/ediciones"
  cp -R "$dir/dist" "$RAIZ/web/ediciones/$1"
  boton_volver "$RAIZ/web/ediciones/$1"
  # Ninguna ruta de la raíz sin el prefijo de su edición (enlaces, imágenes, CSS)
  if grep -rEoh '(href|src|action)="?/[^/ >"][^ >"]*|url\(["'"'"']?/[^/][^)]*' "$RAIZ/web/ediciones/$1" \
      --include='*.html' --include='*.css' | grep -v "/ediciones/"; then
    echo "Quedan rutas sin el prefijo /ediciones/$1 (arriba)"; exit 1
  fi
}

# Barra «Volver a la edición actual» arriba del todo en cada página archivada: primer enlace del
# teclado, lleva a la portada de pintegaconf.es. Estilos propios (prefijo pc-) para no chocar con
# los de la web archivada.
boton_volver() {
  python3 - "$1" <<'EOF'
import pathlib, re, sys
# Barra fija de 40 px: el contenido baja 40 px y las cabeceras fijas de cada web (2025: header.header;
# 2026: .venue-bar y .main-header) se desplazan lo mismo para que la barra no las tape.
BARRA = ('<style>.pc-volver{position:fixed;top:0;left:0;right:0;z-index:999;box-sizing:border-box;height:40px;'
         'margin:0;padding:0 1rem;display:flex;align-items:center;justify-content:center;'
         'background:#FDC330;color:#1C1C1B;font:700 16px/1.2 system-ui,sans-serif;'
         'text-decoration:none;letter-spacing:normal;text-transform:none}'
         '.pc-volver:hover{text-decoration:underline}'
         '.pc-volver:focus-visible{outline:3px solid #1C1C1B;outline-offset:-5px}'
         '@media (forced-colors:active){.pc-volver{border-bottom:2px solid CanvasText}}'
         'body{margin-top:40px!important}'
         'header.header,.venue-bar,.main-header{translate:0 40px}</style>'
         '<a class="pc-volver" href="/" lang="es">← Volver a la edición actual</a>')
for f in pathlib.Path(sys.argv[1]).rglob("*.html"):
    s = f.read_text()
    s, n = re.subn(r"(<body[^>]*>)", lambda m: m.group(1) + BARRA, s, count=1)
    assert n == 1, f"{f}: sin <body>"
    f.write_text(s)
EOF
}

parchear_2025() {
  python3 - <<'EOF'
import pathlib
def cambiar(ruta, viejo, nuevo):
    p = pathlib.Path(ruta); s = p.read_text()
    assert viejo in s, f"{ruta}: no está {viejo!r}"
    p.write_text(s.replace(viejo, nuevo))
cambiar("astro.config.mjs", 'site: "https://www.lareiraconf.es",', 'site: "https://pintegaconf.es",\n  base: "/ediciones/2025",')
cambiar("astro.config.mjs", "integrations: [tailwind(), sitemap(), compress()]", "integrations: [tailwind(), compress()]")
cambiar("src/layouts/Layout.astro", '<link rel="sitemap" href="/sitemap-index.xml" />', "")
EOF
}

parchear_2026() {
  git rm -rq src/pages/api src/pages/confirmado.astro src/pages/sorteo.astro src/pages/landing-26.astro \
    src/pages/parallax-demo.astro src/pages/2025 public/archived-editions
  python3 - <<'EOF'
import pathlib, re
B = "/ediciones/2026"
def cambiar(ruta, viejo, nuevo, todas=False):
    p = pathlib.Path(ruta); s = p.read_text()
    assert viejo in s, f"{ruta}: no está {viejo!r}"
    p.write_text(s.replace(viejo, nuevo) if todas else s.replace(viejo, nuevo, 1))

cambiar("astro.config.mjs", 'import node from "@astrojs/node";\n', "")
cambiar("astro.config.mjs", '  output: "server",\n  adapter: node({\n    mode: "standalone"\n  }),\n',
        f'  site: "https://pintegaconf.es",\n  base: "{B}",\n')
cambiar("astro.config.mjs", "integrations: [tailwind(), sitemap(), react(), compress()]", "integrations: [tailwind(), react(), compress()]")
for l in ("src/layouts/Layout.astro", "src/layouts-2026/Layout-landing.astro"):
    cambiar(l, '<link rel="sitemap" href="/sitemap-index.xml" />', "")

cambiar("src/components/SocialSection/SocialSection.tsx", 'const LAST_YEAR_URL = "/2025";', 'const LAST_YEAR_URL = "/ediciones/2025/";')
for pag in ("premios", "grimorio", "ofertas"):
    cambiar("src/components/Home/EventContent.tsx", f'href="/{pag}"', f'href="{B}/{pag}/"')
cambiar("src/layouts/LayoutMinimal.astro", 'href="/"', f'href="{B}/"', todas=True)
cambiar("src/data/tickets.json", '"/images/', f'"{B}/images/', todas=True)
for f in ("src/components/CursorFollower/CursorFollower.tsx", "src/components/Torch/Torch.tsx"):
    cambiar(f, 'src="/assets/', f'src="{B}/assets/')
cambiar("src/components/FAQ/FAQSection.scss", 'url("/assets/', f'url("{B}/assets/')
cambiar("src/styles/header.css", 'url("/lareira-isotipo.svg")', f'url("{B}/lareira-isotipo.svg")')
for f in ("src/styles/fonts.css", "src/styles/landing-26/fonts.css"):
    cambiar(f, "url(/fonts/", f"url({B}/fonts/", todas=True)

# Cambio de idioma (es ↔ gl): quitar y volver a poner el prefijo de la edición
for f in ("src/components/Others/Header.astro", "src/components/LanguageSelector/LanguageSelector.tsx"):
    p = pathlib.Path(f); s = p.read_text()
    s, n1 = re.subn(r'currentPath\.replace\(/\^\\/\(es\|gl\)/, ""\)', 'currentPath.replace(/^\\/ediciones\\/2026/, "").replace(/^\\/(es|gl)/, "")', s)
    s, n2 = re.subn(r'\? pathWithoutLang \|\| "/"\s*:\s*`/gl\$\{pathWithoutLang \|\| "/"\}`',
                    f'? "{B}" + (pathWithoutLang || "/") : `{B}/gl${{pathWithoutLang || "/"}}`', s)
    assert n1 == 1 and n2 == 1, f"{f}: no se pudo cambiar el selector de idioma"
    p.write_text(s)

# La votación del público (premios) ya se cerró y su API no existe: se quita el formulario
p = pathlib.Path("src/pages/premios.astro"); s = p.read_text()
s, n = re.subn(r'<div class="voting-wrapper">\s*<VotingForm.*?/>\s*</div>',
               '<p class="section-desc">La votación se cerró al terminar Lareira Conf 2026.</p>', s, flags=re.S)
assert n == 1, "premios.astro: no está el formulario de votación"
s = s.replace("Elige a tus favoritos. Los ganadores se anuncian al final del evento.", "Los ganadores se anunciaron al final del evento.")
p.write_text(s.replace('import VotingForm from "@components/Voting/VotingForm";\n', ""))
EOF
}

compilar 2025 73fb0c0
compilar 2026 865be58
echo "Hecho: web/ediciones/2025/ y web/ediciones/2026/"
