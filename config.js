/* Configuración que la profe puede cambiar sin tocar el resto del sitio.
   Se puede editar aquí o desde la pestaña "Panel docente" (botón "Descargar config.js").
   Después de cambiarlo, vuelve a subir el paquete al LMS. */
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
  puntos: { lectura: 10, video: 15, preguntaVideo: 5, preguntaQuiz: 10, quizFinal: 50 },

  // Videos de cada estación. "t" es el momento de la pausa: un número menor que 1
  // es una fracción de la duración (0.4 = al 40 % del video); un número mayor o igual a 1 son segundos.
  // Para calibrar, abre el sitio con ?teacher=1 (o actívalo en el Panel docente) y mira el segundo actual.
  // Pausas ubicadas con la transcripción de cada video (27-nov-2026): cada pregunta aparece
  // justo después de que el video explica ese tema.
  videos: {
    1: { id: "bYCDVwyuVt4", pausas: [60, 119, 186] },   // 1:00 estudios de Ada · 1:59 máquina analítica · 3:06 notas de 1843
    2: { id: "iaXLDz_UeYY", pausas: [121, 172, 278] },  // 2:01 Enigma · 2:52 cinta, cabeza y programa · 4:38 memoria y microprocesador
    3: { id: "LvhhcsLrHDw", pausas: [268, 850, 985] },  // 4:28 el relé · 14:10 tríodo vs. relé · 16:25 fallas de los tubos
    4: { id: "ljSdrYmdF44", pausas: [113, 190, 520] },  // 1:53 interruptor automático · 3:10 silicio y arena · 8:40 Ley de Moore
    5: { id: "n7-cYoSfcTo", pausas: [60, 210, 365] },   // 1:00 Apple II vs. Alto · 3:30 IBM y las empresas · 6:05 Microsoft
    6: { id: "mGG5o6vbKyQ", pausas: [24, 61, 151] },    // 0:24 para qué ARPANET · 1:01 primer mensaje · 2:31 la web
    7: { id: "a8EG88iaqps", pausas: [57, 103, 322] }    // 0:57 Martin Cooper · 1:43 IBM Simon · 5:22 iPhone
  }
};
