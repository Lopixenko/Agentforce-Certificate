import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const bankPath = path.join(root, 'questions.json');
const sourcesPath = path.join(root, 'scripts', 'verified-sources.json');
const bank = JSON.parse(fs.readFileSync(bankPath, 'utf8'));

const sources = {
  script: 'https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-reference.html',
  blocks: 'https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.html',
  tools: 'https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-tools.html',
  utils: 'https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-utils.html',
  testing: 'https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&language=en_US&type=5',
  suites: 'https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_create_suite.htm&language=en_US&type=5',
  api: 'https://developer.salesforce.com/docs/ai/agentforce/references/agent-api',
  filters: 'https://help.salesforce.com/s/articleView?id=ai.agent_custom_variables_filters_example.htm&language=en_US&type=5',
  prompt: 'https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&language=en_US&type=5',
  promptAccess: 'https://help.salesforce.com/s/articleView?id=prompt_builder_enable.htm&language=en_US&type=5',
  knowledgeSecurity: 'https://help.salesforce.com/s/articleView?id=005228931&language=en_US&type=1',
  knowledgeRetriever: 'https://help.salesforce.com/s/articleView?id=005317459&language=en_US&type=1',
  knowledgeHtml: 'https://help.salesforce.com/s/articleView?id=005316603&language=en_US&type=1',
  observability: 'https://help.salesforce.com/s/articleView?id=ai.agentforce_understand_observability_kpis_and_tools.htm&language=en_US&type=5',
  observe: 'https://help.salesforce.com/s/articleView?id=ai.agentforce_observability_observe_phase_tools.htm&language=en_US&type=5',
  orchestration: 'https://help.salesforce.com/s/articleView?id=ai.agent_multi_orch.htm&language=en_US&type=5',
  mcpA2a: 'https://help.salesforce.com/s/articleView?id=005317683&language=en_US&type=1',
};

const additions = [
  {
    id: 668, module: 'AI Agents',
    question: 'An Agentforce Specialist needs to define instructions that apply across the entire agent and customize its required welcome and error messages. Which Agent Script block should contain this configuration?',
    options: ['The `system` block', 'The `variables` block', 'The `start_agent` block'], correctAnswers: [0],
    explanation: 'El bloque `system` contiene las instrucciones globales y los mensajes del sistema, incluidos los mensajes de bienvenida y error.', source: sources.script,
  },
  {
    id: 669, module: 'Testing, Deployment, and Maintenance',
    question: 'Universal Containers is preparing a large Testing Center run whose scenarios can invoke actions that update Case records. Where should the test be executed?',
    options: ['In a sandbox, because agent tests can modify CRM data', 'In production, because Testing Center automatically rolls back DML', 'In production, because actions become read-only during tests'], correctAnswers: [0],
    explanation: 'Salesforce advierte que las pruebas pueden modificar datos del CRM y recomienda ejecutar Testing Center únicamente en un sandbox.', source: sources.testing,
  },
  {
    id: 670, module: 'Testing, Deployment, and Maintenance',
    question: 'A team wants to determine whether an agent completes a customer goal correctly across a five-turn exchange. Which Testing Center scope is appropriate?',
    options: ['Conversation-level testing', 'Turn-level testing', 'Prompt preview only'], correctAnswers: [0],
    explanation: 'Conversation-level evalúa una conversación completa de varios turnos; turn-level aísla una única respuesta.', source: sources.suites,
  },
  {
    id: 671, module: 'Testing, Deployment, and Maintenance',
    question: 'A specialist changed one prompt and wants to evaluate the quality of the next individual agent response without testing an entire journey. Which scope should be selected?',
    options: ['Turn-level testing', 'Conversation-level testing', 'Production session clustering'], correctAnswers: [0],
    explanation: 'Turn-level está diseñado para validar una respuesta aislada, incluidos cambios de prompt, razonamiento y recuperación de conocimiento.', source: sources.suites,
  },
  {
    id: 672, module: 'Governance and Observability',
    question: 'Leadership wants aggregated trends for usage, effectiveness, quality, and agent health across all production sessions. Which observability tool should the specialist open first?',
    options: ['Agent Analytics', 'Agent Optimization', 'Testing Center'], correctAnswers: [0],
    explanation: 'Agent Analytics agrega datos de todas las sesiones y muestra tendencias en dashboards; Optimization se centra en sesiones individuales.', source: sources.observability,
  },
  {
    id: 673, module: 'Governance and Observability',
    question: 'Agent Analytics reveals a recurring low-quality intent. The specialist now needs to filter and inspect the individual conversations behind that pattern. Which tool is the next step?',
    options: ['Agent Optimization', 'Prompt Builder', 'Model Playground'], correctAnswers: [0],
    explanation: 'Agent Optimization permite filtrar, abrir y analizar conversaciones individuales cuando Analytics ha revelado una tendencia.', source: sources.observe,
  },
  {
    id: 674, module: 'Governance and Observability',
    question: 'A production session is still being processed, but an administrator needs to debug it immediately. Which view is available without waiting for intent processing?',
    options: ['The Trace tab', 'Processed Sessions quality score', 'The weekly intent cluster'], correctAnswers: [0],
    explanation: 'Trace está disponible inmediatamente, incluso para sesiones no procesadas, y presenta los pasos de ejecución en orden temporal.', source: sources.observe,
  },
  {
    id: 675, module: 'Governance and Observability',
    question: 'Which Agentforce capability records every turn, reasoning step, action, and message so that downstream observability tools have detailed telemetry?',
    options: ['Agentforce Session Tracing', 'Prompt Template Audit History', 'Apex Debug Logs'], correctAnswers: [0],
    explanation: 'Session Tracing captura la telemetría detallada de las sesiones que utilizan Analytics y Optimization.', source: sources.observability,
  },
  {
    id: 676, module: 'Governance and Observability',
    question: 'An administrator needs a time-ordered forensic record including routing, variable updates, retrieval, action execution, timing, and errors. Which surface provides this information?',
    options: ['The Trace tab in Agent Optimization', 'The Analytics overview dashboard', 'The Agent Builder preview transcript only'], correctAnswers: [0],
    explanation: 'Trace muestra cada paso de procesamiento en orden, con duración y texto de error cuando corresponde.', source: sources.observability,
  },
  {
    id: 677, module: 'Governance and Observability',
    question: 'A support director wants to be notified when production error rate or latency crosses an acceptable threshold. Which observability capability should be configured?',
    options: ['Agent Health alerts', 'Intent clustering', 'Prompt template batch processing'], correctAnswers: [0],
    explanation: 'Agent Health permite crear alertas y umbrales para avisar cuando la actividad del agente supera límites aceptables.', source: sources.observability,
  },
  {
    id: 678, module: 'AI Agents',
    question: 'A custom mobile application starts an Agentforce session and then sends another message. What value must it use in the message endpoint to continue the active conversation?',
    options: ['The `sessionId` returned by Start Session', 'The agent version number', 'The Data 360 individual ID'], correctAnswers: [0],
    explanation: 'El endpoint de mensajes incluye el `sessionId` devuelto por la llamada Start Session para continuar la conversación activa.', source: sources.api,
  },
  {
    id: 679, module: 'AI Agents',
    question: 'What authorization information does the Agent API message request require?',
    options: ['A Bearer authorization value containing the JWT', 'The Salesforce password in the request body', 'An unauthenticated browser cookie'], correctAnswers: [0],
    explanation: 'La referencia oficial del Agent API exige un encabezado Authorization Bearer con el JWT correspondiente.', source: sources.api,
  },
  {
    id: 680, module: 'AI Agents',
    question: 'Why should an Agentforce Specialist use filters rather than natural-language instructions to restrict an action until a variable has a required value?',
    options: ['Filters are deterministic and consistently enforced', 'Filters fine-tune the LLM with the variable value', 'Filters bypass Salesforce permissions'], correctAnswers: [0],
    explanation: 'Los filtros aplican condiciones deterministas; las instrucciones en lenguaje natural dependen de la interpretación del modelo.', source: sources.filters,
  },
  {
    id: 681, module: 'AI Agents',
    question: 'A security decision depends on a context variable, but the variable exists only as an assumption in the subagent instructions. What should the specialist do?',
    options: ['Initialize it explicitly through output mapping, configuration mapping, Flow, or structured assignment', 'Ask the LLM to infer it from the conversation', 'Mark the instruction as high priority'], correctAnswers: [0],
    explanation: 'Las variables de contexto usadas por filtros deben inicializarse mediante mecanismos deterministas y no inferirse desde instrucciones.', source: sources.filters,
  },
  {
    id: 682, module: 'AI Agents',
    question: 'An Agent Script uses `@utils.transition to` to move from Billing to Retention. What flow-of-control behavior should the specialist expect?',
    options: ['The transition is one-way unless the script explicitly transitions back', 'Control automatically returns to Billing after Retention responds', 'Both subagents continue running in parallel'], correctAnswers: [0],
    explanation: 'Las transiciones son unidireccionales. Para volver al subagente original debe definirse explícitamente otra transición.', source: sources.utils,
  },
  {
    id: 683, module: 'AI Agents',
    question: 'A service agent uses `@utils.escalate` but has no messaging connection configured. What is missing?',
    options: ['A `connection messaging` block with the Omni-Channel routing destination', 'A second LLM model', 'A Data 360 retriever for the queue'], correctAnswers: [0],
    explanation: '`@utils.escalate` necesita una conexión de mensajería que defina el tipo y nombre de la ruta de Omni-Channel.', source: sources.utils,
  },
  {
    id: 684, module: 'AI Agents',
    question: 'What is the role of the `start_agent` block in next-generation Agentforce authoring?',
    options: ['It acts as the Agent Router and starts routing for each customer utterance', 'It stores global mutable variables', 'It defines the Data 360 search index'], correctAnswers: [0],
    explanation: 'El bloque `start_agent`, mostrado como Agent Router en Canvas, inicia la clasificación, filtrado y enrutamiento ante cada intervención del cliente.', source: sources.blocks,
  },
  {
    id: 685, module: 'AI Agents',
    question: 'A reasoning action should be hidden from the LLM unless `@variables.customer_verified` is true. Which Agent Script construct provides this deterministic control?',
    options: ['`available when`', '`description`', '`system.instructions`'], correctAnswers: [0],
    explanation: '`available when` acepta una expresión condicional y determina si la herramienta está disponible para el LLM.', source: sources.tools,
  },
  {
    id: 686, module: 'Prompt Engineering',
    question: 'Which permission set should be assigned to an administrator who must create, revise, and activate prompt templates?',
    options: ['Prompt Template Manager', 'Prompt Template User', 'Data 360 User only'], correctAnswers: [0],
    explanation: 'Prompt Template Manager permite crear y administrar plantillas; Prompt Template User está destinado a ejecutarlas fuera de Prompt Builder.', source: sources.promptAccess,
  },
  {
    id: 687, module: 'Prompt Engineering',
    question: 'An end user only needs to run activated prompt templates from generative AI features and must not manage them. Which permission set is appropriate?',
    options: ['Prompt Template User', 'Prompt Template Manager', 'Manage AI Agents'], correctAnswers: [0],
    explanation: 'Prompt Template User concede ejecución y acceso de usuario final sin los privilegios de administración de plantillas.', source: sources.promptAccess,
  },
  {
    id: 688, module: 'Prompt Engineering',
    question: 'A template must accept a variable number of inputs from several unrelated Salesforce object types. Which template type is designed for this requirement?',
    options: ['Flex', 'Field Generation', 'Sales Email'], correctAnswers: [0],
    explanation: 'Las plantillas Flex admiten entradas variables de distintos tipos de objeto y no están ligadas a un único punto de entrada.', source: sources.prompt,
  },
  {
    id: 689, module: 'Prompt Engineering',
    question: 'A developer needs to invoke an activated prompt template programmatically outside the standard UI. Which supported mechanisms can be used?',
    options: ['Connect REST API or Connect in Apex', 'Only an Apex trigger', 'Only a scheduled Data 360 flow'], correctAnswers: [0],
    explanation: 'Salesforce documenta la invocación de plantillas mediante acciones invocables, Connect REST API y Connect in Apex.', source: sources.prompt,
  },
  {
    id: 690, module: 'Data 360 Fundamentals',
    question: 'Knowledge retrieval works in Prompt Builder for an administrator but omits articles when the deployed agent runs. What security context should be checked first?',
    options: ['The Agent User\'s Knowledge object permissions and Data Category visibility', 'The administrator\'s page layout', 'The LLM provider\'s training permissions'], correctAnswers: [0],
    explanation: 'La recuperación filtra artículos según los permisos y la visibilidad de categorías del Agent User, no según el contexto elevado de Prompt Builder.', source: sources.knowledgeSecurity,
  },
  {
    id: 691, module: 'Data 360 Fundamentals',
    question: 'A custom retriever is used by a Knowledge Answers prompt template, but citations and document post-processing are unreliable. Which returned field should be verified?',
    options: ['`SourceRecordId`', '`LastViewedDate`', '`OwnerAlias`'], correctAnswers: [0],
    explanation: 'Knowledge Answers necesita `SourceRecordId` para el posprocesamiento, las comprobaciones de acceso y el tratamiento correcto de documentos.', source: sources.knowledgeRetriever,
  },
  {
    id: 692, module: 'Data 360 Fundamentals',
    question: 'A custom Knowledge retriever returns raw rich-text `Body` content with heavy HTML, causing inconsistent responses and missing citations. What adjustment does Salesforce recommend?',
    options: ['Use Body as a data source but exclude Body from Fields Returned', 'Return Body twice to increase its relevance score', 'Disable chunking for all Knowledge content'], correctAnswers: [0],
    explanation: 'Excluir el campo Body de Fields Returned evita enviar HTML sin procesar al LLM, mientras los fragmentos vectoriales siguen proporcionando el contenido limpio.', source: sources.knowledgeHtml,
  },
  {
    id: 693, module: 'Data 360 Fundamentals',
    question: 'A Knowledge Answers custom retriever returns relevant chunks but omits `SourceRecordId`. What is a likely consequence?',
    options: ['Documents can be merged or overwritten incorrectly and citations or access checks can fail', 'The search index automatically changes to keyword-only search', 'The agent receives unrestricted access to every article'], correctAnswers: [0],
    explanation: 'Sin `SourceRecordId`, el posprocesamiento puede tratar varios documentos como uno, perder campos y afectar citas y controles de acceso.', source: sources.knowledgeRetriever,
  },
  {
    id: 694, module: 'Multi-Agent Orchestration',
    question: 'An Agentforce agent must discover and invoke tools exposed by an external payments platform. Which open standard is designed for this tool and data-source connectivity?',
    options: ['Model Context Protocol (MCP)', 'Agent-to-Agent protocol (A2A)', 'Simple Object Access Protocol (SOAP) only'], correctAnswers: [0],
    explanation: 'MCP estandariza cómo los agentes se conectan con herramientas, fuentes de datos y APIs externas.', source: sources.mcpA2a,
  },
  {
    id: 695, module: 'Multi-Agent Orchestration',
    question: 'A third-party autonomous agent must delegate a task to an Agentforce agent and exchange results across vendor platforms. Which protocol fits this requirement?',
    options: ['Agent-to-Agent protocol (A2A)', 'Model Context Protocol (MCP)', 'A Prompt Builder merge field'], correctAnswers: [0],
    explanation: 'A2A está diseñado para interoperabilidad y delegación entre agentes autónomos, incluso entre plataformas de distintos proveedores.', source: sources.mcpA2a,
  },
  {
    id: 696, module: 'Multi-Agent Orchestration',
    question: 'An orchestrator must collect output from several connected subagents, synthesize the combined result, and remain the only component that replies to the customer. Which routing pattern should be used?',
    options: ['Supervisor mode', 'Handoff mode', 'Direct MCP tool mode'], correctAnswers: [0],
    explanation: 'En supervisor mode el orquestador conserva el control, delega tareas, sintetiza las respuestas y responde al usuario.', source: sources.orchestration,
  },
  {
    id: 697, module: 'Multi-Agent Orchestration',
    question: 'A specialized billing agent should take over and conduct the customer conversation directly after routing, minimizing the orchestrator\'s synthesis latency. Which pattern is appropriate?',
    options: ['Handoff mode', 'Supervisor mode', 'Batch testing mode'], correctAnswers: [0],
    explanation: 'Handoff mode transfiere la conversación al subagente conectado, que responde directamente al usuario sin síntesis del orquestador.', source: sources.orchestration,
  },
];

const byId = new Map(bank.map(question => [question.id, question]));
const verifiedSources = {};
for (const question of additions) {
  verifiedSources[question.id] = question.source;
  const { source, ...questionWithoutSource } = question;
  byId.set(question.id, questionWithoutSource);
}
const updated = [...byId.values()].sort((a, b) => a.id - b.id);
fs.writeFileSync(bankPath, `${JSON.stringify(updated, null, 2)}\n`);
fs.writeFileSync(sourcesPath, `${JSON.stringify(verifiedSources, null, 2)}\n`);
console.log(`Added or refreshed ${additions.length} Salesforce-verified Spring '26 questions.`);
