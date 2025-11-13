**Objetivo:**
Crear una **plataforma web sencilla** en **Google Apps Script (GAS)** para almacenar y distribuir archivos de AutoCAD (DWG, DXF) con las siguientes características:

#### **1. Funcionalidades Principales**
- **Área Pública (Estudiantes):**
  - Formulario para ingresar el número de ejercicio (ej: "14", "30").
  - Búsqueda del archivo en **Google Drive** y **Google Sheets**.
  - Descarga directa del archivo (ej: `ejercicio_14.dwg`).

- **Área de Administración (Protegida con Login):**
  - Subir nuevos archivos (DWG, DXF).
  - Asignar un número de ejercicio (ej: "14").
  - Editar/eliminar ejercicios existentes.
  - Sistema de autenticación (Google Sign-In o contraseña simple).

#### **2. Tecnologías a Usar**
- **Almacenamiento:** Google Drive (carpeta dedicada).
- **Base de Datos:** Google Sheets (para metadatos).
- **Backend:** Google Apps Script (JavaScript).
- **Frontend:** HTML + CSS + JavaScript (servido desde GAS).

#### **3. Requisitos Específicos**
- **Estructura de Archivos:**
  - Los archivos deben guardarse con nombres como `ejercicio_14.dwg` o `ejercicio_30.dxf`.
  - Google Sheets debe registrar: `Número de Ejercicio`, `Nombre de Archivo`, `Fecha de Subida`.

- **Seguridad:**
  - El área de administración debe requerir autenticación (Google Sign-In o contraseña).
  - Validar que solo archivos AutoCAD (DWG, DXF) se suban.

- **Funcionalidad:**
  - Al ingresar un número de ejercicio, buscar en Google Sheets y mostrar el enlace de descarga.
  - Si no existe, mostrar un mensaje como "Ejercicio no encontrado".

#### **4. Pasos para Implementar**
1. **Configurar el Entorno:**
   - Crear una **carpeta en Google Drive** para los archivos.
   - Crear una **hoja de cálculo en Google Sheets** para los metadatos.

2. **Desarrollar el Backend (GAS):**
   - **Script para subir archivos** (`doPost`).
   - **Script para buscar archivos** (`doGet`).
   - **Script de autenticación** (`isAdmin`).

3. **Desarrollar el Frontend (HTML/CSS/JS):**
   - Página principal con formulario de búsqueda.
   - Página de administración con login y panel de gestión.

4. **Desplegar la Aplicación:**
   - Configurar el proyecto en **script.google.com**.
   - Desplegar como **Web App** (Público o Restringido).

#### **5. Ejemplo de Código (Google Apps Script)**
```javascript
// Función para subir un archivo (Admin)
function doPost(e) {
  if (!isAdmin()) return ContentService.createTextOutput("Acceso denegado").setMimeType(ContentService.MimeType.TEXT);

  const numeroEjercicio = e.parameter.numeroEjercicio;
  const archivo = e.parameter.archivo; // Base64 del archivo

  // Guardar en Google Drive
  const folderId = "ID_DE_TU_CARPETA_DRIVE";
  const folder = DriveApp.getFolderById(folderId);
  const blob = Utilities.newBlob(Utilities.base64Decode(archivo), "application/octet-stream", `ejercicio_${numeroEjercicio}.dwg`);
  const file = folder.createFile(blob);

  // Registrar en Google Sheets
  const sheet = SpreadsheetApp.openById("ID_DE_TU_SHEET").getActiveSheet();
  sheet.appendRow([numeroEjercicio, file.getName(), new Date()]);

  return ContentService.createTextOutput("Archivo subido correctamente").setMimeType(ContentService.MimeType.TEXT);
}

// Función para buscar un ejercicio (Público)
function doGet(e) {
  const numeroEjercicio = e.parameter.numeroEjercicio;

  // Buscar en Google Sheets
  const sheet = SpreadsheetApp.openById("ID_DE_TU_SHEET").getActiveSheet();
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == numeroEjercicio) {
      const fileName = data[i][1];
      const file = DriveApp.getFilesByName(fileName).next();
      return ContentService.createTextOutput(`<a href="${file.getUrl()}">Descargar ejercicio ${numeroEjercicio}</a>`)
        .setMimeType(ContentService.MimeType.HTML);
    }
  }

  return ContentService.createTextOutput("Ejercicio no encontrado").setMimeType(ContentService.MimeType.TEXT);
}

// Función de autenticación (Opcional)
function isAdmin() {
  const user = Session.getActiveUser().getEmail();
  const admins = ["admin1@gmail.com", "admin2@gmail.com"];
  return admins.includes(user);
}
```
