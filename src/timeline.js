/**
 * Timeline maestro y datos de escenas + subtítulos.
 * Duración total objetivo: ~350 segundos (5:50).
 */

export const TOTAL_DURATION = 350; // segundos

export const SCENES = [
  {
    id: 1,
    name: "Dos ciudades bajo la nieve",
    start: 0,
    end: 38,
    color: [12, 18, 32]
  },
  {
    id: 2,
    name: "La estación de los encuentros",
    start: 38,
    end: 75,
    color: [18, 22, 36]
  },
  {
    id: 3,
    name: "Las cartas que acortaban la distancia",
    start: 75,
    end: 120,
    color: [14, 20, 34]
  },
  {
    id: 4,
    name: "Dos estrellas de cristal",
    start: 120,
    end: 155,
    color: [22, 18, 28]
  },
  {
    id: 5,
    name: "La estación vacía",
    start: 155,
    end: 202,
    color: [10, 14, 26]
  },
  {
    id: 6,
    name: "Los inviernos que siguieron",
    start: 202,
    end: 242,
    color: [12, 16, 30]
  },
  {
    id: 7,
    name: "La última nevada de diciembre",
    start: 242,
    end: 318,
    color: [16, 20, 34]
  },
  {
    id: 8,
    name: "Bajo el mismo cielo",
    start: 318,
    end: 350,
    color: [8, 12, 24]
  }
];

/** Subtítulos: { start, end, text, dialog? } */
export const SUBTITLES = [
  // ESCENA 1
  { start: 2, end: 9, text: "En diciembre, dos ciudades vivían bajo el mismo cielo." },
  { start: 9.5, end: 16, text: "Una descansaba entre montañas, bosques y lagos congelados." },
  { start: 16.5, end: 24, text: "La otra brillaba con miles de luces, aunque ninguna parecía alcanzar la pequeña habitación de una joven." },
  { start: 24.5, end: 29, text: "Él encontraba belleza en las cosas sencillas." },
  { start: 29.5, end: 34, text: "Ella había aprendido a no esperar demasiado." },
  { start: 34.5, end: 40, text: "Pero cada invierno colocaba una estrella de papel junto a su ventana, por si algún día algo hermoso encontraba el camino hasta allí." },

  // ESCENA 2
  { start: 41, end: 49, text: "Se conocieron durante una tormenta de nieve, en una antigua estación que parecía guardar miles de despedidas." },
  { start: 50, end: 55, text: "A ella se le escapó una hoja de la libreta. Él la recogió: era una estrella dibujada a lápiz." },
  { start: 56, end: 58.5, text: "Creo que esto es tuyo.", dialog: true },
  { start: 59, end: 62, text: "Gracias. Pensé que iba a perderlo.", dialog: true },
  { start: 63, end: 65, text: "¿Te gustan las estrellas?", dialog: true },
  { start: 65.5, end: 70, text: "Me gusta pensar que siguen ahí, aunque no podamos verlas.", dialog: true },
  { start: 70.5, end: 74, text: "Quizá ocurre lo mismo con algunas personas.", dialog: true },

  // ESCENA 3
  { start: 77, end: 85, text: "Al principio fueron cartas. Él le describía los abetos, el lago congelado y una cabaña escondida entre los árboles." },
  { start: 86, end: 93, text: "Ella le enviaba dibujos de su ciudad y pequeñas cosas que observaba desde la ventana." },
  { start: 94, end: 100, text: "Después llegaron los mensajes y las llamadas nocturnas." },
  { start: 101, end: 108, text: "Aprendieron la voz del otro, sus silencios y sus sueños." },
  { start: 109, end: 116, text: "La distancia seguía siendo la misma, pero ahora siempre había alguien al otro lado esperando escuchar." },
  { start: 117, end: 121, text: "Quizá algo bonito ya encontró el camino hasta tu ventana.", dialog: true },

  // ESCENA 4
  { start: 122, end: 130, text: "El siguiente diciembre prometieron encontrarse en la misma estación." },
  { start: 131, end: 138, text: "Él encontró dos estrellas de cristal: al juntarlas formaban una sola figura." },
  { start: 139, end: 146, text: "Guardó una en una caja de madera y envió la otra a ella. Ella la colocó junto a su ventana." },
  { start: 147, end: 153, text: "Hablaron de una casa entre los abetos, de una chimenea encendida y de una Navidad sin despedidas." },

  // ESCENA 5
  { start: 157, end: 165, text: "Cuando llegó el momento de convertir los sueños en una vida real, ella tuvo miedo." },
  { start: 166, end: 173, text: "Regresó a lo conocido y permitió que las dudas decidieran por ella." },
  { start: 174, end: 181, text: "Él viajó de todos modos. Esperó bajo el reloj, mirando cada tren y cada rostro." },
  { start: 182, end: 189, text: "La tarde se volvió noche. Cuando comprendió que ella no llegaría, guardó la carta sin entregarla." },
  { start: 190, end: 196, text: "No la rompió. Tampoco guardó las estrellas para olvidarlas." },
  { start: 197, end: 201, text: "Ojalá hubieras venido.", dialog: true },

  // ESCENA 6
  { start: 204, end: 212, text: "Pasó un invierno y después otro. Él siguió caminando entre los abetos y contemplando el lago." },
  { start: 213, end: 220, text: "Su vida continuó, pero cada diciembre recordaba aquella estación. Conservó la caja, la estrella y la carta." },
  { start: 221, end: 229, text: "Ella volvió a sus días de siempre. Una tarde encontró la primera carta y comprendió que el miedo había decidido por ella." },
  { start: 230, end: 238, text: "No sabía si él querría verla. Aun así, esta vez no quería volver a quedarse inmóvil. Compró un billete y regresó a la estación." },

  // ESCENA 7
  { start: 244, end: 252, text: "El tren llegó a la misma estación. Ella bajó con la estrella entre las manos." },
  { start: 253, end: 260, text: "Al otro lado del andén estaba él, con la pequeña caja de madera." },
  { start: 261, end: 268, text: "Cuando la vio, su rostro se iluminó antes de que pudiera contener la alegría. Pero aquella emoción se volvió serena." },
  { start: 269, end: 276, text: "En sus ojos seguían viviendo la espera y los inviernos separados." },
  { start: 277, end: 284, text: "Ella caminó hacia él. Y él, con la ternura de siempre, dio el primer paso." },
  { start: 285, end: 292, text: "La abrazó despacio, como quien reconoce algo querido que nunca dejó de guardar." },
  { start: 293, end: 298, text: "Hola...", dialog: true },
  { start: 299, end: 303, text: "Te he echado mucho de menos.", dialog: true },
  { start: 304, end: 307, text: "Yo también.", dialog: true },
  { start: 308, end: 312, text: "Esta vez he venido.", dialog: true },
  { start: 313, end: 317, text: "Las dos piezas volvieron a encajar, aunque una grieta seguía atravesando el cristal." },

  // ESCENA 8
  { start: 320, end: 328, text: "No sabemos qué sucederá después. No sabemos si construirán aquella casa ni cuántas Navidades compartirán." },
  { start: 329, end: 336, text: "Pero ella había regresado para luchar por la vida que una vez imaginaron." },
  { start: 337, end: 343, text: "Y él seguía amándola, aunque sus ojos recordaran la espera." },
  { start: 344, end: 349, text: "El destino había vuelto a cruzar sus caminos. Ahora quedaba por descubrir si ambos caminarían juntos." }
];

export function getSceneAt(time) {
  for (const s of SCENES) {
    if (time >= s.start && time < s.end) return s;
  }
  return SCENES[SCENES.length - 1];
}

export function getSubtitlesAt(time) {
  return SUBTITLES.filter(s => time >= s.start && time < s.end);
}
