# WebFermin — Fermín Barrera Hernández

Sitio web de obra para el artista **Fermín Barrera Hernández** (Santiago de Cuba, 7 de julio de 1990).
Bilingüe **español / inglés** con selector ES·EN en la cabecera (guarda la preferencia y admite `?lang=en`).
Referencia de estructura y ritmo editorial: [ScoutM5 de Mobirise](https://mobirise.com/extensions/scoutm5/),
reinterpretada en clave de portfolio de arte (papel cálido, tipografía serif grande, numeración de secciones,
fichas monoespaciadas y galería con lightbox).

## Ver la web

```bash
cd /home/zota/.openclaw/workspace/webfermin
python3 -m http.server 8099
# http://127.0.0.1:8099
```

También funciona abriendo `index.html` directamente en el navegador (todo es local: fuentes, imágenes y JS).

## Estructura

```
webfermin/
├── index.html          # una sola página: hero, manifiesto, serie, obra, taller, horno, bio, contacto
├── css/style.css       # sistema de diseño completo (tokens, grid, responsive)
├── js/main.js          # menú, reveal, filtros, lightbox, formulario
├── assets/
│   ├── fonts/          # Instrument Serif, Karla, JetBrains Mono (woff2, self-hosted)
│   └── img/            # 33 imágenes optimizadas (~8,6 MB) + thumbs de galería
├── favicon.svg
└── _src/               # material original indexado + contact sheets (no publicar)
```

## Secciones

1. **Hero** — retrato B/N del artista + titular «Barro, cuerpo, memoria».
2. **La mirada** — tres claves de su práctica: materia, cuerpo, repetición.
3. **Serie** — «La tortuga de demasiadas piernas» (bronce, tinta, terracota).
4. **Obra** — galería filtrable por técnica (22 piezas): cerámica, escultura, dibujo, pintura. Lightbox con teclado (←/→/Esc).
5. **El taller** — proceso en cuatro pasos: modelado, secado, cocción, bronce.
6. **El fuego** — banda a sangre con el horno de leña de madrugada.
7. **Biografía** — datos verificados + ficha técnica.
8. **Contacto** — formulario que prepara un correo (mailto) + datos de taller.

## Datos por confirmar antes de publicar ⚠️

Solo están verificados el nombre, la fecha y el lugar de nacimiento. Todo lo demás está marcado como provisional:

- [x] **Instagram**: https://www.instagram.com/fermin.barrera90
- [x] **WhatsApp**: +53 5 555 4588 (el formulario abre WhatsApp con el mensaje ya escrito)
- [x] **Taller**: Taller de Cerámica Varadero 60, Matanzas (dirección confirmada 13-12)
- [ ] **Correo**: no hay correo público; si Fermín quiere uno, añadir bloque en contacto.
- [ ] **Títulos y materiales** de las piezas: se han usado títulos descriptivos («Sin título», «Figura en pie», «Conjunto»…) y materiales observables en las fotos. Confirmar con el artista.
- [ ] **Años** de las obras: omitidos a propósito para no inventar cronología.
- [ ] **Trayectoria/exposiciones**: no incluida por falta de datos. Cuando los haya, añadir una sección «Exposiciones» entre «El fuego» y «Biografía».
- [ ] **Texto biográfico**: ampliar con formación, premios, ferias y colecciones.
- [ ] **Nota del pie**: «Sitio preliminar…» — quitar en la versión final.
- [ ] **Foto de hero**: retrato dibujando con gafas (actualizado 12-12).
- [ ] **Dominio**: sugeridos `ferminbarrera.com` / `ferminbarrera.cu`.

## Detalles técnicos

- Sin dependencias externas ni build. HTML + CSS + JS vanilla.
- Fuentes self-hosted (funciona sin conexión). Si se añaden glifos fuera de latino, ampliar los subconjuntos.
- Imágenes con `loading="lazy"` y `width/height` para evitar saltos de layout; thumbs de 700 px en la galería y versión completa en el lightbox.
- Responsive: 3 columnas de galería en escritorio, 2 en tablet, 1 en móvil; menú hamburguesa por debajo de 760 px.
- Accesibilidad: `skip link`, foco visible, `aria-pressed` en filtros, diálogo del lightbox con `aria-modal`, `prefers-reduced-motion`.
- Paleta: papel `#f3ede3`, tinta `#17120e`, terracota `#b4552d`.

## Publicación

Al ser estático, se puede subir tal cual a Netlify, Cloudflare Pages, GitHub Pages o cualquier hosting con FTP.
Antes de publicar: sustituir los placeholders, revisar los textos con Fermín y borrar `_src/` del paquete subido.
