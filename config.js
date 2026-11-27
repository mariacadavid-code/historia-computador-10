/* Configuración que la profe puede cambiar sin tocar el resto del sitio.
   Se puede editar aquí o desde la pestaña "Panel docente" (botón "Descargar config.js").
   Después de cambiarlo, vuelve a publicar el sitio. */
window.HC_CONFIG = {
  // Clave para abrir el Panel docente (cámbiala antes de subir el sitio).
  pinDocente: "1010",

  // Nota mínima para "aprobado" en el LMS, en porcentaje del puntaje máximo.
  notaAprobacion: 70,

  // Premios: se desbloquean al llegar a esos puntos. Los puntos no se gastan.
  premios: [
    { id: "p1", puntos: 100, nombre: "Pista extra", detalle: "Una pista extra en la evaluación del periodo." },
    { id: "p2", puntos: 200, nombre: "Primer turno", detalle: "Eliges el primer turno en una actividad de clase." },
    { id: "p3", puntos: 300, nombre: "Reconocimiento Huella SerSchool", detalle: "Reconocimiento público frente al curso." }
  ],

  // Puntos por actividad.
  // observa = completar "Observa y responde"; preguntaFoto = cada pregunta sobre una foto al primer intento.
  puntos: { lectura: 10, observa: 15, preguntaFoto: 5, preguntaQuiz: 10, quizFinal: 50 }
};
