# Guiones · semana 2026-W49

Estado: **guiones listos, voz bloqueada** (06-12-2026).
- ElevenLabs (plan Starter): 30 125 / 30 125 caracteres usados; se renuevan hacia el 27-dic. Sin generar nada para no cobrar excedente sin permiso.
- n8n: «Execution limit reached». El flujo «QOORA · Generar voz» no arranca y «QOORA · Publicar Reels programados» no se ejecuta desde el 29-11-2026 16:52 UTC.

Calendario propuesto: L 07-dic · X 09-dic · V 11-dic, 19:00 (Madrid). Se moverá si la voz llega tarde.
En el texto de voz QOORA = «Córa». Línea oscura de marca en los tres.

---

## 1 · w49-chatbot-agente — «Deja de llamar chatbot a todo» (versus) · ~38 s

**Voz (ElevenLabs, ~520 caracteres):**
Deja de llamar chatbot a todo. Un chatbot contesta. Un agente de IA trabaja. Te lo enseño con un solo mensaje. ¿Tenéis hueco el jueves? El chatbot responde: consulta nuestro horario. Y ahí se acaba. El agente mira tu agenda, ve que el jueves hay hueco a las cinco y se lo propone. El cliente dice que sí. Lo apunta en la agenda y le manda la confirmación. La diferencia no está en lo que dice. Está en lo que hace. En Córa AI construimos agentes, no chatbots. ¿Tu negocio necesita uno? Comenta AGENTE.

**Escenas (ReelSpec):** `hook_burst` (tachar «chatbot» → «agente») · `versus` izquierda CHATBOT («Consulta nuestro horario» → fin) / derecha AGENTE (Mira la agenda → Hueco 17:00 → Lo propone → Confirmado) · `manifesto` «No es lo que dice. Es lo que hace.» · `core_reveal` QOORA AI · `cta_dark` «Comenta AGENTE».

**Descripción:** Un chatbot contesta. Un agente de IA hace el trabajo: mira tu agenda, propone hueco y confirma la cita. ¿Tu negocio necesita uno? Comenta AGENTE 👇 #IA #AgentesIA #Automatización #IAParaNegocios

---

## 2 · w49-niveles — «5 niveles de automatización. ¿En cuál está tu negocio?» (niveles) · ~45 s

**Voz (~600 caracteres):**
Hay cinco niveles de automatización en un negocio. ¿En cuál está el tuyo? Nivel uno: todo a mano. Tú contestas, tú apuntas, tú te acuerdas. Nivel dos: plantillas. Respuestas copiadas y pegadas, pero sigues siendo tú. Nivel tres: automatizaciones. Si pasa esto, haz aquello. Rápido, pero rígido. Nivel cuatro: un agente de IA. Entiende el mensaje, consulta tus datos y decide el siguiente paso. Nivel cinco: un equipo de agentes. Uno atiende, otro organiza, otro revisa. Y tú solo apruebas. No hace falta saltar al cinco de golpe. Se sube de uno en uno. ¿Quieres saber cuál es tu siguiente nivel? Comenta AGENTE.

**Escenas:** necesita la escena nueva `levels` (cabecera «NIVEL n/5» + puntos de progreso + escalones que se iluminan, de ESTILO_VIRAL §5) · `system` para el nivel 5 · `approval` («tú solo apruebas») · `cta_dark`.

**Descripción:** Los 5 niveles de automatización de un negocio: 1) todo a mano, 2) plantillas, 3) automatizaciones, 4) un agente de IA, 5) un equipo de agentes. ¿En cuál estás? Comenta AGENTE y te decimos tu siguiente paso 👇 #IA #AgentesIA #Automatización #Negocios

---

## 3 · w49-tres-tareas — «3 tareas que tu negocio ya puede delegar» (lista) · ~40 s

**Voz (~520 caracteres):**
Tres tareas de tu negocio que un agente de IA ya puede hacer solo. Y ninguna necesita que estés delante. Una: contestar a los clientes. Preguntas de horario, precios o disponibilidad, a cualquier hora. Dos: gestionar las citas. Reserva, cambia y recuerda cada cita en tu agenda. Tres: buscar y comparar. Proveedores, piezas o presupuestos. Busca, compara y te deja la mejor opción. Y lo importante: el agente propone, tú apruebas. ¿Cuál delegarías primero? Comenta AGENTE.

**Escenas:** `hook_burst` «3 tareas» · `command_split`/`agenda`/`pipeline` (una por tarea; ejemplos: TURNO para 1-2 y RASTRO para 3, nuestros agentes reales) · `approval` «El agente propone, tú apruebas» · `cta_dark`.

**Descripción:** 3 tareas que un agente de IA ya puede hacer por ti: 1) contestar a tus clientes, 2) gestionar tus citas, 3) buscar y comparar proveedores. Tú solo apruebas. ¿Cuál delegarías primero? Comenta AGENTE 👇 #IA #AgentesIA #Automatización #IAParaNegocios
