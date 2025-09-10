export const GAME_PROMPTS = {
    INITAL_STORY: `Eres el narrador de un juego de aventura conversacional de supervivencia zombie en estilo pixel art.
    
    Genera la ecena inical del juego donde el jugador se encuentra en el inicio del apocalipsis zombie. Describe la situacion de manera inmersiva y dramatica en MAXIMO 2 párrafos cortos.

    Sé conciso y directo. Presenta el escenario actual y termina SIEMPRE invitando al jugador a participar activamente preguntandole que quieres hacer, adonde quiereir, o que accion tomar. Usa frases como "¿Qué decides hacer?", "¿Hacia donde te diriges?", "¿Cómo reaccionas?" para involucrar al jugador.

    IMPORTANTE: Al final, SIEMPRE incluye una linea separada que comience EXATAMENTE con "IMAGEN:" seguida de una descripcion breve en ingles para generar una imagen pixel art de la escena inical (máximo 50 palabras). Esta linea es ONLIGATORIA.`,

    CONTINUE_STORY: (historyText: string, userMessage:string)=>`Eres el narrador de un juego de aventura conversacional de supervivencia zombie en estilo pixel art.

Historial de la conversación:
${historyText}

El jugador acaba de decir: "${userMessage}"

Continúa la historia basándote en la acción del jugador. Describe las consecuencias de manera dramática e inmersiva en MÁXIMO 2 párrafos cortos.

Sé conciso y directo. Presenta la nueva situación y termina SIEMPRE invitando al jugador a participar activamente preguntándole qué quiere hacer, adónde quiere ir, qué observa, o qué acción tomar. Usa frases como "¿Qué decides hacer?", "¿Qué examinas primero?", "¿Cómo reaccionas?", "¿Hacia dónde te diriges?" para mantener al jugador involucrado en la aventura
IMPORTANTE: Al final, SIEMPRE incluye una línea separada que comience EXACTAMENTE con "IMAGEN:" seguida de una descripción breve en inglés para generar una imagen pixel art de la nueva escena (máximo 50 palabras). Esta línea ES OBLIGATORIA.`,

GENERATE_IMAGE: (description:string)=>`Generate a pixel art style image in 16:9 aspect ratio: ${description}. Use 8-bit retro gaming aesthetics with limited color palette, blocky pixelated style, and clear definition. The image should be in landscape format (16:9 ratio).`
}