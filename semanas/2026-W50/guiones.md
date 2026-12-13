# Guiones · semana 2026-W50

Estado (13-12-2026): **guiones listos, voz bloqueada.**
- ElevenLabs (plan Starter): 30 125 / 30 125 caracteres usados; se renuevan el **27-dic a las 15:25** (Madrid). No se ha generado nada para no cobrar excedente sin permiso.
- n8n: el conector no conecta desde esta sesión (W49: «Execution limit reached»).

En el texto de voz QOORA = «Córa». MAYÚSCULAS = palabra que la voz debe marcar (Voice Bible §3). Línea oscura de marca en los tres. Coste estimado total ≈ 1 650 caracteres.

---

## 1 · w50-whatsapp-tarea — «Cada WhatsApp de tu negocio esconde una tarea» · ~40 s · lunes 14-dic 19:00

**Voz (~560 caracteres):**
Cada WhatsApp que recibe tu negocio esconde una TAREA. Y casi siempre la haces tú. Mira estos tres. Uno: ¿tenéis hueco el viernes? Eso no es una pregunta. Es una CITA por apuntar. Dos: ¿cuánto me costaría…? Eso es un PRESUPUESTO por preparar. Tres: el pedido no ha llegado. Eso es una INCIDENCIA por seguir. Un agente de IA lee el mensaje, entiende qué tarea hay detrás y la deja hecha, o preparada para que tú solo la apruebes. Tú dejas de contestar. Y empiezas a revisar. ¿Tu negocio también necesita un agente personalizado? Comenta AGENTE.

**Escenas:** `hook` (burbuja de WhatsApp que se abre y deja ver un chip «TAREA») · cabecera «MENSAJE n/3» con puntos · 3× `step` (burbuja → flecha → chip naranja: CITA / PRESUPUESTO / INCIDENCIA) · `system` (mensaje → agente → tarea hecha / «pendiente de tu ok») · `manifesto` «Dejas de contestar. Empiezas a revisar.» · `cta_dark`.

**Descripción:** Cada mensaje de un cliente trae una tarea dentro: una cita, un presupuesto, una incidencia. Un agente de IA la detecta y la deja lista para que tú solo la apruebes. Comenta AGENTE 👇 #IA #AgentesIA #Automatización #IAParaNegocios

---

## 2 · w50-permiso — «El mejor agente de IA es el que te pide permiso» · ~38 s · miércoles 16-dic 19:00

**Voz (~520 caracteres):**
El mejor agente de IA no es el que lo hace todo solo. Es el que te pide PERMISO. Te lo enseño. Un cliente pide un presupuesto. El agente revisa tus precios, prepara la propuesta y, antes de enviarla, se PARA. Te llega un aviso: ¿lo mando? Tú lo lees. Le das al sí. Y sale. Lo rutinario lo hace solo. Lo importante, como enviar un precio, pagar o borrar algo, siempre pasa por ti. Así trabajan nuestros agentes en Córa: ellos hacen el trabajo, tú tienes la última palabra. ¿Quieres uno así para tu negocio? Comenta AGENTE.

**Escenas:** `hook_burst` («hace todo solo» tachado → «te pide PERMISO») · `app_window` chat: petición de presupuesto · `steps` mini (revisa precios → prepara propuesta → ⏸ se para) · `approval` (tarjeta «¿Lo mando?» con botones Sí / Cambiar; el dedo pulsa Sí) · `split` RUTINA = solo / IMPORTANTE = pasa por ti · `core_reveal` QOORA AI · `cta_dark`.

**Descripción:** Un buen agente de IA trabaja solo en lo rutinario y te pide permiso en lo importante: enviar un precio, pagar o borrar algo. Tú siempre tienes la última palabra. Comenta AGENTE 👇 #IA #AgentesIA #Automatización #Negocios

---

## 3 · w49-chatbot-agente — «Deja de llamar chatbot a todo» · ~38 s · viernes 18-dic 19:00

Guion, escenas y descripción tal cual en `semanas/2026-W49/guiones.md` §1 (sin publicar).
