// ===============================================================
// CONFIGURACIÓN - ¡IMPORTANTE!
// Reemplaza los siguientes valores con tus propios datos.
// ===============================================================

const FOLDER_ID = "ID_DE_TU_CARPETA_DRIVE"; // ID de la carpeta en Google Drive donde se guardarán los archivos.
const SHEET_ID = "ID_DE_TU_SHEET"; // ID de la hoja de cálculo de Google Sheets.
const ADMIN_PASSWORD = "tu_contraseña_segura"; // Contraseña para el área de administración.

// ===============================================================
// SERVIDOR WEB
// Gestiona las peticiones GET y POST a la aplicación.
// ===============================================================

/**
 * Responde a las peticiones GET. Sirve las páginas HTML.
 * @param {object} e - El objeto de evento de la petición.
 */
function doGet(e) {
  const page = e.parameter.page;

  if (page === "admin") {
    if (isUserAuthenticated()) {
      return serveHtml("Admin.html");
    } else {
      return serveHtml("Login.html");
    }
  } else {
    return serveHtml("Index.html");
  }
}

/**
 * Responde a las peticiones POST. Se usa para subir archivos.
 * @param {object} e - El objeto de evento de la petición.
 */
function doPost(e) {
  if (!isUserAuthenticated()) {
    return createJsonResponse({ success: false, message: "Acceso denegado. Debes iniciar sesión." });
  }

  try {
    const numeroEjercicio = e.parameter.numeroEjercicio;
    const fileData = e.parameter.fileData;
    const fileName = e.parameter.fileName;
    const fileType = e.parameter.fileType;

    // Validar que el número de ejercicio no esté duplicado
    if (findExerciseByNumber(numeroEjercicio)) {
      return createJsonResponse({ success: false, message: `El ejercicio número ${numeroEjercicio} ya existe.` });
    }
    
    // Validar tipo de archivo
    const extension = fileName.split('.').pop().toLowerCase();
    if (extension !== 'dwg' && extension !== 'dxf') {
        return createJsonResponse({ success: false, message: "Tipo de archivo no válido. Solo se permiten DWG y DXF." });
    }

    // Decodificar archivo y guardar en Drive
    const decodedData = Utilities.base64Decode(fileData, Utilities.Charset.UTF_8);
    const blob = Utilities.newBlob(decodedData, fileType, `ejercicio_${numeroEjercicio}.${extension}`);
    const folder = DriveApp.getFolderById(FOLDER_ID);
    const file = folder.createFile(blob);

    // Registrar en Google Sheets
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    sheet.appendRow([numeroEjercicio, file.getName(), new Date(), file.getUrl()]);

    return createJsonResponse({ success: true, message: "Archivo subido correctamente." });
  } catch (error) {
    return createJsonResponse({ success: false, message: "Error al subir el archivo: " + error.toString() });
  }
}

// ===============================================================
// FUNCIONES DE AUTENTICACIÓN
// Gestionan el login y la verificación de sesión.
// ===============================================================

/**
 * Verifica la contraseña y establece una sesión si es correcta.
 * @param {string} password - La contraseña enviada desde el formulario de login.
 * @returns {object} - Un objeto con el estado del login.
 */
function login(password) {
  if (password === ADMIN_PASSWORD) {
    PropertiesService.getUserProperties().setProperty("isAuthenticated", "true");
    return { success: true };
  } else {
    return { success: false, message: "Contraseña incorrecta." };
  }
}

/**
 * Cierra la sesión del usuario.
 */
function logout() {
  PropertiesService.getUserProperties().deleteProperty("isAuthenticated");
  return { success: true };
}


/**
 * Comprueba si el usuario actual está autenticado.
 * @returns {boolean} - True si el usuario está autenticado.
 */
function isUserAuthenticated() {
  return PropertiesService.getUserProperties().getProperty("isAuthenticated") === "true";
}


// ===============================================================
// LÓGICA DE NEGOCIO (Ejercicios)
// Funciones para buscar, listar y eliminar ejercicios.
// ===============================================================

/**
 * Busca un ejercicio por su número en Google Sheets.
 * @param {string} numero - El número del ejercicio a buscar.
 * @returns {object|null} - El objeto del ejercicio si se encuentra, o null.
 */
function findExerciseByNumber(numero) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == numero) {
      return {
        numero: data[i][0],
        nombre: data[i][1],
        fecha: data[i][2],
        url: data[i][3]
      };
    }
  }
  return null;
}

/**
 * Obtiene la lista completa de ejercicios desde Google Sheets.
 * @returns {Array<object>} - Un array de objetos de ejercicio.
 */
function getExercises() {
  if (!isUserAuthenticated()) {
    throw new Error("Acceso denegado.");
  }
  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
  const data = sheet.getDataRange().getValues();
  const exercises = [];

  // Empezar en 1 para saltar la cabecera
  for (let i = 1; i < data.length; i++) {
    exercises.push({
      numero: data[i][0],
      nombre: data[i][1],
      fecha: new Date(data[i][2]).toLocaleString()
    });
  }
  return exercises.reverse(); // Mostrar los más recientes primero
}

/**
 * Elimina un ejercicio de Google Drive and Google Sheets.
 * @param {string} numero - El número del ejercicio a eliminar.
 * @returns {object} - Un objeto con el estado de la operación.
 */
function deleteExercise(numero) {
  if (!isUserAuthenticated()) {
    return { success: false, message: "Acceso denegado." };
  }

  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
  const data = sheet.getDataRange().getValues();
  let exerciseFound = false;

  for (let i = data.length - 1; i >= 1; i--) {
    if (data[i][0] == numero) {
      const fileName = data[i][1];
      
      // Eliminar archivo de Google Drive
      const files = DriveApp.getFilesByName(fileName);
      if (files.hasNext()) {
        const file = files.next();
        file.setTrashed(true); // Mover a la papelera
      }
      
      // Eliminar fila de Google Sheets
      sheet.deleteRow(i + 1);
      exerciseFound = true;
      break;
    }
  }

  if (exerciseFound) {
    return { success: true, message: `Ejercicio ${numero} eliminado.` };
  } else {
    return { success: false, message: `No se encontró el ejercicio ${numero}.` };
  }
}


// ===============================================================
// UTILIDADES
// Funciones auxiliares para servir contenido.
// ===============================================================

/**
 * Sirve un archivo HTML desde el proyecto.
 * @param {string} filename - El nombre del archivo HTML.
 * @returns {HtmlOutput} - El servicio HTML para ser mostrado.
 */
function serveHtml(filename) {
  return HtmlService.createHtmlOutputFromFile(filename)
    .addMetaTag("viewport", "width=device-width, initial-scale=1.0")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Crea una respuesta en formato JSON.
 * @param {object} data - El objeto a convertir en JSON.
 * @returns {ContentService} - El contenido en formato JSON.
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Incluye el contenido de otro archivo (CSS) en el HTML.
 * @param {string} filename - El nombre del archivo a incluir.
 * @returns {string} - El contenido del archivo.
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
