# Entregas Allitron

Experiencia de entrega de Domina Google como un unboxing: sobre con sello, carta y caja. Identidad Allitron en clave minimalista.
Recorrido: sobre, carta, caja (cómo funciona, antes y después, menos es más, datos, redes, publicaciones, cuidados, entrega). Cada parte se desbloquea al confirmar la anterior
(el avance se guarda en el navegador del cliente; en borrador se puede desbloquear para revisar). Todo se firma: hecho por somoslazaro.com.

## En local
    npm install
    npm run dev        # http://localhost:3000/<slug>/

## Nueva entrega
    npm run nueva -- nombre-corto "Negocio" "Persona"

1. Llena `content/entregas/<slug>.json`.
2. Copia imágenes en `public/e/<slug>/capturas`, `publicaciones` y `fotos` (JPG).
3. Cuando no queden pendientes, pon `"estado": "lista"` y `"pendientes": []`.
4. `npm run revisar -- <slug>` debe decir OK. Después, `npm run build`.

## Reglas
- Solo datos y capturas reales. Nada inventado.
- Nunca contraseñas ni códigos.
- Recorta las capturas: sin notificaciones, mensajes ni datos de la sesión de quien capturó.
- El repositorio debe ser **privado**: contiene material de clientes y sus enlaces.
- El enlace no tiene contraseña: quien lo tenga puede ver la entrega. `noindex` solo evita buscadores.
- Un `push` publica todo, también los borradores. La carta la firma el equipo Allitron; el pie marca somoslazaro.com.
