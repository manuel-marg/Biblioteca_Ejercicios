# Biblioteca de Ejercicios de AutoCAD

Este proyecto es una plataforma web sencilla desarrollada con Google Apps Script (GAS) para almacenar y distribuir archivos de AutoCAD (DWG, DXF).

## Funcionalidades

### Área Pública (Estudiantes)
*   Formulario para ingresar el número de ejercicio.
*   Búsqueda del archivo en Google Drive y Google Sheets.
*   Descarga directa del archivo.

### Área de Administración (Protegida con Login)
*   Subir nuevos archivos (DWG, DXF).
*   Asignar un número de ejercicio.
*   Editar/eliminar ejercicios existentes.
*   Sistema de autenticación por contraseña simple.

## Tecnologías Utilizadas
*   **Almacenamiento:** Google Drive (carpeta dedicada).
*   **Base de Datos:** Google Sheets (para metadatos).
*   **Backend:** Google Apps Script (JavaScript).
*   **Frontend:** HTML + CSS + JavaScript (servido desde GAS).

---

## Instrucciones de Instalación y Despliegue

Sigue estos pasos para configurar y desplegar la aplicación en tu cuenta de Google.

### Paso 1: Crear el Proyecto en Google Apps Script

1.  Ve a [script.google.com](https://script.google.com).
2.  Haz clic en **"Nuevo proyecto"**. Dale un nombre descriptivo, por ejemplo, "Biblioteca de Ejercicios AutoCAD".

### Paso 2: Copiar los Archivos al Editor de Google

Deberás copiar el contenido de los archivos generados a tu proyecto de Google Apps Script.

1.  **Para `Code.gs`:**
    *   En el editor de Google Apps Script, borra todo el contenido del archivo `Code.gs` que aparece por defecto.
    *   Copia el contenido completo del archivo `Code.gs` que se generó en tu máquina local y pégalo en el editor de Google.

2.  **Para los archivos HTML (`Index.html`, `Login.html`, `Admin.html`, `Stylesheet.html`):**
    *   En el editor de Google, haz clic en el icono **`+`** (junto a "Archivos") y selecciona **"HTML"**.
    *   Nombra el archivo **`Index`** (sin la extensión `.html`). Borra el contenido por defecto.
    *   Copia el contenido completo del archivo `Index.html` de tu máquina local y pégalo en el editor de Google.
    *   **Repite este proceso** para crear y pegar el contenido de `Admin.html`, `Login.html` y `Stylesheet.html` en archivos HTML con los nombres `Admin`, `Login` y `Stylesheet` respectivamente.

    Al finalizar, tu proyecto de Google Apps Script debería contener 5 archivos: `Code.gs`, `Index.html`, `Login.html`, `Admin.html` y `Stylesheet.html`.

### Paso 3: Configurar Google Drive y Google Sheets

1.  **Crear Carpeta en Google Drive:**
    *   Ve a [drive.google.com](https://drive.google.com).
    *   Crea una nueva carpeta (por ejemplo, "Ejercicios AutoCAD").
    *   **Importante:** Haz clic derecho sobre la carpeta, selecciona **"Compartir"** > **"Compartir"** y en **"Acceso general"** cámbialo a **"Cualquier persona con el enlace"** para que la aplicación pueda acceder a los archivos.
    *   Copia el **ID de la carpeta**. Lo encontrarás en la URL de la carpeta (ej: `https://drive.google.com/drive/folders/ESTE_ES_EL_ID`).

2.  **Crear Hoja de Cálculo en Google Sheets:**
    *   Ve a [sheets.google.com](https://sheets.google.com).
    *   Crea una nueva hoja de cálculo.
    *   En la primera fila (fila de cabeceras), introduce los siguientes nombres de columna: `Numero`, `Nombre Archivo`, `Fecha Subida`, `URL`.
    *   Copia el **ID de la hoja de cálculo**. Lo encontrarás en la URL de la hoja (ej: `https://docs.google.com/spreadsheets/d/ESTE_ES_EL_ID/edit`).

### Paso 4: Actualizar la Configuración en `Code.gs`

1.  Vuelve al editor de Google Apps Script y abre el archivo `Code.gs`.
2.  Busca la sección de **CONFIGURACIÓN** al principio del archivo.
3.  Reemplaza `"ID_DE_TU_CARPETA_DRIVE"` con el ID de la carpeta de Google Drive que copiaste.
4.  Reemplaza `"ID_DE_TU_SHEET"` con el ID de la hoja de cálculo que copiaste.
5.  Cambia `"tu_contraseña_segura"` por la contraseña que desees usar para acceder al área de administración.
6.  Haz clic en el icono de **Guardar proyecto** (disquete) en la barra de herramientas.

### Paso 5: Desplegar la Aplicación Web

1.  En la parte superior derecha del editor de Google Apps Script, haz clic en **"Implementar"** > **"Nueva implementación"**.
2.  Haz clic en el icono de engranaje (⚙️) junto a "Seleccionar tipo" y elige **"Aplicación web"**.
3.  Configura los detalles de la implementación:
    *   **Descripción:** Puedes poner "Biblioteca de Ejercicios de AutoCAD".
    *   **Ejecutar como:** Asegúrate de que esté seleccionado **"Yo (tu dirección de correo electrónico)"**.
    *   **Quién tiene acceso:** Selecciona **"Cualquier usuario"**. Esto es crucial para que la parte pública de la aplicación sea accesible.
4.  Haz clic en **"Implementar"**.
5.  **Autorización:** Google te pedirá que autorices los permisos del script.
    *   Haz clic en **"Autorizar acceso"**.
    *   Selecciona tu cuenta de Google.
    *   Si aparece una advertencia de "Google no ha verificado esta aplicación", haz clic en **"Configuración avanzada"** y luego en **"Ir a [nombre de tu proyecto] (no seguro)"**.
    *   Concede los permisos necesarios.
6.  Una vez que la implementación sea exitosa, Google te proporcionará una **URL de la aplicación web**. ¡Cópiala! Esta es la dirección de tu aplicación.

### Paso 6: Acceder a la Aplicación

*   **Área Pública (Estudiantes):** Pega la **URL de la aplicación web** que copiaste en tu navegador.
*   **Área de Administración:** Para acceder al panel de administrador, añade `?page=admin` al final de la URL de la aplicación web.
    *   **Ejemplo:** `https://script.google.com/macros/s/TU_ID_DE_DESPLIEGUE/exec?page=admin`
    *   Se te pedirá la contraseña que configuraste en el `Code.gs`.

---

¡Tu plataforma de Biblioteca de Ejercicios de AutoCAD ya debería estar funcionando! Si tienes algún problema, revisa los IDs, la contraseña y los permisos de acceso.
