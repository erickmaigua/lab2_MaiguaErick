# Registro de Estudiantes - Laboratorio DOM

## Descripción
Aplicación web que permite registrar, mostrar, editar, eliminar, buscar y filtrar estudiantes usando manipulación del DOM en JavaScript puro, con una tabla dinámica, contador de registros, visualización de datos en formato JSON mediante un modal de Bootstrap, y mensajes visuales con SweetAlert2 y Toastify.

## Tecnologías utilizadas
- HTML5
- CSS3
- JavaScript (Vanilla JS / DOM)
- Bootstrap 5.3.3 (estilos, formularios y modal)
- SweetAlert2 (confirmaciones de eliminación y limpieza)
- Toastify JS (notificaciones visuales breves)

## Funcionalidades
- Registro de estudiantes (nombre, carrera, semestre) almacenados en un arreglo global.
- Tabla dinámica generada desde el arreglo de estudiantes.
- Columna de acciones con botones: Ver JSON, Editar, Eliminar.
- Modal Bootstrap para ver el JSON individual de un estudiante o el JSON general de todos los registros.
- Edición de estudiantes con cambio de modo del botón principal ("Registrar estudiante" / "Guardar cambios").
- Eliminación de estudiantes con confirmación visual (SweetAlert2).
- Contador de estudiantes actualizado en cada operación.
- Botón "Limpiar todo" que reinicia arreglo, tabla, contador, formulario y modo de edición.
- Búsqueda por nombre, carrera o semestre sobre el arreglo de estudiantes.
- Filtro por carrera mediante select y botón "Filtrar".
- Notificaciones (Toastify) al agregar, editar, eliminar o limpiar registros.

## Cómo ejecutar la aplicación
1. Descargar o clonar este repositorio.
2. Abrir el archivo `index.html` directamente en el navegador (doble clic o "Abrir con" el navegador de preferencia).
3. No requiere instalación de dependencias ni servidor: todas las librerías (Bootstrap, SweetAlert2, Toastify) se cargan desde CDN.

## Estructura del proyecto
```
├── index.html   -> Estructura de la página, formulario, tabla y modal
├── app.js       -> Lógica de registro, edición, eliminación, búsqueda y filtro
└── README.md    -> Este archivo
```

## Enlace del repositorio
> Reemplazar con el enlace real una vez subido a GitHub:
> https://github.com/usuario/nombre-del-repositorio
