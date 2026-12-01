---
titulo: Marca y página de inicio de sesión
modulo: Configuración
permiso: editar
roles: [Super Admin]
orden: 2
opcional: false
resumen: Subir o quitar los logotipos, el icono de la pestaña y la imagen del inicio de sesión, y elegir el color de la marca.
---

# Marca y página de inicio de sesión

Con la marca, el sistema se ve como de {{empresa}}: el logotipo sale en el menú, en la página de
inicio de sesión, en las facturas y en los correos de invitación; el color de marca tiñe botones,
enlaces y el menú.

## Antes de empezar

- Necesitas permiso de edición en Configuración. Por defecto sólo lo tiene el rol Super Admin. Los
  demás ven la sección, pero sin botones.
- Prepara las imágenes:

  | Imagen | Para qué sirve | Formatos | Tamaño máximo |
  |---|---|---|---|
  | **Logotipo (claro)** | El logotipo normal, sobre fondo claro. | PNG, JPG, WebP o SVG | 2 MB |
  | **Logotipo (oscuro)** | La versión para el modo oscuro (letras claras sobre fondo oscuro). | PNG, JPG, WebP o SVG | 2 MB |
  | **Favicon** | El icono pequeño de la pestaña del navegador. Mejor cuadrado: «PNG 64×64 px». | PNG, JPG, WebP, SVG o ICO | 2 MB |
  | **Imagen del inicio de sesión** | La foto al lado del formulario de acceso. Vertical, de al menos 1200 × 1500 px. | JPG, PNG o WebP | 5 MB |

  Para los logotipos funciona mejor un PNG con fondo transparente.

## Subir o cambiar una imagen

1. Abre **Configuración** y elige **Marca**. Verás **Logotipo y marca**.

   <!-- captura: config-marca | Sección Marca con logotipo claro, logotipo oscuro, favicon, imagen del inicio de sesión y colores -->

2. En la imagen que quieres poner, toca **Subir** (o **Reemplazar**, si ya hay una).
3. Elige el archivo. Mientras se sube, el botón muestra un círculo girando.
4. Al terminar verás «Imagen actualizada» y la vista previa nueva.

Si sólo subes uno de los dos logotipos, el sistema usa ese mismo en el modo claro y en el oscuro.

## Elegir el color de la marca

1. En **Color primario de marca**, toca uno de los colores.
2. Se guarda al instante. Verás «Marca actualizada».

El color se aplica a todo el sistema (botones, enlaces, menú), igual en modo claro y oscuro. Si no
lo ves todavía, recarga la página. El sistema elige solo si el texto encima del color va en blanco o en negro.

## Quitar una imagen

1. Debajo de la imagen, toca **Eliminar**.
2. Verás «Eliminado» y el recuadro vuelve a quedar vacío.

Qué pasa al quitar cada una:

- **Sin logotipos:** el menú y el inicio de sesión muestran un icono con las iniciales del negocio
  y el nombre que pusiste en **Razón social** (ver [Datos de la empresa](01-empresa.md)).
- **Sin favicon:** la pestaña muestra un icono genérico.
- **Sin imagen del inicio de sesión:** se usa un fondo generado con tu color de marca.

## Qué pasa después

- Los cambios se ven en el menú, la pestaña y el inicio de sesión al recargar la página.
- El logotipo nuevo sale en las facturas y los correos que se generen desde ahora.
- El navegador a veces guarda el icono de la pestaña: si no cambia, ciérrala y vuelve a abrir el
  sistema.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **Formato de imagen no admitido.** | El archivo no es de un formato permitido para esa imagen. | Conviértelo a PNG o JPG (o a los formatos de la tabla de arriba). |
| «La imagen supera los ___ MB.» | El archivo pesa más de lo permitido. | Redúcelo o exporta la imagen en menor calidad. |
| **No tienes permiso para cambiar la marca.** | Tu rol no puede editar la configuración. | Pídeselo a un Super Admin. |
