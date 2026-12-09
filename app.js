const MODULES = {
  dashboard: { label: "Visão geral", icon: "◫", group: "Gestão" },
  analytics: { label: "Análises e desempenho", icon: "⌁", group: "Gestão", title: "Análises e desempenho", description: "Indicadores comparativos, eficiência por categoria e visão executiva da entressafra." },
  deadlines: { label: "Prazos e alertas", icon: "◷", group: "Gestão", title: "Central de prazos e alertas", description: "Reformas atrasadas, entregas próximas e documentos que exigem atenção." },
  quality: { label: "Qualidade dos dados", icon: "✓", group: "Gestão", title: "Qualidade e integridade dos dados", description: "Diagnóstico automático de campos vazios, duplicidades e registros que precisam de revisão." },
  search: { label: "Pesquisa global", title: "Pesquisa em todo o sistema", description: "Resultados encontrados em todos os módulos operacionais." },
  plantio: { label: "Equipamentos de plantio", icon: "⌁", group: "Operação", title: "Equipamentos de plantio", description: "Situação, pendências e previsão de entrega dos equipamentos das frentes 4001 e 4002.", key: "frota", columns: ["frota", "equipamento", "modelo", "frente", "status", "pendencias", "previsaoEntrega"] },
  caminhoesReforma: { label: "Reforma de caminhões", icon: "▰", group: "Reformas", title: "Reforma de caminhões", description: "Acompanhamento de limpeza, localização, pendências e execução da reforma.", key: "frota", columns: ["frota", "placa", "funcao", "localizacao", "status", "pendencias", "inicio", "fim"] },
  carretasReforma: { label: "Reforma de carretas", icon: "▱", group: "Reformas", title: "Reforma de implementos rodoviários", description: "Controle da reforma, limpeza, lubrificação, pneus e programação dos implementos.", key: "frota", columns: ["frota", "placa", "grupo", "funcao", "localizacao", "status", "pendencias", "inicio", "fim"] },
  colhedoras: { label: "Colhedoras", icon: "◩", group: "Reformas", title: "Reforma de colhedoras", description: "Planejamento e andamento das reformas de colhedoras.", key: "frota", columns: ["frota", "localizacao", "status", "pendencias", "inicio", "fim", "dias"] },
  tratores: { label: "Tratores", icon: "◇", group: "Reformas", title: "Reforma de tratores", description: "Situação atual, local, pendências e duração prevista das reformas.", key: "frota", columns: ["frota", "localizacao", "status", "pendencias", "inicio", "fim", "dias"] },
  transbordos: { label: "Transbordos", icon: "▧", group: "Reformas", title: "Reforma de transbordos", description: "Programação, pendências e progresso dos transbordos.", key: "frota", columns: ["frota", "localizacao", "status", "pendencias", "inicio", "fim", "dias"] },
  vivencias: { label: "Vivências", icon: "⌂", group: "Reformas", title: "Reforma de vivências", description: "Acompanhamento das áreas de vivência usadas na operação.", key: "frota", columns: ["frota", "localizacao", "status", "pendencias"] },
  cci: { label: "Caminhões CCI", icon: "◈", group: "Reformas", title: "Caminhões de combate a incêndio", description: "Controle das reformas dos caminhões CCI e suas pendências.", key: "frota", columns: ["frota", "localizacao", "status", "pendencias"] },
  caminhoesInfo: { label: "Documentos de caminhões", icon: "▤", group: "Documentação", title: "Documentação dos caminhões", description: "CRLV, ANTT, placas, rádio, adesivos e demais documentos da frota.", key: "frota", columns: ["frota", "placa", "ano", "operacao", "antt", "possuiCrlv", "radio", "pintura"] },
  tacografos: { label: "Tacógrafos", icon: "◷", group: "Documentação", title: "Controle de tacógrafos", description: "Aferições, vencimentos e situação dos tacógrafos da frota." },
  carretasInfo: { label: "Documentos de carretas", icon: "▥", group: "Documentação", title: "Documentação das carretas", description: "Placas, lacres, CRLV, ANTT, faixas e itens de segurança.", key: "frota", columns: ["frota", "placa", "grupo", "situacaoPlaca", "lacre", "possuiCrlv", "antt", "faixaParachoque", "faixaRefletiva", "observacao"] },
  radios: { label: "Controle de rádios", icon: "⌁", group: "Controles", title: "Controle de rádios", description: "Identificação, frota, setor, disponibilidade e tipo de rádio.", key: "frota", columns: ["frota", "identificador", "descricao", "setor", "possuiRadio", "carregador", "tipo"] },
  axiagro: { label: "AXIAGRO", icon: "◉", group: "Controles", title: "Controle AXIAGRO", description: "Gestão dos celulares, suportes, lacres, fusíveis, endereços MAC e estoque de equipamentos AXIAGRO." },
  gpsMonitoramento: { label: "Acompanhamento de GPS", icon: "⌖", group: "Controles", title: "Acompanhamento de GPS", description: "Acompanhe antenas, capacetes, monitores e volantes elétricos instalados nas frotas e seus locais de trabalho.", columns: ["tipoEquipamento", "identificadorGps", "frota", "localTrabalho", "situacaoGps", "dataInstalacao", "observacao"] },
  axiagroControle: { label: "AXIAGRO · Celulares", title: "Controle de celulares AXIAGRO", key: "frota", columns: ["frota", "frente", "statusCelular", "statusSuporte", "numeroLacre", "fusivel", "statusAparelho", "mac", "observacao"] },
  axiagroEstoque: { label: "AXIAGRO · Estoque", title: "Estoque AXIAGRO", key: "equipamento", columns: ["equipamento", "modelo", "quantidade"] },
  frotasBusca: { label: "Busca Frota · Usina", icon: "▦", group: "Cadastros", title: "Frotas cadastradas da usina", description: "Base oficial da Busca Frota para seleção segura de equipamentos.", key: "frota", columns: ["numeroEquipamento", "numeroFrota", "equipamento", "modelo", "ano", "placa", "chassi", "situacao", "grupo", "departamento", "empresa"] },
  funcionarios: { label: "Distribuição de funcionários", icon: "♙", group: "Controles", title: "Distribuição de funcionários", description: "Cadastro e distribuição da equipe agrícola por local de trabalho.", key: "cadastro", columns: ["cadastro", "nome", "cargo", "local", "area", "admissao", "situacao", "observacao"] },
  curvaS: { label: "Curva S e cronograma", icon: "⌇", group: "Controles", title: "Curva S e previsões", description: "Todas as frotas das páginas de reformas e plantio com programação e previsão sincronizadas nos dois sentidos.", key: "frota", columns: ["frota", "grupo", "funcao", "status", "previsaoEntrega", "inicio", "fim", "localizacao", "pendencias"] },
  activity: { label: "Notificações e histórico", icon: "↻", group: "Dados", title: "Central de notificações e alterações", description: "Veja em tempo real o que foi alterado, quais campos mudaram e quem realizou cada ação." },
  raw: { label: "Planilha original", icon: "⊞", group: "Dados", title: "Consulta da planilha original", description: "Todos os dados importados, organizados por aba e linha para conferência." }
};

const LABELS = {
  frota: "Frota", placa: "Placa", ano: "Ano", funcao: "Função", grupo: "Grupo", equipamento: "Equipamento",
  modelo: "Modelo", frente: "Frente", status: "Situação", statusNormalizado: "Situação padronizada", pendencias: "Pendências",
  localizacao: "Localização", inicio: "Início", fim: "Fim", dias: "Dias", previsaoEntrega: "Previsão de entrega",
  identificador: "Identificador", descricao: "Descrição", setor: "Setor", possuiRadio: "Possui rádio", carregador: "Carregador", tipo: "Tipo",
  operacao: "Operação", placaDianteira: "Placa dianteira", placaTraseira: "Placa traseira", antt: "ANTT", tacografo: "Tacógrafo",
  orcamento: "Orçamento", dataAfericao: "Data de aferição", vencimento: "Vencimento", dnit: "DNIT", der: "DER", possuiCrlv: "Possui CRLV",
  anoCrlv: "Ano CRLV", radio: "Rádio", adesivo: "Adesivo", tara: "Tara", pintura: "Pintura", limpeza: "Limpeza",
  limpezaSeco: "Limpeza a seco", limpezaPipa: "Limpeza com pipa", porcasFaltantes: "Porcas de roda faltantes", parafusosFaltantes: "Parafusos faltantes",
  lubrificacao: "Lubrificação", obsLubrificacao: "Observação da lubrificação", calibracao: "Calibração", pneus: "Pneus", conjunto: "Conjunto",
  situacaoPlaca: "Situação da placa", lacre: "Lacre", numeroDianteiro: "Número dianteiro", numeros: "Números", adesivoVeiculoLongo: "Adesivo veículo longo",
  faixaParachoque: "Faixa do para-choque", faixaRefletiva: "Faixa refletiva", cordaLonas: "Corda das lonas", caboSeguranca: "Cabo de segurança",
  observacao: "Observação", planejado: "Planejado", realizado: "Realizado", emManutencao: "Em manutenção", previsao: "Previsão",
  consideracoes: "Considerações", inicioPlanejado: "Início planejado", fimPlanejado: "Fim planejado", diasPlanejados: "Dias planejados",
  entrada: "Entrada", saida: "Saída", diasTrabalhados: "Dias trabalhados", rc: "RC", cdc: "CDC"
  ,statusCelular: "Status do celular", statusSuporte: "Status do suporte", numeroLacre: "Nº do lacre", fusivel: "Fusível",
  statusAparelho: "Status do aparelho", mac: "MAC", quantidade: "Quantidade"
  ,empresa: "Empresa", cadastro: "Cadastro", nome: "Nome do funcionário", admissao: "Admissão", cargo: "Cargo",
  local: "Local de trabalho", area: "Área", situacao: "Situação", numeroEquipamento: "Nº equipamento", numeroFrota: "Nº frota", empresa: "Empresa"
  ,tipoEquipamento: "Equipamento GPS", identificadorGps: "Identificação GPS", localTrabalho: "Local de trabalho", situacaoGps: "Situação", dataInstalacao: "Data da instalação", quebradoAguardando: "Quebrado / aguardando aprovação"
};

const state = { data: null, baseModules: null, pendingCloudRender: false, checklistStage: null, route: "dashboard", query: "", status: "Todos", company: "Todas", page: 1, pageSize: 25, sortBy: "", sortDir: "asc", selected: null, rawSheet: null, viewMode: "table", documentFilter: "Todos", documentView: "cards", plantioTab: "plantio2027", plantioClass: "Todas", axiagroTab: "instalacoes", axiagroFilter: "Todos", axiagroFront: "Todas", selectedAxiagroInstallation: null, axiagroPhoneStockId: null, axiagroPhoneFilter: "Todos", axiagroPhoneModelFilter: "Todos", axiagroPlanOp: "Todas", axiagroPlanType: "Todos", axiagroBatteryFront: "Todas", axiagroBatteryApp: "Todas", axiagroBatteryStatus: "Todas", employeeLocation: "Todos", employeeView: "locations", selectedTeam: null, teamQuery: "", teamStatus: "Todas", gpsTab: "estoque", gpsTypeFilter: "Todos", gpsStatusFilter: "Todos", purchaseOrderFilter: "Todos", radioTab: "controle", radioFilter: "Todos", notificationTab: "others", activityUser: "Todos", activityModule: "Todos", activityAction: "Todas", curvaSTab: "programacao", curvaSModule: "Todos", curvaSActivity: "Todas", curvaSFilter: "Todos", powerBiForecasts: null };
const PATCH_KEY = "entressafra-v1-patches";
const NEW_KEY = "entressafra-v1-new";
const DELETE_KEY = "entressafra-v1-deleted";
const AUDIT_KEY = "entressafra-v1-audit";
const TEAMS_KEY = "entressafra-v1-teams";
const DELETED_TEAMS_KEY = "entressafra-v1-deleted-teams";
const AXIAGRO_INSTALLATIONS_KEY = "entressafra-v1-axiagro-installations";
const DELETED_AXIAGRO_INSTALLATIONS_KEY = "entressafra-v1-deleted-axiagro-installations";
const AXIAGRO_INSTALLATIONS_CLEARED_AT_KEY = "entressafra-v1-axiagro-installations-cleared-at";
const AXIAGRO_PHONES_KEY = "entressafra-v1-axiagro-phones";
const DELETED_AXIAGRO_PHONES_KEY = "entressafra-v1-deleted-axiagro-phones";
const AXIAGRO_PLANNING_KEY = "entressafra-v1-axiagro-planning";
const DELETED_AXIAGRO_PLANNING_KEY = "entressafra-v1-deleted-axiagro-planning";
const AXIAGRO_BATTERIES_KEY = "entressafra-v1-axiagro-batteries";
const DELETED_AXIAGRO_BATTERIES_KEY = "entressafra-v1-deleted-axiagro-batteries";
const AXIAGRO_STOCK_MIGRATION_KEY = "entressafra-v1-axiagro-stock-migrated";
const AXIAGRO_PHONE_SEED_KEY = "entressafra-v1-axiagro-phone-seeded";
const GPS_EQUIPMENT_KEY = "entressafra-v1-gps-equipments";
const DELETED_GPS_EQUIPMENT_KEY = "entressafra-v1-deleted-gps-equipments";
const GPS_FLEETS_KEY = "entressafra-v1-gps-fleets";
const DELETED_GPS_FLEETS_KEY = "entressafra-v1-deleted-gps-fleets";
const GPS_INSTALLATIONS_KEY = "entressafra-v1-gps-installations";
const AXIAGRO_PURCHASE_ORDERS_KEY = "entressafra-v1-axiagro-purchase-orders";
const RADIO_STOCK_KEY = "entressafra-v1-radio-stock";
const DELETED_RADIO_STOCK_KEY = "entressafra-v1-deleted-radio-stock";
const RADIO_INSTALLATIONS_KEY = "entressafra-v1-radio-installations";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
const slug = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const isBlank = (value) => value === "" || value === null || value === undefined || value === " ";

function stored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  if (key === PATCH_KEY) {
    let previous = {}; try { previous = JSON.parse(localStorage.getItem(key) || "{}"); } catch {}
    const changedAt = new Date().toISOString();
    Object.entries(value).forEach(([id, patch]) => {
      const old = previous[id] || {}; const fieldTimes = { ...(old._syncFieldAt || {}) };
      Object.keys(patch).filter(field => field !== "_syncFieldAt").forEach(field => {
        if (JSON.stringify(patch[field]) !== JSON.stringify(old[field])) fieldTimes[field] = changedAt;
      });
      value[id] = { ...patch, _syncFieldAt: fieldTimes };
    });
  }
  localStorage.setItem(key, JSON.stringify(value)); window.FirebaseSync?.queue?.();
}

function applyLocalChanges() {
  const patches = stored(PATCH_KEY, {});
  const additions = stored(NEW_KEY, {});
  const deleted = new Set(stored(DELETE_KEY, []));
  const dateFields = ["previsaoEntrega", "inicio", "fim", "dias"];
  const mergeRow = (row, isMaint) => {
    const patch = patches[row.id] || {};
    const merged = { ...row, ...patch };
    if (isMaint && normalizeStatus(merged) !== "Concluído") {
      dateFields.forEach(field => {
        const hasExplicitPatchDate = Object.prototype.hasOwnProperty.call(patch, field) && !isBlank(patch[field]);
        if (!hasExplicitPatchDate && field in merged) merged[field] = "";
      });
    }
    return merged;
  };
  Object.entries(state.data.modules).forEach(([module, rows]) => {
    const isMaint = MAINTENANCE_MODULES.includes(module);
    const mergedBase = rows
      .filter(row => !deleted.has(row.id))
      .map(row => mergeRow(row, isMaint));
    const mergedAdded = (additions[module] || [])
      .filter(row => !deleted.has(row.id))
      .map(row => mergeRow(row, isMaint));
    state.data.modules[module] = [...mergedBase, ...mergedAdded];
  });
}

const AXIAGRO_BATTERIES_SEED_AT = "2026-12-09T10:00:00.000Z";
const AXIAGRO_BATTERIES_SEED = [
  // Frente 4001 – Vivência 0432 - Iluminação (4× Fulguris 150Ah)
  { id: "axi-bat-4001-ilum-1", front: "Frente 4001", vivencia: "0432", application: "Iluminação", number: 1, brand: "Fulguris", capacity: "20h / 150Ah", voltage: "12V", cca: "900A", reserve: "-", type: "Estacionária", weight: "44,0kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4001-ilum-2", front: "Frente 4001", vivencia: "0432", application: "Iluminação", number: 2, brand: "Fulguris", capacity: "20h / 150Ah", voltage: "12V", cca: "900A", reserve: "-", type: "Estacionária", weight: "44,0kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4001-ilum-3", front: "Frente 4001", vivencia: "0432", application: "Iluminação", number: 3, brand: "Fulguris", capacity: "20h / 150Ah", voltage: "12V", cca: "900A", reserve: "-", type: "Estacionária", weight: "44,0kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4001-ilum-4", front: "Frente 4001", vivencia: "0432", application: "Iluminação", number: 4, brand: "Fulguris", capacity: "20h / 150Ah", voltage: "12V", cca: "900A", reserve: "-", type: "Estacionária", weight: "44,0kg", status: "Almoxarifado Agrícola", notes: "" },
  // Frente 4001 – Vivência 0432 - AXIAGRO (2× Max Power 400Ah)
  { id: "axi-bat-4001-axi-1", front: "Frente 4001", vivencia: "0432", application: "AXIAGRO", number: 1, brand: "Max Power 400 A/H", capacity: "400Ah", voltage: "12V", cca: "2500A", reserve: "900 min", type: "Estacionária", weight: "-", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4001-axi-2", front: "Frente 4001", vivencia: "0432", application: "AXIAGRO", number: 2, brand: "Max Power 400 A/H", capacity: "400Ah", voltage: "12V", cca: "2500A", reserve: "900 min", type: "Estacionária", weight: "-", status: "Almoxarifado Agrícola", notes: "" },
  // Frente 4002 – Vivência 6600 - Iluminação (2× Tudor 12 TE150 + 2× Fulguris)
  { id: "axi-bat-4002-ilum-1", front: "Frente 4002", vivencia: "6600", application: "Iluminação", number: 1, brand: "Tudor 12 TE150", capacity: "150Ah", voltage: "12V", cca: "-", reserve: "-", type: "Estacionária", weight: "43kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4002-ilum-2", front: "Frente 4002", vivencia: "6600", application: "Iluminação", number: 2, brand: "Tudor 12 TE150", capacity: "150Ah", voltage: "12V", cca: "-", reserve: "-", type: "Estacionária", weight: "43kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4002-ilum-3", front: "Frente 4002", vivencia: "6600", application: "Iluminação", number: 3, brand: "Fulguris", capacity: "20h / 150Ah", voltage: "12V", cca: "900A", reserve: "-", type: "Estacionária", weight: "44,0kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4002-ilum-4", front: "Frente 4002", vivencia: "6600", application: "Iluminação", number: 4, brand: "Fulguris", capacity: "20h / 150Ah", voltage: "12V", cca: "900A", reserve: "-", type: "Estacionária", weight: "44,0kg", status: "Almoxarifado Agrícola", notes: "" },
  // Frente 4002 – Vivência 6600 - AXIAGRO (2× Zetta 150Ah)
  { id: "axi-bat-4002-axi-1", front: "Frente 4002", vivencia: "6600", application: "AXIAGRO", number: 1, brand: "Zetta", capacity: "12VC20 – 150Ah", voltage: "12V", cca: "900A", reserve: "230 min", type: "Estacionária", weight: "39,5kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4002-axi-2", front: "Frente 4002", vivencia: "6600", application: "AXIAGRO", number: 2, brand: "Zetta", capacity: "12VC20 – 150Ah", voltage: "12V", cca: "900A", reserve: "230 min", type: "Estacionária", weight: "39,5kg", status: "Almoxarifado Agrícola", notes: "" },
  // Frente 4003 – Vivência 3541 - Iluminação (2× Tudor 12 TE150 + 2× Fulguris)
  { id: "axi-bat-4003-ilum-1", front: "Frente 4003", vivencia: "3541", application: "Iluminação", number: 1, brand: "Tudor 12 TE150", capacity: "150Ah", voltage: "12V", cca: "-", reserve: "-", type: "Estacionária", weight: "43kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4003-ilum-2", front: "Frente 4003", vivencia: "3541", application: "Iluminação", number: 2, brand: "Tudor 12 TE150", capacity: "150Ah", voltage: "12V", cca: "-", reserve: "-", type: "Estacionária", weight: "43kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4003-ilum-3", front: "Frente 4003", vivencia: "3541", application: "Iluminação", number: 3, brand: "Fulguris", capacity: "20h / 150Ah", voltage: "12V", cca: "900A", reserve: "-", type: "Estacionária", weight: "44,0kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4003-ilum-4", front: "Frente 4003", vivencia: "3541", application: "Iluminação", number: 4, brand: "Fulguris", capacity: "20h / 150Ah", voltage: "12V", cca: "900A", reserve: "-", type: "Estacionária", weight: "44,0kg", status: "Almoxarifado Agrícola", notes: "" },
  // Frente 4003 – Vivência 3541 - AXIAGRO (2× Zetta 150Ah)
  { id: "axi-bat-4003-axi-1", front: "Frente 4003", vivencia: "3541", application: "AXIAGRO", number: 1, brand: "Zetta", capacity: "12VC20 – 150Ah", voltage: "12V", cca: "900A", reserve: "230 min", type: "Estacionária", weight: "39,5kg", status: "Almoxarifado Agrícola", notes: "" },
  { id: "axi-bat-4003-axi-2", front: "Frente 4003", vivencia: "3541", application: "AXIAGRO", number: 2, brand: "Zetta", capacity: "12VC20 – 150Ah", voltage: "12V", cca: "900A", reserve: "230 min", type: "Estacionária", weight: "39,5kg", status: "Almoxarifado Agrícola", notes: "" }
];

const AXIAGRO_BATTERY_STOCK_150_ID = "axiagro-stock-bat-estacionaria-150";
const AXIAGRO_BATTERY_STOCK_400_ID = "axiagro-stock-bat-estacionaria-400";

function isAxiagroBatteryStock(row) {
  return row && [AXIAGRO_BATTERY_STOCK_150_ID, AXIAGRO_BATTERY_STOCK_400_ID].includes(row.id);
}

function batteryBucketForRecord(bat) {
  return /400/i.test(`${bat?.capacity || ""} ${bat?.brand || ""}`) ? AXIAGRO_BATTERY_STOCK_400_ID : AXIAGRO_BATTERY_STOCK_150_ID;
}

function axiagroBatteryStatsForStock(stockId = null) {
  const list = stored(AXIAGRO_BATTERIES_KEY, []).filter(b => !stockId || batteryBucketForRecord(b) === stockId);
  const warehouse = list.filter(b => slug(b.status).includes("almox") || slug(b.status) === "disponivel").length;
  const installed = list.filter(b => slug(b.status).includes("instalad")).length;
  const maintenance = list.filter(b => slug(b.status).includes("manut")).length;
  const damaged = list.filter(b => slug(b.status).includes("danific") || slug(b.status).includes("descart")).length;
  return { total: list.length, warehouse, installed, maintenance, damaged };
}

function seedAxiagroBatteries() {
  const list = stored(AXIAGRO_BATTERIES_KEY, []);
  const deleted = new Set(stored(DELETED_AXIAGRO_BATTERIES_KEY, []));
  const existingIds = new Set(list.map(b => b.id));
  let added = 0;
  AXIAGRO_BATTERIES_SEED.forEach(item => {
    if (existingIds.has(item.id) || deleted.has(item.id)) return;
    list.push({ ...item, createdAt: AXIAGRO_BATTERIES_SEED_AT, updatedAt: AXIAGRO_BATTERIES_SEED_AT });
    existingIds.add(item.id);
    added++;
  });
  if (added > 0) save(AXIAGRO_BATTERIES_KEY, list);
  return added;
}

function syncAxiagroBatteryStockQuantities() {
  const stock = state.data?.modules?.axiagroEstoque || [];
  [AXIAGRO_BATTERY_STOCK_150_ID, AXIAGRO_BATTERY_STOCK_400_ID].forEach(stockId => {
    const item = stock.find(row => row.id === stockId);
    if (!item) return;
    const stats = axiagroBatteryStatsForStock(stockId);
    item.quantidade = stats.warehouse;
  });
}

function ensureAxiagroBatteryStock() {
  const stock = state.data?.modules?.axiagroEstoque || (state.data.modules.axiagroEstoque = []);
  if (!stock.some(row => row.id === AXIAGRO_BATTERY_STOCK_150_ID)) {
    stock.push({ id: AXIAGRO_BATTERY_STOCK_150_ID, equipamento: "Bateria Estacionária 150Ah (Vivência)", modelo: "12V · Fulguris / Tudor / Zetta", quantidade: 0, _sourceRow: "Sistema" });
  }
  if (!stock.some(row => row.id === AXIAGRO_BATTERY_STOCK_400_ID)) {
    stock.push({ id: AXIAGRO_BATTERY_STOCK_400_ID, equipamento: "Bateria Estacionária 400Ah (Vivência)", modelo: "12V · Max Power 400 A/H", quantidade: 0, _sourceRow: "Sistema" });
  }
  syncAxiagroBatteryStockQuantities();
}

function ensureAxiagroPhoneStock() {
  const stock = state.data.modules.axiagroEstoque || (state.data.modules.axiagroEstoque=[]);
  if (!stock.some(row=>slug(row.equipamento).includes("celular axiagro"))) stock.unshift({ id:"axiagro-stock-celular", equipamento:"Celular AXIAGRO", modelo:"Smartphone operacional", quantidade:0, _sourceRow:"Sistema" });
}

function migrateAxiagroControlsToStock() {
  const controls=state.data.modules.axiagroControle||[]; const stock=state.data.modules.axiagroEstoque||[]; const patches=stored(PATCH_KEY,{});
  const phone=stock.find(row=>slug(row.equipamento).includes("celular axiagro"));
  const support=stock.find(row=>slug(row.equipamento).includes("suportes carregadores"))||stock.find(row=>slug(row.equipamento).includes("suporte"));
  const targets=[]; if(support&&!patches[support.id]?.migratedFromControls)targets.push(support); if(phone&&!patches[phone.id]?.migratedFromControls)targets.push(phone);
  targets.forEach(item=>{item.quantidade=Math.max(Number(item.quantidade)||0,controls.length);patches[item.id]={...(patches[item.id]||{}),quantidade:item.quantidade,migratedFromControls:true};});
  if(targets.length)save(PATCH_KEY,patches); localStorage.setItem(AXIAGRO_STOCK_MIGRATION_KEY,"1"); localStorage.setItem(AXIAGRO_PHONE_SEED_KEY,"1");
}

function nav() {
  const groups = [...new Set(Object.values(MODULES).map(item => item.group).filter(Boolean))];
  $("#mainNav").innerHTML = groups.map(group => `
    <div class="nav-label">${group}</div>
    ${Object.entries(MODULES).filter(([, item]) => item.group === group).map(([key, item]) => `
      <button class="nav-item ${state.route === key ? "active" : ""}" data-route="${key}">
        <span class="nav-icon">${item.icon}</span><span>${item.label}</span>
      </button>`).join("")}
  `).join("");
}

function navigate(route) {
  const previousRoute=state.route;
  state.route = MODULES[route] ? route : "dashboard";
  state.page = 1; state.status = "Todos"; state.rawSheet = null; state.sortBy = ""; state.sortDir = "asc";
  if (previousRoute !== state.route) {
    state.documentFilter = "Todos";
    state.axiagroPhoneStockId = null;
    state.axiagroPhoneFilter = "Todos";
    state.axiagroPhoneModelFilter = "Todos";
    if (["caminhoesInfo","tacografos","gpsMonitoramento","axiagro","radios","curvaS"].includes(previousRoute) || ["caminhoesInfo","tacografos","gpsMonitoramento","axiagro","radios","curvaS"].includes(state.route)) state.query = "";
  }
  location.hash = state.route;
  nav(); render();
  $("#sidebar").classList.remove("open");
}

const POWERBI_EMBED_URL = "https://app.powerbi.com/view?r=eyJrIjoiNzUwNWYwNDYtNDczMi00MzgzLWFhY2ItYTE2MjljYTczNjRiIiwidCI6ImNmZTkyYjYxLTU1ZGEtNGMwYy04ODRmLWU4YWM2M2M4YTdiMiJ9";
const MAINTENANCE_MODULES = ["plantio", "caminhoesReforma", "carretasReforma", "colhedoras", "tratores", "transbordos", "vivencias", "cci"];
function allMaintenance() {
  return MAINTENANCE_MODULES.flatMap(module => (state.data.modules[module] || []).map(row => ({ ...row, _module: module })));
}

function powerBiActivityBadge(atividade) {
  if (!atividade) return `<span class="badge">—</span>`;
  const norm = slug(atividade);
  const cls = norm.includes("soja") ? "soja" : norm.includes("plantio") ? "plantio" : "safra";
  return `<span class="badge-activity ${cls}">${escapeHtml(atividade)}</span>`;
}

function curvaSRows() {
  const legacyByFleet = new Map();
  (state.data.modules.curvaS || []).forEach(item => {
    const key = String(item.frota || "").trim();
    if (key && !legacyByFleet.has(key)) legacyByFleet.set(key, item);
  });
  const pbiByFleet = state.powerBiForecasts?.byFleet || {};
  const today = new Date(); today.setHours(12, 0, 0, 0);
  return allMaintenance().map(row => {
    const fleetKey = String(row.frota || "").trim();
    const statusNorm = normalizeStatus(row);
    const legacy = statusNorm === "Concluído" && fleetKey ? legacyByFleet.get(fleetKey) : null;
    const pbiEntry = fleetKey ? pbiByFleet[fleetKey] : null;
    const pbiPrimary = pbiEntry?.lista?.[0] || null;
    const atividade = row.atividadePowerBi || pbiPrimary?.atividade || "";
    const previsaoEntrega = row.previsaoEntrega || pbiPrimary?.previsaoEntrega || (legacy ? (legacy.previsao || legacy.fimPlanejado || "") : "");
    const inicio = row.inicio || pbiPrimary?.inicioPlan || (legacy ? (legacy.inicioPlanejado || legacy.entrada || "") : "");
    const fim = row.fim || pbiPrimary?.fimPlan || (legacy ? (legacy.saida || "") : "");
    const diasPlan = row.dias || pbiPrimary?.diasPlan || "";
    const forecastDate = parseDate(previsaoEntrega || fim);
    const isLate = Boolean(forecastDate && statusNorm !== "Concluído" && forecastDate < today);
    const isSoon = Boolean(forecastDate && statusNorm !== "Concluído" && !isLate && Math.ceil((forecastDate - today) / 86400000) <= 7);
    return {
      id: row.id,
      module: row._module,
      moduleLabel: MODULES[row._module]?.label || row._module,
      frota: row.frota || "",
      identificacao: row.placa || row.equipamento || row.funcao || "",
      atividade,
      pbiLinked: Boolean(pbiPrimary),
      pbiHasNewerForecast: Boolean(pbiPrimary && !row.previsaoEntrega && pbiPrimary.previsaoEntrega),
      status: row.status || "",
      statusNorm,
      previsaoEntrega,
      inicio,
      fim,
      diasPlan,
      localizacao: row.localizacao || row.frente || "",
      pendencias: row.pendencias || pbiPrimary?.consideracoes || legacy?.consideracoes || "",
      hasForecast: Boolean(forecastDate),
      isLate,
      isSoon
    };
  });
}

async function applyPowerBiForecastsToSystem() {
  const pbiByFleet = state.powerBiForecasts?.byFleet || {};
  if (!Object.keys(pbiByFleet).length) return toast("Base de previsões do Power BI (Cambuí) não carregada.");
  const rows = curvaSRows().filter(r => r.pbiLinked && r.previsaoEntrega);
  const toApply = rows.filter(r => {
    const rec = findRecord(r.module, r.id);
    if (!rec) return false;
    return !rec.previsaoEntrega || !rec.inicio || !rec.fim || !rec.atividadePowerBi;
  });
  if (!toApply.length) return toast("Todas as frotas de Cambuí já estão com as previsões do Power BI aplicadas.");
  if (!confirm(`Aplicar as previsões do Power BI (Cambuí · Safra, Plantio e Soja) em ${toApply.length} frota(s) do sistema?\n\nAs datas que você já preencheu manualmente serão mantidas.`)) return;

  const patches = stored(PATCH_KEY, {});
  const additions = stored(NEW_KEY, {});
  let additionsChanged = false;
  let updatedCount = 0;

  toApply.forEach(row => {
    const rec = findRecord(row.module, row.id);
    const pbi = pbiByFleet[String(row.frota || "").trim()]?.lista?.[0];
    if (!rec || !pbi) return;
    const nextValues = {};
    if (!rec.previsaoEntrega && pbi.previsaoEntrega) nextValues.previsaoEntrega = pbi.previsaoEntrega;
    if (!rec.inicio && pbi.inicioPlan) nextValues.inicio = pbi.inicioPlan;
    if (!rec.fim && pbi.fimPlan) nextValues.fim = pbi.fimPlan;
    if (!rec.dias && pbi.diasPlan) nextValues.dias = String(pbi.diasPlan);
    if (pbi.atividade && rec.atividadePowerBi !== pbi.atividade) nextValues.atividadePowerBi = pbi.atividade;
    if (!Object.keys(nextValues).length) return;

    patches[row.id] = { ...(patches[row.id] || {}), ...nextValues };
    Object.assign(rec, nextValues);
    const added = (additions[row.module] || []).find(item => item.id === row.id);
    if (added) { Object.assign(added, nextValues, { updatedAt: new Date().toISOString() }); additionsChanged = true; }
    updatedCount += 1;
  });

  if (!updatedCount) return toast("Nenhuma atualização pendente.");
  save(PATCH_KEY, patches);
  if (additionsChanged) save(NEW_KEY, additions);
  audit("Atualização", "curvaS", { id: "powerbi-cambui-sync", frota: "Power BI · CAMBUÍ" }, `${updatedCount} frota(s) atualizadas com previsões do Power BI (Safra, Plantio e Soja)`);
  toast(`${updatedCount} frota(s) atualizadas com as previsões do Power BI (Cambuí) e sincronizadas com o Firebase.`, 4500);
  render();
}

function renderSCurveSvg(rows) {
  const dated = rows.map(row => ({ row, date: parseDate(row.previsaoEntrega || row.fim) })).filter(item => item.date);
  if (dated.length < 2) {
    return `<div class="empty-state"><strong>Preencha as previsões de entrega para montar a Curva S</strong>Clique em <b>Previsão</b> em qualquer frota abaixo para programar datas e visualizar a evolução planejada × realizada.</div>`;
  }
  const bucketMap = new Map();
  dated.forEach(({ row, date }) => {
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const label = date.toLocaleDateString("pt-BR", { month: "short", year: "2-digit" });
    const entry = bucketMap.get(key) || { key, label, planned: 0, actual: 0 };
    entry.planned += 1;
    if (row.statusNorm === "Concluído") entry.actual += 1;
    bucketMap.set(key, entry);
  });
  const periods = [...bucketMap.values()].sort((a, b) => a.key.localeCompare(b.key));
  let accPlanned = 0, accActual = 0;
  const points = periods.map(p => {
    accPlanned += p.planned;
    accActual += p.actual;
    return { ...p, accPlanned, accActual };
  });
  const totalBase = Math.max(accPlanned, 1);
  const W = 760, H = 200, padL = 42, padR = 18, padT = 18, padB = 30;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const xFor = i => padL + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const yFor = val => padT + innerH - (val / totalBase) * innerH;
  const plannedPath = points.map((p, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yFor(p.accPlanned).toFixed(1)}`).join(" ");
  const actualPath = points.map((p, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yFor(p.accActual).toFixed(1)}`).join(" ");
  const actualArea = `${actualPath} L${xFor(points.length - 1).toFixed(1)},${(padT + innerH).toFixed(1)} L${xFor(0).toFixed(1)},${(padT + innerH).toFixed(1)} Z`;
  const yTicks = [0, 0.25, 0.5, 0.75, 1];
  const maxLabels = Math.max(1, Math.floor(innerW / 58));
  const labelStep = Math.max(1, Math.ceil(points.length / maxLabels));
  return `<div class="scurve-chart-box">
    <div class="scurve-legend">
      <span><i class="planned"></i>Planejado acumulado (${accPlanned} frotas com previsão)</span>
      <span><i class="actual"></i>Realizado acumulado (${accActual} concluídas)</span>
    </div>
    <svg class="scurve-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico Curva S planejado versus realizado">
      ${yTicks.map(t => {
        const y = (padT + innerH - t * innerH).toFixed(1);
        const val = Math.round(t * totalBase);
        return `<line class="scurve-grid-line" x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"></line><text class="scurve-axis-label" x="${padL - 8}" y="${Number(y) + 3}" text-anchor="end">${val}</text>`;
      }).join("")}
      <path class="scurve-area-actual" d="${actualArea}"></path>
      <path class="scurve-line-planned" d="${plannedPath}"></path>
      <path class="scurve-line-actual" d="${actualPath}"></path>
      ${points.map((p, i) => {
        const x = xFor(i).toFixed(1);
        const yp = yFor(p.accPlanned).toFixed(1);
        const ya = yFor(p.accActual).toFixed(1);
        const showLabel = i % labelStep === 0 || i === points.length - 1;
        return `<circle class="scurve-point-planned" cx="${x}" cy="${yp}" r="3.6"><title>${escapeHtml(p.label)} · Planejado acumulado: ${p.accPlanned}</title></circle>
          <circle class="scurve-point-actual" cx="${x}" cy="${ya}" r="3.6"><title>${escapeHtml(p.label)} · Realizado acumulado: ${p.accActual}</title></circle>
          ${showLabel ? `<text class="scurve-axis-label" x="${x}" y="${H - 8}" text-anchor="middle">${escapeHtml(p.label)}</text>` : ""}`;
      }).join("")}
    </svg>
  </div>`;
}

function renderCurvaS() {
  const all = curvaSRows();
  const pbiMeta = state.powerBiForecasts;
  const pbiMatched = all.filter(r => r.pbiLinked).length;
  const pbiPendingSave = all.filter(r => r.pbiHasNewerForecast).length;
  const withForecast = all.filter(r => r.hasForecast).length;
  const withoutForecast = all.length - withForecast;
  const doneCount = all.filter(r => r.statusNorm === "Concluído").length;
  const lateCount = all.filter(r => r.isLate).length;
  const donePct = all.length ? Math.round((doneCount / all.length) * 100) : 0;
  const isPowerBiTab = state.curvaSTab === "powerbi";

  const activityCounts = { "1. SOJA": 0, "2. PLANTIO": 0, "SAFRA": 0 };
  all.forEach(r => { if (r.atividade in activityCounts) activityCounts[r.atividade]++; });

  const query = slug(state.query);
  const activityScoped = all.filter(row => {
    if (state.curvaSModule !== "Todos" && row.module !== state.curvaSModule) return false;
    if (state.curvaSActivity !== "Todas" && row.atividade !== state.curvaSActivity) return false;
    return true;
  });
  const filtered = activityScoped.filter(row => {
    if (state.curvaSFilter === "Sem previsão" && row.hasForecast) return false;
    if (state.curvaSFilter === "Com previsão" && !row.hasForecast) return false;
    if (state.curvaSFilter === "Atrasadas" && !row.isLate) return false;
    if (state.curvaSFilter === "Em andamento" && row.statusNorm !== "Em andamento") return false;
    if (state.curvaSFilter === "Concluídas" && row.statusNorm !== "Concluído") return false;
    if (!query) return true;
    return slug(`${row.frota} ${row.identificacao} ${row.moduleLabel} ${row.atividade} ${row.status} ${row.localizacao} ${row.pendencias}`).includes(query);
  });

  const pageSize = Number(state.pageSize) || 25;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  if (state.page > pages) state.page = pages;
  const visible = filtered.slice((state.page - 1) * pageSize, state.page * pageSize);

  const moduleCounts = new Map();
  all.forEach(r => moduleCounts.set(r.module, (moduleCounts.get(r.module) || 0) + 1));
  const pbiSyncedLabel = pbiMeta?.syncedAt ? new Date(pbiMeta.syncedAt).toLocaleString("pt-BR") : "não sincronizado";

  const tabBody = isPowerBiTab
    ? `<div class="pbi-banner"><div><strong>Painel Power BI · Vale do Verdão Entressafra 2026/2027 (Unidade CAMBUÍ)</strong><small>Última extração de previsões: ${escapeHtml(pbiSyncedLabel)} · ${pbiMatched} frotas vinculadas ao sistema (Safra: ${activityCounts["SAFRA"]} · Plantio: ${activityCounts["2. PLANTIO"]} · Soja: ${activityCounts["1. SOJA"]})</small></div><div class="radio-inline-actions">${pbiMatched ? `<button type="button" class="secondary-button" data-curvas-apply-pbi>↻ Gravar previsões nas páginas</button>` : ""}<a class="primary-button" href="${POWERBI_EMBED_URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Abrir em nova aba ↗</a></div></div><div class="pbi-embed-wrap"><iframe class="pbi-embed-frame" src="${POWERBI_EMBED_URL}" title="Power BI Entressafra 2026/2027" allowfullscreen="true"></iframe></div>`
    : `${pbiMeta ? `<div class="pbi-banner"><div><strong>Previsões Power BI · Unidade CAMBUÍ integradas</strong><small>Atualizado em ${escapeHtml(pbiSyncedLabel)} · ${pbiMatched} frotas encontradas (Safra: ${activityCounts["SAFRA"]} · Plantio: ${activityCounts["2. PLANTIO"]} · Soja: ${activityCounts["1. SOJA"]})${pbiPendingSave ? ` · ${pbiPendingSave} prontas para gravar nas páginas acima` : ""}</small></div><button type="button" class="primary-button" data-curvas-apply-pbi>↻ Gravar previsões do Power BI nas frotas</button></div>` : ""}
      <div class="panel-header">
        <div><h3>Curva S · Planejado (Previsão) × Realizado${state.curvaSActivity !== "Todas" ? ` · ${escapeHtml(state.curvaSActivity)}` : ""}</h3><p>Atualizada automaticamente com as previsões de Cambuí (Safra, Plantio e Soja) e edições feitas nas páginas acima.</p></div>
        <span class="badge">${activityScoped.filter(r => r.hasForecast).length} de ${activityScoped.length} programadas</span>
      </div>
      ${renderSCurveSvg(activityScoped)}
      <div class="toolbar">
        <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, atividade, página ou pendência..."></label>
        <label class="field-inline"><span>Página</span><select data-curvas-module><option value="Todos">Todas as páginas (${all.length})</option>${MAINTENANCE_MODULES.map(m => `<option value="${m}" ${state.curvaSModule === m ? "selected" : ""}>${escapeHtml(MODULES[m].label)} (${moduleCounts.get(m) || 0})</option>`).join("")}</select></label>
        <div class="axiagro-filters">${["Todas", "1. SOJA", "2. PLANTIO", "SAFRA"].map(act => `<button class="filter-chip ${state.curvaSActivity === act ? "active" : ""}" data-curvas-activity="${escapeHtml(act)}">${act === "Todas" ? "Todas atividades" : `${escapeHtml(act)} (${activityCounts[act] || 0})`}</button>`).join("")}</div>
      </div>
      <div class="toolbar" style="padding-top:0">
        <div class="axiagro-filters">${["Todos", "Com previsão", "Sem previsão", "Atrasadas", "Em andamento", "Concluídas"].map(v => `<button class="filter-chip ${state.curvaSFilter === v ? "active" : ""}" data-curvas-filter="${escapeHtml(v)}">${escapeHtml(v)}</button>`).join("")}</div>
        <span class="spacer"></span>
        <span class="badge">${filtered.length} frotas</span>
      </div>
      <div class="table-wrap"><table><thead><tr><th>Frota</th><th>Página de origem</th><th>Atividade (PBI)</th><th>Situação</th><th>Previsão (Fim)</th><th>Início</th><th>Dias</th><th>Localização</th><th>Pendências</th><th>Ação</th></tr></thead><tbody>
        ${visible.length ? visible.map(row => {
          const forecastCell = row.previsaoEntrega
            ? `<span class="badge ${row.isLate ? "danger" : row.isSoon ? "pending" : "done"}">${formatValue(row.previsaoEntrega, "previsaoEntrega")}</span>`
            : `<span class="badge">Sem previsão</span>`;
          return `<tr><td><strong>${escapeHtml(row.frota || "—")}</strong>${row.identificacao ? `<small class="table-subline">${escapeHtml(row.identificacao)}</small>` : ""}</td><td><button type="button" class="stock-quick-btn" data-route="${escapeHtml(row.module)}" title="Ir para ${escapeHtml(row.moduleLabel)}">${escapeHtml(row.moduleLabel)}</button></td><td>${powerBiActivityBadge(row.atividade)}</td><td>${badge(row.status || row.statusNorm)}</td><td>${forecastCell}</td><td>${formatValue(row.inicio, "inicio")}</td><td>${row.diasPlan !== "" && row.diasPlan !== undefined ? `${escapeHtml(row.diasPlan)}d` : "—"}</td><td>${escapeHtml(row.localizacao || "—")}</td><td><span class="cell-truncate" title="${escapeHtml(row.pendencias)}">${escapeHtml(row.pendencias || "—")}</span></td><td><button type="button" class="stock-quick-btn primary" data-curvas-edit="${escapeHtml(row.module)}|${escapeHtml(row.id)}">✎ Previsão</button></td></tr>`;
        }).join("") : `<tr><td colspan="10"><div class="empty-state"><strong>Nenhuma frota encontrada</strong>Ajuste os filtros de atividade, página ou busca.</div></td></tr>`}
      </tbody></table></div>
      <div class="table-footer"><span>Exibindo ${filtered.length ? (state.page - 1) * pageSize + 1 : 0}–${Math.min(state.page * pageSize, filtered.length)} de ${filtered.length}</span><div class="pagination"><select data-page-size>${[25, 50, 100].map(size => `<option value="${size}" ${pageSize === size ? "selected" : ""}>${size}/pág</option>`).join("")}</select><button data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>‹</button><span class="badge">${state.page} / ${pages}</span><button data-page="${state.page + 1}" ${state.page >= pages ? "disabled" : ""}>›</button></div></div>`;

  return `${pageHeading(MODULES.curvaS.title, MODULES.curvaS.description)}
    <div class="metrics">
      <article class="metric"><span class="label">Frotas monitoradas</span><strong>${all.length}</strong><small>${pbiMatched} vinculadas ao Power BI (Cambuí)</small></article>
      <article class="metric"><span class="label">Com previsão definida</span><strong>${withForecast}</strong><small>${withoutForecast} ainda sem data de previsão</small></article>
      <article class="metric"><span class="label">Concluídas (Realizado)</span><strong>${doneCount}</strong><small>${donePct}% do cronograma geral</small></article>
      <article class="metric ${lateCount ? "danger" : ""}"><span class="label">Previsões atrasadas</span><strong>${lateCount}</strong><small>com data vencida e não concluídas</small></article>
    </div>
    <section class="panel axiagro-panel">
      <div class="subnav">
        <button class="${!isPowerBiTab ? "active" : ""}" data-curvas-tab="programacao"><span>⌇</span><div><strong>Programação e previsões (Cambuí)</strong><small>Safra (${activityCounts["SAFRA"]}) · Plantio (${activityCounts["2. PLANTIO"]}) · Soja (${activityCounts["1. SOJA"]})</small></div></button>
        <button class="${isPowerBiTab ? "active" : ""}" data-curvas-tab="powerbi"><span>◫</span><div><strong>Painel Power BI (ao vivo)</strong><small>Relatório oficial Vale do Verdão 2026/2027</small></div></button>
      </div>
      ${tabBody}
    </section>`;
}

function openCurvaSDialog(module, id) {
  const row = curvaSRows().find(item => item.module === module && item.id === id);
  if (!row) return;
  const form = $("#curvaSForm");
  form.reset();
  form.dataset.module = module;
  form.dataset.recordId = id;
  const toDateInput = value => {
    const d = parseDate(value);
    return d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` : "";
  };
  $("#curvaSFleet").value = row.frota || "";
  $("#curvaSCategory").value = row.moduleLabel || module;
  const statusSelect = $("#curvaSStatus");
  const currentStatus = row.status || "PENDENTE";
  const statusOptions = [...new Set([currentStatus, "PENDENTE", "EM ANDAMENTO", "AG. MANUTENÇÃO", "FEITO", "FEITO (C/ Pend)"])].filter(Boolean);
  statusSelect.innerHTML = statusOptions.map(v => `<option value="${escapeHtml(v)}" ${v === currentStatus ? "selected" : ""}>${escapeHtml(v)}</option>`).join("");
  $("#curvaSForecast").value = toDateInput(row.previsaoEntrega);
  $("#curvaSStart").value = toDateInput(row.inicio);
  $("#curvaSEnd").value = toDateInput(row.fim);
  $("#curvaSLocation").value = row.localizacao || "";
  $("#curvaSPendings").value = row.pendencias || "";
  $("#curvaSDialogTitle").textContent = `Previsão · Frota ${row.frota || ""}`;
  $("#curvaSDialog").showModal();
}

function saveCurvaS(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const module = form.dataset.module;
  const id = form.dataset.recordId;
  const record = findRecord(module, id);
  if (!record) return toast("Registro original da frota não encontrado.");
  const raw = Object.fromEntries(new FormData(form).entries());
  const values = {
    status: raw.status || record.status || "",
    statusNormalizado: normalizeStatus({ status: raw.status }),
    previsaoEntrega: raw.previsaoEntrega || "",
    inicio: raw.inicio || "",
    fim: raw.fim || "",
    localizacao: String(raw.localizacao || "").trim(),
    pendencias: String(raw.pendencias || "").trim()
  };
  const startDate = parseDate(values.inicio);
  const endDate = parseDate(values.fim);
  if (startDate && endDate && endDate >= startDate) {
    values.dias = String(Math.round((endDate - startDate) / 86400000));
  }
  const trackedFields = ["status", "previsaoEntrega", "inicio", "fim", "localizacao", "pendencias"];
  const changes = trackedFields
    .filter(field => String(record[field] ?? "") !== String(values[field] ?? ""))
    .map(field => ({ field, before: String(record[field] ?? ""), after: String(values[field] ?? "") }));

  const patches = stored(PATCH_KEY, {});
  patches[id] = { ...(patches[id] || {}), ...values };
  save(PATCH_KEY, patches);
  const additions = stored(NEW_KEY, {});
  const addedRow = (additions[module] || []).find(item => item.id === id);
  if (addedRow) { Object.assign(addedRow, values, { updatedAt: new Date().toISOString() }); save(NEW_KEY, additions); }
  Object.assign(record, values);

  audit(
    "Edição",
    module,
    record,
    changes.length ? `Atualizado via Curva S (${changes.map(c => LABELS[c.field] || c.field).join(", ")})` : "Programação conferida via Curva S",
    changes
  );
  $("#curvaSDialog").close();
  toast(`Frota ${record.frota || ""} atualizada na Curva S e em ${MODULES[module]?.label || module}.`);
  render();
}

function normalizeStatus(record) {
  const text = slug(record.statusNormalizado || record.status);
  if (text.includes("conclu") || text.includes("feito") || text === "ok") return "Concluído";
  if (text.includes("andamento") || text.includes("manutencao")) return "Em andamento";
  if (text.includes("pend") || text.includes("aguard")) return "Pendente";
  return "Não informado";
}

function badge(value, field = "") {
  const text = String(value || "Não informado");
  const norm = slug(text);
  let klass = "";
  if (norm.includes("no controle") || norm.includes("nao encontrado")) klass = "danger";
  else if (norm.includes("feito") || norm.includes("conclu") || norm === "ok" || norm === "sim" || norm === "realizado" || norm === "ativo" || norm === "campo" || norm === "controle") klass = "done";
  else if (norm.includes("andamento") || norm.includes("manutencao")) klass = "progress";
  else if (norm.includes("pend") || norm.includes("aguard") || norm === "nao" || norm.includes("verificar")) klass = "pending";
  else if (norm.includes("venc") || norm.includes("danific") || norm.includes("quebrado") || norm.includes("acidente")) klass = "danger";
  return `<span class="badge ${klass}">${escapeHtml(text)}</span>`;
}

function formatValue(value, field) {
  if (isBlank(value)) return '<span style="color:#a4afab">—</span>';
  if (/data|inicio|fim|previsao|vencimento|entrada|saida/i.test(field) && /^\d{4}-\d{2}-\d{2}/.test(String(value))) {
    const [year, month, day] = String(value).slice(0, 10).split("-");
    return `${day}/${month}/${year}`;
  }
  if (/status|radio|antt|tacografo|crlv|limpeza|lacre|faixa|pintura|adesivo/i.test(field)) return badge(value, field);
  return escapeHtml(value);
}

function pageHeading(title, description, actions = true) {
  const extraAction = state.route === "plantio" ? `<button class="primary-button" data-action="copy-plantio-whats">📋 Copiar frotas p/ WhatsApp</button>` : "";
  return `<div class="page-heading">
    <div><span class="eyebrow">Controle EntreSafra</span><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div>
    ${actions ? `<div class="heading-actions">${extraAction}<button class="secondary-button" data-action="print">Imprimir</button><button class="secondary-button" data-action="export-csv">Exportar CSV</button></div>` : ""}
  </div>`;
}

const PLANTIO_2027_GROUPS = [
  { key: "Plantadora", label: "Plantadora", target: 3, defaultEquipamento: "PLANTADORA" },
  { key: "Distribuidora", label: "Distribuidora", target: 5, defaultEquipamento: "DISTRIBUIDORA" },
  { key: "Tortão", label: "Tortão", target: 3, defaultEquipamento: "SULCADOR TORTÃO" },
  { key: "Colhedora", label: "Colhedora", target: 5, defaultEquipamento: "COLHEDORA" },
  { key: "Trator Transbordo", label: "Trator Transbordo", target: 14, defaultEquipamento: "TRATOR TRANSBORDO" },
  { key: "Caminhão Transbordo", label: "Caminhão Transbordo", target: 6, defaultEquipamento: "CAMINHÃO TRANSBORDO" },
  { key: "Vivências", label: "Vivências", target: 3, defaultEquipamento: "ÁREA DE VIVÊNCIA" }
];

function plantio2027ClassFor(row) {
  const eq = slug(row?.equipamento || "").replace(/\s+/g, " ").trim();
  if (!eq) return null;
  if (eq === "plantadora") return "Plantadora";
  if (eq === "distruidora" || eq === "distribuidora") return "Distribuidora";
  if (eq === "sulcador tortao" || eq === "tortao") return "Tortão";
  if (eq === "colhedora") return "Colhedora";
  if (eq === "trator transbordo") return "Trator Transbordo";
  if (eq === "caminhao transbordo") return "Caminhão Transbordo";
  if (eq.includes("vivencia")) return "Vivências";
  return null;
}

function plantioWhatsStatusIcon(row) {
  const norm = normalizeStatus(row);
  if (norm === "Concluído") return "✅";
  if (norm === "Em andamento") return "🟡";
  if (norm === "Pendente") return "🔴";
  return "⚪";
}

function buildPlantioWhatsAppText(rows = [], mode = null) {
  const activeMode = mode || state.plantioTab || "plantio2027";
  const filterParts = [];
  if (state.status && state.status !== "Todos") filterParts.push(`Situação: ${state.status}`);
  if (state.query && state.query.trim()) filterParts.push(`Busca: "${state.query.trim()}"`);
  const hasFilter = filterParts.length > 0;

  const formatRowLine = row => {
    const fleet = String(row.frota ?? "").trim() || "Sem frota";
    const frontRaw = String(row.frente ?? "").trim();
    const frontLabel = frontRaw ? (/^\d+$/.test(frontRaw) ? `Frente ${frontRaw}` : frontRaw) : "";
    const statusText = String(row.status ?? "").trim() || normalizeStatus(row);
    const pendRaw = String(row.pendencias ?? "").trim().replace(/\s+/g, " ");
    const pendClean = pendRaw && !["ok", "-", "—"].includes(slug(pendRaw))
      ? (pendRaw.length > 110 ? `${pendRaw.slice(0, 107)}…` : pendRaw)
      : "";
    const icon = plantioWhatsStatusIcon(row);
    return `• ${fleet}${frontLabel ? ` (${frontLabel})` : ""} — ${icon} ${statusText}${pendClean ? ` | ${pendClean}` : ""}`;
  };

  if (activeMode === "plantio2027") {
    const targetGroups = state.plantioClass && state.plantioClass !== "Todas"
      ? PLANTIO_2027_GROUPS.filter(g => g.key === state.plantioClass)
      : PLANTIO_2027_GROUPS;
    const grouped = targetGroups.map(g => ({
      ...g,
      items: rows.filter(r => plantio2027ClassFor(r) === g.key)
    }));
    const allMatched = grouped.flatMap(g => g.items);
    const totalTarget = targetGroups.reduce((s, g) => s + g.target, 0);
    const done = allMatched.filter(r => normalizeStatus(r) === "Concluído").length;
    const inProg = allMatched.filter(r => normalizeStatus(r) === "Em andamento").length;
    const pend = allMatched.filter(r => normalizeStatus(r) === "Pendente").length;
    const other = allMatched.length - done - inProg - pend;

    const lines = [
      "*PLANTIO 2027 — ANDAMENTO DA MANUTENÇÃO*",
      `Frotas: ${allMatched.length}/${totalTarget} cadastradas | ✅ ${done} concluídos | 🟡 ${inProg} em andamento${pend ? ` | 🔴 ${pend} pendentes` : ""}${other ? ` | ⚪ ${other} outros` : ""}${hasFilter ? ` · ${filterParts.join(" · ")}` : ""}`
    ];

    grouped.forEach((g, idx) => {
      const gDone = g.items.filter(r => normalizeStatus(r) === "Concluído").length;
      lines.push("", `*${idx + 1}. ${g.label.toUpperCase()} (${g.items.length}/${g.target} · ${gDone} concluído${gDone === 1 ? "" : "s"})*`);
      g.items.forEach(row => lines.push(formatRowLine(row)));
      const missing = Math.max(0, g.target - g.items.length);
      if (missing > 0 && !hasFilter) {
        lines.push(`• _+${missing} vaga${missing === 1 ? "" : "s"} a definir frota_`);
      }
    });
    return { text: lines.join("\n"), total: allMatched.length, classes: grouped.length };
  }

  const groups = new Map();
  rows.forEach(row => {
    const cls = String(row.equipamento || "SEM CLASSE").trim().replace(/\s+/g, " ");
    if (!groups.has(cls)) groups.set(cls, []);
    groups.get(cls).push(row);
  });
  const done = rows.filter(r => normalizeStatus(r) === "Concluído").length;
  const inProg = rows.filter(r => normalizeStatus(r) === "Em andamento").length;
  const lines = [
    "*EQUIPAMENTOS DE PLANTIO — ANDAMENTO DA MANUTENÇÃO*",
    `Total: ${rows.length} equipamento${rows.length === 1 ? "" : "s"} (${groups.size} classe${groups.size === 1 ? "" : "s"}) | ✅ ${done} concluídos | 🟡 ${inProg} em andamento${hasFilter ? ` · ${filterParts.join(" · ")}` : ""}`
  ];
  groups.forEach((items, cls) => {
    const gDone = items.filter(r => normalizeStatus(r) === "Concluído").length;
    lines.push("", `*${cls} (${items.length} · ${gDone} concluído${gDone === 1 ? "" : "s"})*`);
    items.forEach(row => lines.push(formatRowLine(row)));
  });
  return { text: lines.join("\n"), total: rows.length, classes: groups.size };
}

async function copyPlantioFleetsForWhatsApp() {
  const rows = filteredRows("plantio");
  const { text, total, classes } = buildPlantioWhatsAppText(rows, state.plantioTab);
  if (!total && state.plantioTab !== "plantio2027") return toast("Nenhuma frota encontrada em Equipamentos de plantio para copiar.");
  let copied = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch {}
  if (!copied) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand("copy");
      ta.remove();
    } catch {}
  }
  if (copied) toast(`Plantio 2027 (${total} frotas em ${classes} classes com andamento) copiado! Só colar no WhatsApp.`, 3800);
  else toast("Não foi possível copiar automaticamente. Verifique as permissões do navegador.");
}

function updatePlantioQuickStatus(rowId, nextStatus) {
  const row = findRecord("plantio", rowId);
  if (!row) return;
  const prevStatus = String(row.status ?? "");
  if (prevStatus === nextStatus) return;
  const norm = normalizeStatus({ status: nextStatus });
  const patches = stored(PATCH_KEY, {});
  patches[rowId] = { ...(patches[rowId] || {}), status: nextStatus, statusNormalizado: norm };
  save(PATCH_KEY, patches);
  const additions = stored(NEW_KEY, {});
  const addedRow = (additions.plantio || []).find(item => item.id === rowId);
  if (addedRow) {
    Object.assign(addedRow, { status: nextStatus, statusNormalizado: norm, updatedAt: new Date().toISOString() });
    save(NEW_KEY, additions);
  }
  row.status = nextStatus;
  row.statusNormalizado = norm;
  audit("Edição", "plantio", row, `Situação alterada: ${prevStatus || "vazio"} → ${nextStatus}`, [{ field: "status", before: prevStatus, after: nextStatus }]);
  toast(`Frota ${row.frota || "—"} atualizada para "${nextStatus}".`);
  render();
}

function renderDashboard() {
  const rows = allMaintenance();
  const status = { "Concluído": 0, "Em andamento": 0, "Pendente": 0, "Não informado": 0 };
  rows.forEach(row => status[normalizeStatus(row)]++);
  const withPendencies = rows.filter(row => !isBlank(row.pendencias) && !["ok", "-", " "].includes(slug(row.pendencias))).length;
  const infoTrucks = state.data.modules.caminhoesInfo;
  const expired = infoTrucks.filter(row => slug(row.vencimento).includes("vencido") || slug(row.vencimento).includes("verificar")).length;
  const total = rows.length || 1;
  const completion = Math.round(status["Concluído"] / total * 100);
  const categoryKeys = ["caminhoesReforma", "carretasReforma", "colhedoras", "tratores", "transbordos", "vivencias", "cci"];
  const categories = categoryKeys.map(key => {
    const list = state.data.modules[key];
    return { key, total: list.length, done: list.filter(row => normalizeStatus(row) === "Concluído").length };
  });
  const alerts = rows.filter(row => normalizeStatus(row) !== "Concluído" && !isBlank(row.pendencias)).slice(0, 6);
  const bars = Object.entries(status).filter(([name]) => name !== "Não informado").map(([name, count]) => {
    const cls = name === "Pendente" ? "amber" : name === "Em andamento" ? "" : "";
    return `<div class="status-row"><span>${name}</span><div class="bar ${cls}"><span style="width:${Math.round(count / total * 100)}%"></span></div><strong>${count}</strong></div>`;
  }).join("");

  return `${pageHeading("Gestão da manutenção", "Visão consolidada da entressafra: progresso das reformas, pendências críticas, documentação e ativos operacionais.", false)}
    <div class="metrics">
      <article class="metric"><span class="label">Equipamentos acompanhados</span><strong>${rows.length}</strong><small>${state.data.meta.sheetCount} abas importadas</small></article>
      <article class="metric"><span class="label">Reformas concluídas</span><strong>${status["Concluído"]}</strong><small>${completion}% do total monitorado</small></article>
      <article class="metric warning"><span class="label">Em andamento</span><strong>${status["Em andamento"]}</strong><small>${withPendencies} registros com observações</small></article>
      <article class="metric danger"><span class="label">Documentos a verificar</span><strong>${expired}</strong><small>vencidos ou marcados para revisão</small></article>
    </div>
    <div class="dashboard-grid">
      <div class="stack">
        <section class="panel"><div class="panel-header"><div><h3>Progresso das reformas</h3><p>Consolidado dos módulos de manutenção</p></div><span class="badge done">${completion}% concluído</span></div><div class="panel-body status-bars">${bars}</div></section>
        <section class="panel"><div class="panel-header"><div><h3>Resultado por categoria</h3><p>Equipamentos concluídos sobre o total cadastrado</p></div></div><div class="panel-body category-list">
          ${categories.map(item => `<button class="category-item" data-route="${item.key}" style="width:100%;border:0;background:none;text-align:left;cursor:pointer"><strong>${MODULES[item.key].label}</strong><span>${item.done}/${item.total}</span><span>${item.total ? Math.round(item.done / item.total * 100) : 0}%</span></button>`).join("")}
        </div></section>
      </div>
      <div class="stack">
        <section class="panel"><div class="panel-header"><div><h3>Pendências recentes</h3><p>Itens que pedem acompanhamento</p></div></div><div class="panel-body alert-list">
          ${alerts.length ? alerts.map(item => `<button class="alert ${normalizeStatus(item) === "Pendente" ? "red" : ""}" data-open="${item._module}|${item.id}" style="border-top:0;border-right:0;border-bottom:0;text-align:left;width:100%;cursor:pointer"><strong>Frota ${escapeHtml(item.frota || "não informada")} · ${MODULES[item._module].label}</strong><span>${escapeHtml(item.pendencias)}</span></button>`).join("") : "<div class='empty-state'><strong>Nenhuma pendência registrada</strong></div>"}
        </div></section>
        <section class="panel"><div class="panel-header"><div><h3>Base importada</h3><p>${escapeHtml(state.data.meta.sourceFile)}</p></div></div><div class="panel-body"><div class="category-list"><div class="category-item"><strong>Abas de origem</strong><span></span><span>${state.data.meta.sheetCount}</span></div><div class="category-item"><strong>Rádios cadastrados</strong><span></span><span>${state.data.modules.radios.length}</span></div><div class="category-item"><strong>Implementos rodoviários</strong><span></span><span>${state.data.modules.carretasReforma.length}</span></div></div></div></section>
      </div>
    </div>`;
}

function parseDate(value) {
  if (!value) return null;
  const text = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(text)) return new Date(`${text.slice(0, 10)}T12:00:00`);
  const match = text.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  return match ? new Date(`${match[3]}-${match[2].padStart(2,"0")}-${match[1].padStart(2,"0")}T12:00:00`) : null;
}

function maintenanceCategories() {
  return ["caminhoesReforma", "carretasReforma", "colhedoras", "tratores", "transbordos", "vivencias", "cci"].map(key => {
    const rows = state.data.modules[key];
    const done = rows.filter(row => normalizeStatus(row) === "Concluído").length;
    const progress = rows.filter(row => normalizeStatus(row) === "Em andamento").length;
    const pending = rows.filter(row => normalizeStatus(row) === "Pendente").length;
    return { key, label: MODULES[key].label, total: rows.length, done, progress, pending, rate: rows.length ? Math.round(done / rows.length * 100) : 0 };
  });
}

function renderAnalytics() {
  const categories = maintenanceCategories();
  const total = categories.reduce((sum, item) => sum + item.total, 0);
  const done = categories.reduce((sum, item) => sum + item.done, 0);
  const progress = categories.reduce((sum, item) => sum + item.progress, 0);
  const best = [...categories].sort((a,b) => b.rate - a.rate)[0];
  const curve = state.data.modules.curvaS;
  const planned = curve.reduce((sum,row) => sum + (Number(row.planejado) || 0), 0);
  const realized = curve.reduce((sum,row) => sum + (Number(row.realizado) || 0), 0);
  const maxTotal = Math.max(...categories.map(item => item.total), 1);
  return `${pageHeading(MODULES.analytics.title, MODULES.analytics.description, false)}
    <div class="metrics">
      <article class="metric"><span class="label">Avanço consolidado</span><strong>${total ? Math.round(done/total*100) : 0}%</strong><small>${done} de ${total} reformas concluídas</small></article>
      <article class="metric"><span class="label">Melhor desempenho</span><strong style="font-size:20px">${best.label}</strong><small>${best.rate}% concluído</small></article>
      <article class="metric warning"><span class="label">Em execução</span><strong>${progress}</strong><small>equipamentos em andamento</small></article>
      <article class="metric"><span class="label">Curva S realizada</span><strong>${planned ? Math.round(realized/planned*100) : 0}%</strong><small>${realized} realizados de ${planned} planejados</small></article>
    </div>
    <div class="analytics-grid">
      <section class="panel"><div class="panel-header"><div><h3>Desempenho por categoria</h3><p>Comparativo entre concluído, em andamento e pendente</p></div></div><div class="panel-body chart-area">
        ${categories.map(item => `<button class="chart-row" data-route="${item.key}"><span>${item.label}</span><div class="stacked-bar" title="${item.done} concluídos, ${item.progress} em andamento, ${item.pending} pendentes"><i class="done" style="width:${item.total ? item.done/item.total*100 : 0}%"></i><i class="progress" style="width:${item.total ? item.progress/item.total*100 : 0}%"></i><i class="pending" style="width:${item.total ? item.pending/item.total*100 : 0}%"></i></div><strong>${item.rate}%</strong></button>`).join("")}
        <div class="chart-legend"><span><i class="done"></i>Concluído</span><span><i class="progress"></i>Em andamento</span><span><i class="pending"></i>Pendente</span></div>
      </div></section>
      <section class="panel"><div class="panel-header"><div><h3>Volume da frota</h3><p>Quantidade acompanhada em cada reforma</p></div></div><div class="panel-body vertical-chart">
        ${categories.map(item => `<button data-route="${item.key}" title="${item.label}: ${item.total}"><strong>${item.total}</strong><span style="height:${Math.max(8,item.total/maxTotal*170)}px"></span><small>${item.label.replace("Reforma de ","").replace("Caminhões ","CCI ")}</small></button>`).join("")}
      </div></section>
    </div>
    <section class="panel insight-panel"><div class="panel-header"><div><h3>Leitura executiva</h3><p>Pontos calculados automaticamente a partir da base atual</p></div></div><div class="insights">
      ${categories.sort((a,b)=>a.rate-b.rate).slice(0,3).map((item,index)=>`<article><span class="insight-rank">0${index+1}</span><div><strong>${item.label}</strong><p>${item.pending} pendentes e ${item.progress} em andamento. Avanço atual de ${item.rate}%.</p></div><button class="secondary-button" data-route="${item.key}">Abrir</button></article>`).join("")}
    </div></section>`;
}

function deadlineItems() {
  const today = new Date(); today.setHours(12,0,0,0);
  const items = [];
  allMaintenance().forEach(row => {
    const date = parseDate(row.fim || row.previsaoEntrega || row.previsao);
    if (!date || normalizeStatus(row) === "Concluído") return;
    const days = Math.ceil((date - today) / 86400000);
    items.push({ ...row, date, days, kind: "Reforma", module: row._module });
  });
  state.data.modules.caminhoesInfo.forEach(row => {
    const date = parseDate(row.vencimento);
    const explicit = slug(row.vencimento).includes("vencido") || slug(row.vencimento).includes("verificar");
    if (!date && !explicit) return;
    const days = date ? Math.ceil((date - today) / 86400000) : -1;
    if (days <= 90) items.push({ ...row, date, days, kind: "Tacógrafo", module: "caminhoesInfo" });
  });
  return items.sort((a,b) => a.days - b.days);
}

function renderDeadlines() {
  const items = deadlineItems();
  const late = items.filter(item => item.days < 0).length;
  const critical = items.filter(item => item.days >= 0 && item.days <= 7).length;
  const upcoming = items.filter(item => item.days > 7 && item.days <= 30).length;
  return `${pageHeading(MODULES.deadlines.title, MODULES.deadlines.description, false)}
    <div class="metrics compact-metrics"><article class="metric danger"><span class="label">Atrasados ou vencidos</span><strong>${late}</strong><small>ação imediata recomendada</small></article><article class="metric warning"><span class="label">Próximos 7 dias</span><strong>${critical}</strong><small>itens críticos</small></article><article class="metric"><span class="label">Próximos 30 dias</span><strong>${upcoming}</strong><small>programar atendimento</small></article><article class="metric"><span class="label">Total monitorado</span><strong>${items.length}</strong><small>prazos ativos</small></article></div>
    <section class="panel"><div class="panel-header"><div><h3>Linha do tempo de atenção</h3><p>Ordenada pelos itens mais urgentes</p></div><span class="badge danger">${late} atrasados</span></div><div class="deadline-list">
      ${items.length ? items.map(item => `<button class="deadline-item ${item.days < 0 ? "late" : item.days <= 7 ? "critical" : ""}" data-open="${item.module}|${item.id}"><span class="deadline-date"><strong>${item.date ? item.date.toLocaleDateString("pt-BR",{day:"2-digit",month:"short"}) : "Revisar"}</strong><small>${item.days < 0 ? `${Math.abs(item.days)}d atraso` : item.days === 0 ? "Hoje" : `${item.days} dias`}</small></span><span class="deadline-main"><strong>Frota ${escapeHtml(item.frota || "não informada")} · ${escapeHtml(item.kind)}</strong><small>${escapeHtml(MODULES[item.module].label)}${item.placa ? ` · ${escapeHtml(item.placa)}` : ""}</small></span><span>${badge(item.days < 0 ? "Atrasado" : item.days <= 7 ? "Crítico" : "Programado")}</span><span class="deadline-arrow">›</span></button>`).join("") : `<div class="empty-state"><strong>Nenhum prazo crítico</strong>Não há entregas ou documentos próximos do vencimento.</div>`}
    </div></section>`;
}

const DESKTOP_NOTIFICATIONS_KEY = "entressafra-v1-desktop-notifications";
const LOCAL_CLIENT_ID_KEY = "entressafra-firebase-client-id";
const DELETED_AUDIT_KEY = "entressafra-v1-deleted-audit";
const AUDIT_CLEARED_AT_KEY = "entressafra-v1-audit-cleared-at";

function audit(action, module, record, details = "", changes = []) {
  const log = stored(AUDIT_KEY, []);
  const user = window.FirebaseSync?.user;
  log.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2,8)}`,
    entityId: record?.id || "",
    action,
    module,
    record: record?.frota || record?.placa || record?.nome || record?.equipamento || record?.id || "Registro",
    details,
    changes,
    user: user?.email || "Usuário autenticado",
    userId: user?.uid || "",
    clientId: localStorage.getItem(LOCAL_CLIENT_ID_KEY) || "",
    at: new Date().toISOString()
  });
  save(AUDIT_KEY, log.slice(0, 300));
  renderNotificationCenter();
}

function notificationStorageKey(){return `entressafra-v1-notifications-seen-${window.FirebaseSync?.user?.uid||"guest"}`;}
function readSeenNotifications(){try{return new Set(JSON.parse(localStorage.getItem(notificationStorageKey())||"[]").map(String))}catch{return new Set()}}
function saveSeenNotifications(seen){localStorage.setItem(notificationStorageKey(),JSON.stringify([...seen].slice(-500)));}
function isExternalAuditEntry(item) {
  const userId = window.FirebaseSync?.user?.uid || "";
  const localClientId = localStorage.getItem(LOCAL_CLIENT_ID_KEY) || "";
  const diffUser = Boolean(item?.userId && userId && item.userId !== userId);
  const diffClient = Boolean(item?.clientId && localClientId && item.clientId !== localClientId);
  return diffUser || diffClient;
}
function allNotifications(){return stored(AUDIT_KEY,[]).slice().sort((a,b)=>(Date.parse(b.at)||0)-(Date.parse(a.at)||0));}
function relevantNotifications(){return allNotifications().filter(isExternalAuditEntry);}
function userInitials(userLabel) {
  const clean = String(userLabel || "US").split("@")[0].replace(/[^a-zA-Z0-9]+/g, " ").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (clean.slice(0, 2) || "US").toUpperCase();
}
function formatRelativeTime(iso) {
  const ms = Date.parse(iso || "");
  if (!ms) return "";
  const diffMin = Math.max(0, Math.floor((Date.now() - ms) / 60000));
  if (diffMin < 1) return "agora";
  if (diffMin < 60) return `há ${diffMin} min`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `há ${diffHours}h`;
  return new Date(ms).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}
function desktopNotificationsEnabled() {
  return typeof Notification !== "undefined" && Notification.permission === "granted" && localStorage.getItem(DESKTOP_NOTIFICATIONS_KEY) === "1";
}
async function toggleDesktopNotifications() {
  if (typeof Notification === "undefined") { toast("Este navegador não suporta notificações na área de trabalho."); return; }
  if (desktopNotificationsEnabled()) {
    localStorage.setItem(DESKTOP_NOTIFICATIONS_KEY, "0");
    toast("Alertas do navegador desativados.");
    renderNotificationCenter();
    if (state.route === "activity") render();
    return;
  }
  const permission = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
  if (permission === "granted") {
    localStorage.setItem(DESKTOP_NOTIFICATIONS_KEY, "1");
    toast("Alertas do navegador ativados! Você será avisado quando alguém alterar um dado.");
    try { new Notification("EntreSafra · Alertas ativos", { body: "Você receberá notificações sempre que alguém alterar registros no sistema." }); } catch {}
  } else {
    localStorage.setItem(DESKTOP_NOTIFICATIONS_KEY, "0");
    toast("Permissão de notificação negada no navegador. Libere nas configurações do site.");
  }
  renderNotificationCenter();
  if (state.route === "activity") render();
}
function openNotificationTarget(item) {
  if (!item) return;
  const seen = readSeenNotifications();
  seen.add(String(item.id));
  saveSeenNotifications(seen);
  $("#notificationPopover")?.classList.add("hidden");
  $("#notificationButton")?.setAttribute("aria-expanded", "false");
  const route = MODULES[item.module] ? item.module : item.module?.startsWith("axiagro") ? "axiagro" : "activity";
  navigate(route);
  if (item.entityId && MODULES[item.module]?.columns) {
    setTimeout(() => { if (findRecord(item.module, item.entityId)) openDetails(item.module, item.entityId); }, 80);
  }
}
function summarizeChangeText(item) {
  if (Array.isArray(item?.changes) && item.changes.length) {
    return item.changes.slice(0, 2).map(ch => `${LABELS[ch.field] || ch.field}: ${ch.before || "(vazio)"} → ${ch.after || "(vazio)"}`).join(" · ");
  }
  return item?.details || "Alteração registrada";
}
function showLiveNotificationToast(item) {
  const region = $("#toastRegion");
  if (!region || !item) return;
  const el = document.createElement("div");
  el.className = "toast toast-alert";
  el.innerHTML = `<strong>🔔 ${escapeHtml(item.user || "Outro usuário")} · ${escapeHtml(item.action || "Alteração")}</strong><span>${escapeHtml(item.record || "Registro")} · ${escapeHtml(MODULES[item.module]?.label || item.module || "Sistema")}</span><small>${escapeHtml(summarizeChangeText(item))}</small>`;
  el.addEventListener("click", () => { el.remove(); openNotificationTarget(item); });
  region.append(el);
  setTimeout(() => el.remove(), 7000);
}
function notifyIncomingChanges(entries = []) {
  const valid = (entries || []).filter(item => item?.id);
  if (!valid.length) return;
  valid.slice(0, 3).forEach(item => {
    showLiveNotificationToast(item);
    if (desktopNotificationsEnabled()) {
      try {
        const n = new Notification(`EntreSafra · ${item.user || "Alteração"}`, {
          body: `${item.action} em ${item.record} (${MODULES[item.module]?.label || item.module}): ${summarizeChangeText(item)}`
        });
        n.onclick = () => { window.focus(); openNotificationTarget(item); n.close(); };
      } catch {}
    }
  });
  if (valid.length > 3) toast(`+${valid.length - 3} outras alterações recebidas. Veja no sino de notificações.`, 5000);
  renderNotificationCenter();
}
window.onCloudNotifications = notifyIncomingChanges;

function initializeNotificationCenter(){
  const key=notificationStorageKey();
  let pending=[];try{pending=JSON.parse(localStorage.getItem("entressafra-v1-pending-notifications")||"[]")}catch{}
  if(localStorage.getItem(key)===null){const pendingIds=new Set(pending.map(item=>String(item.id))); const seen=relevantNotifications().filter(item=>!pendingIds.has(String(item.id))).map(item=>String(item.id)); saveSeenNotifications(new Set(seen));}
  localStorage.removeItem("entressafra-v1-pending-notifications");
  if(pending.length) setTimeout(()=>notifyIncomingChanges(pending), 350);
}
function renderNotificationCenter(){
  const button=$("#notificationButton"), popover=$("#notificationPopover"); if(!button||!popover)return;
  if(!window.FirebaseSync?.user){$("#notificationWrap").classList.add("hidden");return;} $("#notificationWrap").classList.remove("hidden");
  const externalItems = relevantNotifications();
  const allItems = allNotifications();
  const seen = readSeenNotifications();
  const unread = externalItems.filter(item => !seen.has(String(item.id)));
  const count = $("#notificationCount");
  count.textContent = unread.length > 99 ? "99+" : String(unread.length);
  count.classList.toggle("hidden", !unread.length);
  button.setAttribute("aria-label", unread.length ? `${unread.length} notificações não lidas` : "Notificações");
  const activeTab = state.notificationTab === "all" ? "all" : "others";
  const list = activeTab === "all" ? allItems : externalItems;
  const desktopOn = desktopNotificationsEnabled();
  popover.innerHTML = `<div class="notification-head"><div><strong>Notificações</strong><small>${unread.length ? `${unread.length} não lida${unread.length === 1 ? "" : "s"} de outros usuários` : `${allItems.length} alterações registradas`}</small></div><button type="button" data-notifications-read-all ${unread.length ? "" : "disabled"}>Marcar lidas</button></div>
    <div class="notification-controls">
      <div class="notification-tabs">
        <button type="button" class="notification-tab ${activeTab === "others" ? "active" : ""}" data-notification-tab="others">Outros (${externalItems.length})</button>
        <button type="button" class="notification-tab ${activeTab === "all" ? "active" : ""}" data-notification-tab="all">Todas (${allItems.length})</button>
      </div>
      <button type="button" class="notification-desktop-btn ${desktopOn ? "active" : ""}" data-toggle-desktop-notifications title="Ativar ou desativar alertas do navegador">${desktopOn ? "🔔 Alertas ativos" : "🔕 Ativar alertas"}</button>
    </div>
    ${list.length ? `<div class="notification-list">${list.slice(0, 25).map(item => {
      const isUnread = isExternalAuditEntry(item) && !seen.has(String(item.id));
      const diffChips = (item.changes || []).slice(0, 2).map(ch => `<span class="notification-diff-chip"><b>${escapeHtml(LABELS[ch.field] || ch.field)}:</b> ${escapeHtml(ch.before || "(vazio)")} → ${escapeHtml(ch.after || "(vazio)")}</span>`).join("");
      return `<div class="notification-row"><button class="notification-item ${isUnread ? "unread" : ""}" type="button" data-notification-id="${escapeHtml(item.id)}"><span class="notification-dot"></span><span class="notification-avatar">${escapeHtml(userInitials(item.user))}</span><span class="notification-content"><span class="notification-actor-row"><b>${escapeHtml(item.user || "Usuário não identificado")}</b><time>${escapeHtml(formatRelativeTime(item.at))}</time></span><strong>${escapeHtml(item.action)} · ${escapeHtml(item.record || "Registro")}</strong><small>${escapeHtml(MODULES[item.module]?.label || item.module || "Sistema")}</small>${diffChips ? `<div class="notification-diff-list">${diffChips}</div>` : `<span>${escapeHtml(item.details || "Alteração registrada")}</span>`}</span></button><button type="button" class="notification-delete-btn" data-notification-delete="${escapeHtml(item.id)}" title="Excluir este alerta do banco de dados" aria-label="Excluir alerta">×</button></div>`;
    }).join("")}</div>` : `<div class="notification-empty"><strong>${activeTab === "others" ? "Nenhuma alteração de outros usuários" : "Sem alterações registradas"}</strong><span>${activeTab === "others" ? "Quando outra pessoa ou computador alterar algo, aparecerá aqui em tempo real. Clique em “Todas” para ver também suas próprias alterações." : "As próximas alterações do sistema aparecerão aqui."}</span></div>`}
    <div class="notification-footer">
      <button class="notification-history" type="button" data-notifications-history>Abrir central completa</button>
      <button class="notification-clear-all" type="button" data-notifications-clear-all ${allItems.length ? "" : "disabled"}>Limpar todas</button>
    </div>`;
}
function markAllNotificationsRead(){const seen=readSeenNotifications();allNotifications().forEach(item=>seen.add(String(item.id)));saveSeenNotifications(seen);renderNotificationCenter();if(state.route==="activity")render();}
function deleteNotificationEntry(id) {
  const targetId = String(id || "");
  if (!targetId) return;
  const remaining = stored(AUDIT_KEY, []).filter(entry => String(entry.id) !== targetId);
  const deleted = stored(DELETED_AUDIT_KEY, []);
  if (!deleted.includes(targetId)) deleted.push(targetId);
  localStorage.setItem(AUDIT_KEY, JSON.stringify(remaining));
  save(DELETED_AUDIT_KEY, deleted.slice(-300));
  const seen = readSeenNotifications();
  seen.delete(targetId);
  saveSeenNotifications(seen);
  renderNotificationCenter();
  if (state.route === "activity") render();
  toast("Alerta excluído do banco de dados.");
}
async function clearAllNotifications() {
  const current = allNotifications();
  if (!current.length) return;
  if (!confirm(`Limpar todas as ${current.length} notificações e o histórico de alertas do banco de dados?\n\nIsso libera espaço no Firebase para todos os usuários e não apaga nenhum cadastro das frotas.`)) return;
  localStorage.setItem(AUDIT_CLEARED_AT_KEY, new Date().toISOString());
  localStorage.setItem(AUDIT_KEY, "[]");
  localStorage.setItem(DELETED_AUDIT_KEY, "[]");
  saveSeenNotifications(new Set());
  const synced = await Promise.race([
    window.FirebaseSync?.pushNow?.() || Promise.resolve(false),
    new Promise(resolve => setTimeout(() => resolve(false), 5000))
  ]);
  renderNotificationCenter();
  if (state.route === "activity") render();
  toast(synced ? "Todas as notificações foram excluídas do banco de dados." : "Notificações limpas localmente e sincronização agendada.");
}

function renderActivity() {
  const log = allNotifications();
  const seen = readSeenNotifications();
  const todayIso = new Date().toISOString().slice(0, 10);
  const todayCount = log.filter(item => String(item.at || "").slice(0, 10) === todayIso).length;
  const unreadExternal = log.filter(item => isExternalAuditEntry(item) && !seen.has(String(item.id))).length;
  const users = [...new Set(log.map(item => item.user).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const modules = [...new Set(log.map(item => item.module).filter(Boolean))];
  const actions = ["Todas", "Inclusão", "Edição", "Movimentação", "Exclusão"];
  const query = slug(state.query);
  const filtered = log.filter(item => {
    if (state.activityUser !== "Todos" && item.user !== state.activityUser) return false;
    if (state.activityModule !== "Todos" && item.module !== state.activityModule) return false;
    if (state.activityAction !== "Todas" && item.action !== state.activityAction) return false;
    if (!query) return true;
    const changesText = (item.changes || []).map(ch => `${LABELS[ch.field] || ch.field} ${ch.before} ${ch.after}`).join(" ");
    return slug(`${item.action} ${item.record} ${item.user} ${MODULES[item.module]?.label || item.module} ${item.details} ${changesText}`).includes(query);
  });
  const desktopOn = desktopNotificationsEnabled();
  return `${pageHeading(MODULES.activity.title, MODULES.activity.description, false)}
    <div class="metrics">
      <article class="metric"><span class="label">Alterações hoje</span><strong>${todayCount}</strong><small>registradas nesta data</small></article>
      <article class="metric ${unreadExternal ? "warning" : ""}"><span class="label">Não lidas (outros usuários)</span><strong>${unreadExternal}</strong><small>aguardando sua leitura</small></article>
      <article class="metric"><span class="label">Usuários ativos</span><strong>${users.length}</strong><small>contas com alterações registradas</small></article>
      <article class="metric"><span class="label">Total no histórico</span><strong>${log.length}</strong><small>sincronizado com o Firebase</small></article>
    </div>
    <section class="panel">
      <div class="panel-header">
        <div><h3>Registro de alterações por usuário</h3><p>Filtre por quem alterou, módulo, tipo de ação ou exclua alertas para economizar espaço no banco de dados.</p></div>
        <div class="radio-inline-actions">
          <button type="button" class="secondary-button" data-toggle-desktop-notifications>${desktopOn ? "🔔 Alertas ativos" : "🔕 Ativar alertas"}</button>
          <button type="button" class="secondary-button" data-notifications-read-all ${unreadExternal ? "" : "disabled"}>Marcar lidas</button>
          <button type="button" class="danger-button" data-notifications-clear-all ${log.length ? "" : "disabled"}>Limpar todas</button>
        </div>
      </div>
      <div class="activity-toolbar">
        <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, usuário, campo alterado..."></label>
        <label class="field-inline"><span>Quem</span><select data-activity-user><option value="Todos">Todos os usuários</option>${users.map(u => `<option value="${escapeHtml(u)}" ${state.activityUser === u ? "selected" : ""}>${escapeHtml(u)}</option>`).join("")}</select></label>
        <label class="field-inline"><span>Módulo</span><select data-activity-module><option value="Todos">Todos os módulos</option>${modules.map(m => `<option value="${escapeHtml(m)}" ${state.activityModule === m ? "selected" : ""}>${escapeHtml(MODULES[m]?.label || m)}</option>`).join("")}</select></label>
        <div class="axiagro-filters">${actions.map(action => `<button type="button" class="filter-chip ${state.activityAction === action ? "active" : ""}" data-activity-action="${escapeHtml(action)}">${escapeHtml(action)}</button>`).join("")}</div>
        <span class="spacer"></span>
        <span class="badge">${filtered.length} de ${log.length} eventos</span>
      </div>
      <div class="activity-list">${filtered.length ? filtered.map(item => {
        const isUnread = isExternalAuditEntry(item) && !seen.has(String(item.id));
        const canOpen = Boolean(MODULES[item.module] && item.module !== "activity");
        return `<article class="activity-item ${isUnread ? "unread" : ""}"><span class="activity-icon ${slug(item.action)}">${item.action === "Exclusão" ? "−" : item.action === "Inclusão" ? "+" : "↻"}</span><div><strong>${escapeHtml(item.action)} · ${escapeHtml(item.record)} ${isUnread ? `<span class="badge done">Nova</span>` : ""}</strong><p>${escapeHtml(MODULES[item.module]?.label || item.module)}${item.details ? ` · ${escapeHtml(item.details)}` : ""}</p><div class="activity-meta-row"><small class="activity-actor">Por ${escapeHtml(item.user || "Usuário não identificado")}</small></div>${item.changes?.length ? `<ul class="activity-changes">${item.changes.map(change => `<li><b>${escapeHtml(LABELS[change.field] || change.field)}:</b> ${escapeHtml(change.before || "(vazio)")} → ${escapeHtml(change.after || "(vazio)")}</li>`).join("")}</ul>` : ""}</div><div class="activity-side"><time>${new Date(item.at).toLocaleString("pt-BR")}</time><div class="radio-inline-actions">${canOpen ? `<button type="button" class="stock-quick-btn" data-activity-open="${escapeHtml(item.id)}">Abrir</button>` : ""}<button type="button" class="stock-quick-btn danger" data-notification-delete="${escapeHtml(item.id)}" title="Excluir alerta do banco de dados">Excluir</button></div></div></article>`;
      }).join("") : `<div class="empty-state"><strong>Nenhuma alteração encontrada</strong>Ajuste os filtros ou aguarde novas movimentações no sistema.</div>`}</div>
    </section>`;
}

function moduleHealth(module) {
  const config = MODULES[module]; const rows = state.data.modules[module] || []; const columns = config?.columns || [];
  const cells = rows.length * columns.length;
  const missing = rows.reduce((sum,row) => sum + columns.filter(column => isBlank(row[column])).length, 0);
  const keys = rows.map(row => slug(row[config?.key])).filter(Boolean);
  const duplicates = keys.length - new Set(keys).size;
  const completeness = cells ? Math.round((cells-missing)/cells*100) : 100;
  return { module, rows:rows.length, missing, duplicates, completeness };
}

function renderQuality() {
  const modules = Object.keys(MODULES).filter(key => key !== "axiagroControle" && MODULES[key].columns && state.data.modules[key]);
  const health = modules.map(moduleHealth).sort((a,b)=>a.completeness-b.completeness || b.missing-a.missing);
  const totalRows = health.reduce((sum,item)=>sum+item.rows,0); const missing = health.reduce((sum,item)=>sum+item.missing,0); const duplicates = health.reduce((sum,item)=>sum+item.duplicates,0);
  const average = health.length ? Math.round(health.reduce((sum,item)=>sum+item.completeness,0)/health.length) : 100;
  return `${pageHeading(MODULES.quality.title,MODULES.quality.description,false)}<div class="metrics"><article class="metric"><span class="label">Integridade média</span><strong>${average}%</strong><small>considerando os campos principais</small></article><article class="metric"><span class="label">Registros analisados</span><strong>${totalRows}</strong><small>em ${health.length} módulos</small></article><article class="metric warning"><span class="label">Campos não preenchidos</span><strong>${missing}</strong><small>oportunidades de completar a base</small></article><article class="metric ${duplicates?'danger':''}"><span class="label">Chaves duplicadas</span><strong>${duplicates}</strong><small>frotas ou cadastros repetidos</small></article></div><section class="panel"><div class="panel-header"><div><h3>Diagnóstico por módulo</h3><p>Abra um módulo para revisar e corrigir seus registros</p></div></div><div class="quality-list">${health.map(item=>`<button class="quality-row" data-route="${item.module}"><div><strong>${escapeHtml(MODULES[item.module].label)}</strong><small>${item.rows} registros · ${item.missing} campos vazios${item.duplicates?` · ${item.duplicates} duplicados`:''}</small></div><div class="quality-score"><span><i style="width:${item.completeness}%"></i></span><strong>${item.completeness}%</strong></div><b>Revisar →</b></button>`).join('')}</div></section>`;
}

function renderGlobalSearch() {
  const query = slug(state.query);
  const modules = Object.keys(MODULES).filter(key => key !== "axiagroControle" && MODULES[key].columns && state.data.modules[key]);
  const groups = modules.map(module=>({module,rows:(state.data.modules[module]||[]).filter(row=>query&&slug(Object.values(row).join(' ')).includes(query)).slice(0,12)})).filter(group=>group.rows.length);
  const total = groups.reduce((sum,group)=>sum+group.rows.length,0);
  return `${pageHeading('Pesquisa global',state.query?`Resultados para “${state.query}” em toda a operação.`:'Digite no campo superior para pesquisar todos os módulos.',false)}${query?`<div class="search-summary"><strong>${total}</strong><span>resultados exibidos em ${groups.length} módulos</span></div>${groups.length?`<div class="global-results">${groups.map(group=>`<section class="panel"><div class="panel-header"><div><h3>${escapeHtml(MODULES[group.module].label)}</h3><p>${group.rows.length} resultados encontrados</p></div><button class="secondary-button" data-route="${group.module}">Abrir módulo</button></div><div class="result-list">${group.rows.map(row=>`<button data-open="${group.module}|${row.id}"><strong>${escapeHtml(row.frota||row.placa||row.nome||row.equipamento||row.cadastro||'Registro')}</strong><span>${escapeHtml(row.pendencias||row.descricao||row.cargo||row.localizacao||row.local||row.status||'Ver detalhes')}</span><b>›</b></button>`).join('')}</div></section>`).join('')}</div>`:`<div class="empty-state"><strong>Nenhum resultado encontrado</strong>Tente outro nome, frota, placa, cadastro ou palavra-chave.</div>`}`:`<div class="empty-state"><strong>Pesquisa integrada</strong>Encontre equipamentos, documentos, funcionários, rádios e controles AXIAGRO em uma única busca.</div>`}`;
}

function filteredRows(module) {
  let rows = state.data.modules[module] || [];
  const query = slug(state.query);
  if (query) rows = rows.filter(row => slug(Object.values(row).join(" ")).includes(query));
  if (state.status !== "Todos") rows = rows.filter(row => normalizeStatus(row) === state.status);
  if (module === "frotasBusca" && state.company !== "Todas") rows = rows.filter(row => String(row.empresa || "") === state.company);
  if (state.sortBy) rows = [...rows].sort((a,b) => String(a[state.sortBy] ?? "").localeCompare(String(b[state.sortBy] ?? ""), "pt-BR", { numeric:true }) * (state.sortDir === "desc" ? -1 : 1));
  return rows;
}

function renderKanban(module, rows) {
  const groups = ["Pendente", "Em andamento", "Concluído", "Não informado"];
  return `<div class="kanban">${groups.map(group => {
    const list = rows.filter(row => normalizeStatus(row) === group);
    return `<section class="kanban-column"><header><span class="kanban-dot ${slug(group).replace(/\s+/g,"-")}"></span><strong>${group}</strong><span>${list.length}</span></header><div>${list.length ? list.map(row => `<button class="kanban-card" data-open="${module}|${row.id}"><span class="eyebrow">Frota ${escapeHtml(row.frota || "—")}</span><strong>${escapeHtml(row.placa || row.equipamento || row.funcao || "Equipamento")}</strong><p>${escapeHtml(row.pendencias || row.localizacao || "Sem observações")}</p>${row.fim || row.previsaoEntrega ? `<small>Prazo: ${formatValue(row.fim || row.previsaoEntrega,"fim")}</small>` : ""}</button>`).join("") : `<div class="kanban-empty">Nenhum item</div>`}</div></section>`;
  }).join("")}</div>`;
}

function renderPlantio() {
  const config = MODULES.plantio;
  const allRows = state.data.modules.plantio || [];
  const filtered = filteredRows("plantio");
  const isPlantio2027 = state.plantioTab !== "todos";
  const all2027Rows = allRows.filter(r => Boolean(plantio2027ClassFor(r)));
  const totalTarget = PLANTIO_2027_GROUPS.reduce((s, g) => s + g.target, 0);

  const subnavHtml = `<div class="subnav" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:14px">
    <button class="${isPlantio2027 ? "active" : ""}" data-plantio-tab="plantio2027"><span>🌱</span><div><strong>Plantio 2027 (7 classes)</strong><small>${all2027Rows.length} de ${totalTarget} equipamentos cadastrados</small></div></button>
    <button class="${!isPlantio2027 ? "active" : ""}" data-plantio-tab="todos"><span>▦</span><div><strong>Todos os equipamentos (tabela geral)</strong><small>${allRows.length} registros totais da planilha</small></div></button>
  </div>`;

  if (!isPlantio2027) {
    const modHtml = renderModule("plantio");
    return modHtml.replace('<section class="panel">', `${subnavHtml}<section class="panel">`);
  }

  const filtered2027 = filtered.filter(r => Boolean(plantio2027ClassFor(r)));
  const doneCount = filtered2027.filter(r => normalizeStatus(r) === "Concluído").length;
  const inProgCount = filtered2027.filter(r => normalizeStatus(r) === "Em andamento").length;
  const pendOtherCount = filtered2027.length - doneCount - inProgCount;
  const hasFilter = Boolean((state.query && state.query.trim()) || (state.status && state.status !== "Todos"));
  const visibleGroups = state.plantioClass && state.plantioClass !== "Todas"
    ? PLANTIO_2027_GROUPS.filter(g => g.key === state.plantioClass)
    : PLANTIO_2027_GROUPS;

  const statusOptionsFor = current => {
    const base = ["FEITO", "FEITO (C/ Pend)", "EM ANDAMENTO", "PENDENTE", "AG. MANUTENÇÃO"];
    const cur = String(current || "").trim();
    if (cur && !base.some(v => slug(v) === slug(cur))) return [cur, ...base];
    return base;
  };

  return `${pageHeading(config.title, "Plantio 2027 separado pelas 7 classes oficiais com andamento da manutenção em tempo real e cópia rápida para WhatsApp.")}
    <div class="module-summary">
      <article><span>Meta Plantio 2027</span><strong>${filtered2027.length} / ${totalTarget}</strong></article>
      <article><span>Concluído</span><strong>${doneCount}</strong></article>
      <article><span>Em andamento</span><strong>${inProgCount}</strong></article>
      <article><span>Pendente / outros</span><strong>${pendOtherCount}</strong></article>
    </div>
    ${subnavHtml}
    <section class="panel">
      <div class="toolbar">
        <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, modelo, frente ou pendência..."></label>
        <label class="field-inline"><span>Situação</span><select data-status-filter>${["Todos", "Concluído", "Em andamento", "Pendente", "Não informado"].map(value => `<option ${state.status === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
        <div class="spacer"></div>
        <button class="secondary-button" data-action="copy-plantio-whats">📋 Copiar Plantio 2027 p/ WhatsApp</button>
      </div>
      <div class="plan-type-filters"><div class="axiagro-filters">
        <button class="filter-chip ${state.plantioClass === "Todas" ? "active" : ""}" data-plantio-class="Todas">Todas as 7 classes (${filtered2027.length}/${totalTarget})</button>
        ${PLANTIO_2027_GROUPS.map(g => {
          const cnt = filtered2027.filter(r => plantio2027ClassFor(r) === g.key).length;
          return `<button class="filter-chip ${state.plantioClass === g.key ? "active" : ""}" data-plantio-class="${escapeHtml(g.key)}">${escapeHtml(g.label)} (${cnt}/${g.target})</button>`;
        }).join("")}
      </div></div>
      ${visibleGroups.map((group, gIdx) => {
        const rows = filtered2027.filter(r => plantio2027ClassFor(r) === group.key);
        const gDone = rows.filter(r => normalizeStatus(r) === "Concluído").length;
        const gInProg = rows.filter(r => normalizeStatus(r) === "Em andamento").length;
        const missing = Math.max(0, group.target - rows.length);
        const pct = group.target ? Math.min(100, Math.round((gDone / group.target) * 100)) : 0;
        return `<div class="plan-group-block">
          <div class="plan-group-head">
            <div class="plan-group-head-left">
              <span class="plan-op-badge plantio">${gIdx + 1}</span>
              <strong>${escapeHtml(group.label)}</strong>
              <span class="badge">${rows.length} / ${group.target} frotas</span>
              <span class="badge done">${gDone} concluído${gDone === 1 ? "" : "s"} (${pct}%)</span>
              ${gInProg ? `<span class="badge progress">${gInProg} em andamento</span>` : ""}
              ${missing && !hasFilter ? `<span class="badge pending">Faltam ${missing} frota${missing === 1 ? "" : "s"}</span>` : ""}
            </div>
            <div class="radio-inline-actions">
              <button type="button" class="stock-quick-btn primary" data-plantio-add-class="${escapeHtml(group.defaultEquipamento)}">＋ Adicionar frota</button>
            </div>
          </div>
          <div class="table-wrap"><table><thead><tr><th style="width:110px">Frota</th><th>Modelo</th><th style="width:95px">Frente</th><th style="width:185px">Andamento da manutenção</th><th>Pendências</th><th style="width:105px">Previsão</th><th style="width:52px"></th></tr></thead><tbody>
            ${rows.map(row => `<tr data-open="plantio|${escapeHtml(row.id)}">
              <td><strong>${escapeHtml(row.frota || "Sem frota")}</strong></td>
              <td>${escapeHtml(row.modelo || "—")}</td>
              <td>${escapeHtml(row.frente || "—")}</td>
              <td onclick="event.stopPropagation()"><select class="plan-status-select" data-plantio-quick-status="${escapeHtml(row.id)}" aria-label="Situação da frota ${escapeHtml(row.frota)}">${!row.status ? `<option value="" selected>Não informado</option>` : ""}${statusOptionsFor(row.status).map(opt => `<option value="${escapeHtml(opt)}" ${slug(opt) === slug(row.status) ? "selected" : ""}>${escapeHtml(opt)}</option>`).join("")}</select></td>
              <td><span class="cell-truncate" title="${escapeHtml(row.pendencias)}">${escapeHtml(row.pendencias || "—")}</span></td>
              <td>${formatValue(row.previsaoEntrega, "previsaoEntrega")}</td>
              <td><button class="row-action" data-edit="plantio|${escapeHtml(row.id)}" aria-label="Editar">✎</button></td>
            </tr>`).join("")}
            ${missing && !hasFilter ? `<tr><td colspan="7" style="background:var(--canvas);color:var(--muted);font-size:12px"><span>＋ ${missing} vaga${missing === 1 ? "" : "s"} prevista${missing === 1 ? "" : "s"} para <strong>${escapeHtml(group.label)}</strong> ainda sem frota cadastrada.</span> <button type="button" class="stock-quick-btn" style="margin-left:8px" data-plantio-add-class="${escapeHtml(group.defaultEquipamento)}">Cadastrar frota</button></td></tr>` : ""}
            ${!rows.length && hasFilter ? `<tr><td colspan="7" style="color:var(--muted);font-size:12px;text-align:center;padding:12px">Nenhuma frota de ${escapeHtml(group.label)} corresponde ao filtro atual.</td></tr>` : ""}
          </tbody></table></div>
        </div>`;
      }).join("")}
    </section>`;
}

function renderModule(module) {
  const config = MODULES[module];
  const rows = filteredRows(module);
  const health = moduleHealth(module);
  const pages = Math.max(1, Math.ceil(rows.length / state.pageSize));
  state.page = Math.min(state.page, pages);
  const start = (state.page - 1) * state.pageSize;
  const visible = rows.slice(start, start + state.pageSize);
  const hasStatus = (state.data.modules[module] || []).some(row => "status" in row);
  const columns = config.columns;
  const summary = hasStatus ? ["Concluído", "Em andamento", "Pendente"].map(name => ({name, count: rows.filter(row => normalizeStatus(row) === name).length})) : [];
  return `${pageHeading(config.title, config.description)}
    <div class="module-summary"><article><span>Total filtrado</span><strong>${rows.length}</strong></article>${hasStatus ? summary.map(item => `<article><span>${item.name}</span><strong>${item.count}</strong></article>`).join("") : `<article><span>Integridade</span><strong>${health.completeness}%</strong></article><article><span>Campos vazios</span><strong>${health.missing}</strong></article><article><span>Duplicados</span><strong>${health.duplicates}</strong></article>`}</div>
    <section class="panel">
      <div class="toolbar">
        <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar neste módulo"></label>
        ${hasStatus ? `<label class="field-inline"><span>Situação</span><select data-status-filter>${["Todos", "Concluído", "Em andamento", "Pendente", "Não informado"].map(value => `<option ${state.status === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>` : ""}
        ${module === "frotasBusca" ? `<label class="field-inline"><span>Empresa</span><select data-company-filter><option>Todas</option>${[...new Set((state.data.modules.frotasBusca||[]).map(row=>row.empresa).filter(Boolean))].sort().map(value=>`<option ${state.company===value?'selected':''}>${escapeHtml(value)}</option>`).join('')}</select></label>` : ""}
        <label class="field-inline compact-select"><span>Linhas</span><select data-page-size>${[10,25,50,100].map(value=>`<option ${state.pageSize===value?'selected':''}>${value}</option>`).join('')}</select></label><div class="spacer"></div>${hasStatus ? `<div class="view-toggle"><button class="${state.viewMode === "table" ? "active" : ""}" data-view="table" title="Tabela">▤</button><button class="${state.viewMode === "kanban" ? "active" : ""}" data-view="kanban" title="Kanban">▦</button></div>` : ""}<span class="badge">${health.completeness}% completo</span><span class="badge">${rows.length} registros</span>
      </div>
      ${hasStatus && state.viewMode === "kanban" ? renderKanban(module, rows) : `<div class="table-wrap"><table><thead><tr>${columns.map(column => `<th><button class="sort-button ${state.sortBy===column?'active':''}" data-sort="${column}">${LABELS[column] || column}${state.sortBy===column?` <span>${state.sortDir==='asc'?'↑':'↓'}</span>`:''}</button></th>`).join("")}<th></th></tr></thead>
        <tbody>${visible.length ? visible.map(row => `<tr data-open="${module}|${row.id}">${columns.map(column => `<td><span class="cell-truncate" title="${escapeHtml(row[column])}">${formatValue(row[column], column)}</span></td>`).join("")}<td><button class="row-action" data-edit="${module}|${row.id}" aria-label="Editar">•••</button></td></tr>`).join("") : `<tr><td colspan="${columns.length + 1}"><div class="empty-state"><strong>Nenhum registro encontrado</strong>Experimente alterar os filtros ou a busca.</div></td></tr>`}</tbody>
      </table></div>
      <div class="table-footer"><span>Exibindo ${rows.length ? start + 1 : 0}–${Math.min(start + state.pageSize, rows.length)} de ${rows.length}</span><div class="pagination"><button data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>‹</button><span class="badge">${state.page} / ${pages}</span><button data-page="${state.page + 1}" ${state.page >= pages ? "disabled" : ""}>›</button></div></div>`}
    </section>`;
}

function truckDocumentStatus(row) {
  const text = slug(row.vencimento);
  const deviceStatus=slug(row.tacografo);
  const date = parseDate(row.vencimento);
  const days = date ? Math.ceil((date - new Date()) / 86400000) : null;
  if (text.includes("vencido") || (days !== null && days < 0)) return { key:"Vencidos", label:"Vencido", tone:"danger", days };
  if (/danific|pendente|manutenc|nao possui|sem tacografo/.test(deviceStatus)) return { key:"Revisar", label:"Revisar equipamento", tone:"pending", days };
  if (text.includes("verificar") || text.includes("acidente") || !row.vencimento) return { key:"Revisar", label:"Revisar", tone:"pending", days };
  if (days !== null && days <= 90) return { key:"90 dias", label:`Vence em ${days} dias`, tone:"pending", days };
  return { key:"Válidos", label:"Válido", tone:"done", days };
}

function documentCompleteness(row) {
  const fields = ["frota","placa","operacao","possuiCrlv","anoCrlv","antt","radio","pintura"];
  return Math.round(fields.filter(field=>!isBlank(row[field])).length/fields.length*100);
}

function renderTruckDocuments() {
  const source = state.data.modules.caminhoesInfo || [];
  const query = slug(state.query);
  const enriched = source.map(row=>({ ...row, _docStatus:truckDocumentStatus(row), _complete:documentCompleteness(row) }));
  const noCrlv = enriched.filter(row=>slug(row.possuiCrlv)!=="sim").length;
  const pending = enriched.filter(row=>slug(row.possuiCrlv)!=="sim" || isBlank(row.antt) || /pendente|verificar|aguardando|acidente/i.test(`${row.radio} ${row.pintura}`)).length;
  let rows = enriched.filter(row=>!query || slug(Object.values(row).join(" ")).includes(query));
  if (state.documentFilter === "Sem CRLV") rows=rows.filter(row=>slug(row.possuiCrlv)!=="sim");
  if (state.documentFilter === "Pendências") rows=rows.filter(row=>slug(row.possuiCrlv)!=="sim" || isBlank(row.antt) || /pendente|verificar|aguardando|acidente/i.test(`${row.radio} ${row.pintura}`));
  if (state.documentFilter === "Completos") rows=rows.filter(row=>row._complete>=90);
  rows.sort((a,b)=>(a._docStatus.days??99999)-(b._docStatus.days??99999));
  return `${pageHeading("Documentos de caminhões","Documentação individual da frota: CRLV, ANTT, placas, rádio, adesivos e demais itens.")}<div class="metrics"><article class="metric"><span class="label">Veículos monitorados</span><strong>${source.length}</strong><small>cadastros documentais</small></article><article class="metric danger"><span class="label">Sem CRLV confirmado</span><strong>${noCrlv}</strong><small>verifique a documentação</small></article><article class="metric warning"><span class="label">Pendências documentais</span><strong>${pending}</strong><small>revisar informações</small></article><article class="metric"><span class="label">Cadastros completos</span><strong>${enriched.filter(row=>row._complete>=90).length}</strong><small>documentos preenchidos</small></article></div><section class="panel truck-documents"><div class="toolbar"><label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, placa ou operação"></label><div class="document-filters">${["Todos","Sem CRLV","Pendências","Completos"].map(value=>`<button class="filter-chip ${state.documentFilter===value?'active':''}" data-document-filter="${value}">${value}</button>`).join('')}</div><div class="spacer"></div><div class="view-toggle"><button class="${state.documentView==='cards'?'active':''}" data-document-view="cards" title="Cartões">▦</button><button class="${state.documentView==='table'?'active':''}" data-document-view="table" title="Tabela">▤</button></div><span class="badge">${rows.length} veículos</span></div>${state.documentView==='cards'?`<div class="document-grid">${rows.map(row=>`<article class="document-card"><button class="document-card-main" data-open="caminhoesInfo|${row.id}"><header><div><span class="eyebrow">Frota ${escapeHtml(row.frota)}</span><h3>${escapeHtml(row.placa||'Sem placa')}</h3></div>${badge(row._complete>=90?'Completo':'Revisar')}</header><p>${escapeHtml(row.operacao||'Operação não informada')} · ${escapeHtml(row.ano||'Ano não informado')}</p><div class="doc-chips"><span class="${slug(row.possuiCrlv)==='sim'?'ok':'missing'}">CRLV ${escapeHtml(row.anoCrlv||'—')}</span><span class="${!isBlank(row.antt)?'ok':'missing'}">ANTT</span><span class="${!isBlank(row.radio)?'ok':'missing'}">Rádio</span></div><div class="completeness"><span><i style="width:${row._complete}%"></i></span><small>${row._complete}% preenchido</small></div></button><button class="document-edit" data-edit="caminhoesInfo|${row.id}">Editar documentos</button></article>`).join('')}</div>`:`<div class="table-wrap"><table><thead><tr><th>Frota</th><th>Placa</th><th>Operação</th><th>CRLV</th><th>ANTT</th><th>Rádio</th><th>Adesivos</th><th>Completude</th><th></th></tr></thead><tbody>${rows.map(row=>`<tr><td><strong>${escapeHtml(row.frota)}</strong></td><td>${escapeHtml(row.placa)}</td><td>${escapeHtml(row.operacao)}</td><td>${badge(row.possuiCrlv||'Não informado')}</td><td>${formatValue(row.antt,'antt')}</td><td>${formatValue(row.radio,'radio')}</td><td>${formatValue(row.pintura,'pintura')}</td><td><span class="badge">${row._complete}%</span></td><td><button class="row-action" data-edit="caminhoesInfo|${row.id}">Editar</button></td></tr>`).join('')}</tbody></table></div>`}${!rows.length?`<div class="empty-state"><strong>Nenhum veículo encontrado</strong>Ajuste a busca ou os filtros documentais.</div>`:''}</section>`;
}

function renderTacographs() {
  const source = state.data.modules.caminhoesInfo || [];
  const query = slug(state.query);
  const rows = source.map(row=>({ ...row, _docStatus:truckDocumentStatus(row) }))
    .filter(row=>!query || slug(`${row.frota} ${row.placa} ${row.operacao} ${row.tacografo}`).includes(query))
    .filter(row=>state.documentFilter==="Todos" || row._docStatus.key===state.documentFilter)
    .sort((a,b)=>(a._docStatus.days??99999)-(b._docStatus.days??99999));
  const expired=source.filter(row=>truckDocumentStatus(row).key==="Vencidos").length;
  const upcoming=source.filter(row=>truckDocumentStatus(row).key==="90 dias").length;
  const review=source.filter(row=>truckDocumentStatus(row).key==="Revisar").length;
  const withStatus=source.filter(row=>!isBlank(row.tacografo)).length;
  const withoutStatus=source.length-withStatus;
  return `${pageHeading(MODULES.tacografos.title,MODULES.tacografos.description)}<div class="metrics"><article class="metric"><span class="label">Veículos monitorados</span><strong>${source.length}</strong><small>${withStatus} com situação informada · ${withoutStatus} sem cadastro</small></article><article class="metric danger"><span class="label">Vencidos</span><strong>${expired}</strong><small>precisam de aferição</small></article><article class="metric warning"><span class="label">Vencem em até 90 dias</span><strong>${upcoming}</strong><small>programar atendimento</small></article><article class="metric"><span class="label">Sem data de vencimento</span><strong>${review}</strong><small>confirmar cadastro</small></article></div><section class="panel truck-documents"><div class="panel-header"><div><h3>Frotas e aferições</h3><p>Edite os dados das frotas ou exclua equipamentos que não estão mais ativos.</p></div><button class="primary-button" data-tacograph-new>＋ Nova frota</button></div><div class="toolbar"><label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, placa ou situação"></label><div class="document-filters">${["Todos","Vencidos","90 dias","Revisar","Válidos"].map(value=>`<button class="filter-chip ${state.documentFilter===value?'active':''}" data-document-filter="${value}">${value}</button>`).join('')}</div><span class="spacer"></span><span class="badge">${rows.length} veículos</span></div><div class="table-wrap"><table><thead><tr><th>Frota</th><th>Placa</th><th>Operação</th><th>Situação do tacógrafo</th><th>Data da aferição</th><th>Vencimento</th><th>Situação do prazo</th><th>Ações</th></tr></thead><tbody>${rows.map(row=>`<tr><td><strong>${escapeHtml(row.frota||'—')}</strong></td><td>${escapeHtml(row.placa||'—')}</td><td>${escapeHtml(row.operacao||'—')}</td><td>${isBlank(row.tacografo)?badge('Não cadastrado'):badge(row.tacografo)}</td><td>${formatValue(row.dataAfericao,'dataAfericao')}</td><td>${formatValue(row.vencimento,'vencimento')}</td><td>${badge(row._docStatus.label)}</td><td><div class="radio-inline-actions"><button class="secondary-button" data-tacograph-edit="${escapeHtml(row.id)}">Editar</button><button class="row-action remove-member" data-tacograph-delete="${escapeHtml(row.id)}" title="Excluir frota inativa" aria-label="Excluir frota">×</button></div></td></tr>`).join('')}</tbody></table></div>${!rows.length?`<div class="empty-state"><strong>Nenhum veículo encontrado</strong>Revise os filtros ou a pesquisa.</div>`:''}</section>`;
}

function isGpsAvailableInStock(item) {
  return ["Em estoque", "No Almoxarifado", "Retirado"].includes(item?.situacaoGps);
}

function renderGpsMonitoring() {
  const all = stored(GPS_EQUIPMENT_KEY, []);
  const fleets = stored(GPS_FLEETS_KEY, []);
  const installations = stored(GPS_INSTALLATIONS_KEY, []);
  const query = slug(state.query);
  const types = ["Antena GPS", "Capacete", "Monitor", "Volante elétrico"];

  const inStock = all.filter(item => item.situacaoGps === "Em estoque" || item.situacaoGps === "Retirado").length;
  const inWarehouse = all.filter(item => item.situacaoGps === "No Almoxarifado").length;
  const installed = all.filter(item => item.situacaoGps === "Instalado").length;
  const inMaintenance = all.filter(item => item.situacaoGps === "Em manutenção").length;
  const broken = all.filter(item => slug(item.situacaoGps).includes("quebr")).length;
  const installedByFleet = new Map();
  all.filter(item => item.situacaoGps === "Instalado" && item.frota).forEach(item => {
    const key = String(item.frota).trim();
    const list = installedByFleet.get(key) || [];
    list.push(item);
    installedByFleet.set(key, list);
  });
  const activeInstallations = installations.filter(entry => entry.situacao === "Instalado");
  const returnedInstallations = installations.filter(entry => entry.situacao !== "Instalado");
  const isFleets = state.gpsTab === "frotas";
  const isInstallations = state.gpsTab === "instalacoes";

  let tabBody = "";
  if (isFleets) {
    const rows = fleets
      .filter(f => !query || slug(`${f.frota} ${f.descricao} ${f.modelo} ${f.localTrabalho} ${f.observacao} ${(installedByFleet.get(String(f.frota).trim()) || []).map(i => `${i.tipoEquipamento} ${i.identificadorGps}`).join(" ")}`).includes(query))
      .sort((a, b) => String(a.frota || "").localeCompare(String(b.frota || ""), "pt-BR", { numeric: true }));
    tabBody = `<div class="toolbar">
      <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, equipamento, local ou ID GPS..."></label>
      <div class="spacer"></div>
      <button class="secondary-button" data-term-gps-equip>🖨 Termo p/ Equipamento</button>
      <button class="secondary-button" data-gps-fleet-new>＋ Cadastrar frota</button>
      <button class="primary-button" data-gps-install>＋ Instalar do estoque</button>
    </div>
    <div class="table-wrap"><table><thead><tr><th>Frota</th><th>Equipamento / Modelo</th><th>Frente / Local</th><th>Equipamentos GPS instalados</th><th>Situação</th><th>Observação</th><th>Ações</th></tr></thead><tbody>
      ${rows.length ? rows.map(fleet => {
        const key = String(fleet.frota || "").trim();
        const items = installedByFleet.get(key) || [];
        const itemsHtml = items.length
          ? `<div class="axiagro-filters">${items.map(i => `<span class="asset-identifier"><small>${escapeHtml(i.tipoEquipamento)}</small>${escapeHtml(i.identificadorGps || "—")}</span>`).join("")}</div>`
          : `<span class="badge">Sem GPS instalado</span>`;
        return `<tr>
          <td><strong>${escapeHtml(fleet.frota || "—")}</strong></td>
          <td><strong>${escapeHtml(fleet.descricao || "—")}</strong>${fleet.modelo ? `<small class="table-subline">${escapeHtml(fleet.modelo)}</small>` : ""}</td>
          <td>${escapeHtml(fleet.localTrabalho || "—")}</td>
          <td>${itemsHtml}</td>
          <td>${items.length ? `<span class="badge done">${items.length} instalado${items.length === 1 ? "" : "s"}</span>` : `<span class="badge pending">Aguardando GPS</span>`}</td>
          <td><span class="cell-truncate" title="${escapeHtml(fleet.observacao)}">${escapeHtml(fleet.observacao || "—")}</span></td>
          <td><div class="radio-inline-actions">
            <button class="stock-quick-btn primary" data-gps-install-fleet="${escapeHtml(key)}" title="Instalar equipamento do estoque nesta frota">Instalar GPS</button>
            <button class="stock-quick-btn" data-term-gps-fleet="${escapeHtml(key)}" title="Gerar termo de entrega desta frota">🖨 Termo</button>
            <button class="row-action" data-gps-fleet-edit="${escapeHtml(fleet.id)}" title="Editar frota">✎</button>
            <button class="row-action remove-member" data-gps-fleet-delete="${escapeHtml(fleet.id)}" title="Excluir frota">×</button>
          </div></td>
        </tr>`;
      }).join("") : `<tr><td colspan="7"><div class="empty-state"><strong>${fleets.length ? "Nenhuma frota encontrada" : "Nenhuma frota cadastrada para GPS ainda"}</strong>${fleets.length ? "Ajuste a busca acima." : "Cadastre somente as frotas que utilizam GPS para instalar os equipamentos diretamente do estoque."}${!fleets.length ? `<div class="radio-empty-actions"><button class="primary-button" data-gps-fleet-new>＋ Cadastrar primeira frota</button><button class="secondary-button" data-gps-install>＋ Instalar GPS do estoque</button></div>` : ""}</div></td></tr>`}
    </tbody></table></div>
    <div class="table-footer"><span>${rows.length} frota${rows.length === 1 ? "" : "s"} exibida${rows.length === 1 ? "" : "s"}</span><span>${installed} equipamento${installed === 1 ? "" : "s"} GPS em uso</span></div>`;
  } else if (isInstallations) {
    let rows = installations
      .filter(entry => !query || slug(`${entry.frota} ${entry.tipoEquipamento} ${entry.modelo} ${entry.identificadorGps} ${entry.localTrabalho} ${entry.observacao} ${entry.returnNotes}`).includes(query))
      .sort((a, b) => (Date.parse(b.updatedAt || b.installedAt || "") || 0) - (Date.parse(a.updatedAt || a.installedAt || "") || 0));
    if (state.gpsStatusFilter === "Instalado") rows = rows.filter(e => e.situacao === "Instalado");
    if (state.gpsStatusFilter === "Devolvido OK") rows = rows.filter(e => e.situacao !== "Instalado" && e.returnStatus === "Em estoque");
    if (state.gpsStatusFilter === "No Almoxarifado") rows = rows.filter(e => e.situacao !== "Instalado" && e.returnStatus === "No Almoxarifado");
    if (state.gpsStatusFilter === "Em manutenção") rows = rows.filter(e => e.situacao !== "Instalado" && e.returnStatus === "Em manutenção");
    if (state.gpsStatusFilter === "Quebrado / aguardando") rows = rows.filter(e => e.situacao !== "Instalado" && slug(e.returnStatus).includes("quebr"));
    tabBody = `<div class="toolbar">
      <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, equipamento, ID GPS ou local..."></label>
      <div class="axiagro-filters">${["Todos", "Instalado", "Devolvido OK", "No Almoxarifado", "Em manutenção", "Quebrado / aguardando"].map(v => `<button class="filter-chip ${state.gpsStatusFilter === v ? "active" : ""}" data-gps-status="${escapeHtml(v)}">${escapeHtml(v)}</button>`).join("")}</div>
      <div class="spacer"></div>
      <button class="secondary-button" data-term-gps-warehouse>🏛 Termo p/ Almoxarifado</button>
      <button class="primary-button" data-gps-install>＋ Instalar do estoque</button>
    </div>
    <div class="table-wrap"><table><thead><tr><th>Frota</th><th>Equipamento GPS</th><th>Identificação GPS</th><th>Local de trabalho</th><th>Situação</th><th>Data</th><th>Ações</th></tr></thead><tbody>
      ${rows.length ? rows.map(entry => {
        const isInstalled = entry.situacao === "Instalado";
        const dateLabel = isInstalled ? (entry.installedAt ? formatValue(entry.installedAt, "dataInstalacao") : "—") : (entry.returnedAt ? `Ret. ${new Date(entry.returnedAt).toLocaleDateString("pt-BR")}` : "—");
        const statusBadge = isInstalled ? `<span class="badge done">Instalado</span>` : entry.returnStatus === "No Almoxarifado" ? `<span class="badge">No Almoxarifado</span>` : entry.returnStatus === "Em manutenção" ? `<span class="badge progress">Em manutenção</span>` : slug(entry.returnStatus).includes("quebr") ? `<span class="badge danger">Quebrado / aguard. aprovação</span>` : `<span class="badge done">Devolvido OK</span>`;
        return `<tr>
          <td><strong>${escapeHtml(entry.frota || "—")}</strong></td>
          <td><strong>${escapeHtml(entry.tipoEquipamento || "GPS")}</strong>${entry.modelo ? `<small class="table-subline">${escapeHtml(entry.modelo)}</small>` : ""}</td>
          <td><span class="asset-identifier"><small>ID GPS</small>${escapeHtml(entry.identificadorGps || "—")}</span></td>
          <td>${escapeHtml(entry.localTrabalho || "—")}</td>
          <td>${statusBadge}${entry.returnNotes ? `<small class="table-subline">${escapeHtml(entry.returnNotes)}</small>` : ""}</td>
          <td>${escapeHtml(dateLabel)}</td>
          <td><div class="radio-inline-actions"><button class="stock-quick-btn" data-term-gps-item="${escapeHtml(entry.equipmentId || "")}" data-term-gps-fleet="${escapeHtml(entry.frota || "")}" title="Gerar termo de entrega">🖨 Termo</button>${isInstalled ? `<button class="stock-quick-btn danger" data-gps-return-install="${escapeHtml(entry.id)}">Retirar / Devolver</button>` : ""}</div></td>
        </tr>`;
      }).join("") : `<tr><td colspan="7"><div class="empty-state"><strong>${installations.length ? "Nenhuma movimentação encontrada" : "Nenhuma instalação registrada a partir do estoque"}</strong>${installations.length ? "Ajuste a busca ou o filtro." : "Cadastre os equipamentos no Estoque de GPS e clique em “＋ Instalar do estoque” para vincular à frota destinada."}</div></td></tr>`}
    </tbody></table></div>
    <div class="table-footer"><span>${rows.length} movimentações exibidas</span><span>${activeInstallations.length} instalações ativas</span></div>`;
  } else {
    let rows = all.filter(item =>
      (state.gpsTypeFilter === "Todos" || item.tipoEquipamento === state.gpsTypeFilter) &&
      (!query || slug(`${item.identificadorGps} ${item.tipoEquipamento} ${item.frota} ${item.localTrabalho} ${item.modelo} ${item.situacaoGps} ${item.observacao}`).includes(query))
    );
    if (state.gpsStatusFilter === "Em estoque") rows = rows.filter(i => i.situacaoGps === "Em estoque" || i.situacaoGps === "Retirado");
    if (state.gpsStatusFilter === "No Almoxarifado") rows = rows.filter(i => i.situacaoGps === "No Almoxarifado");
    if (state.gpsStatusFilter === "Instalado") rows = rows.filter(i => i.situacaoGps === "Instalado");
    if (state.gpsStatusFilter === "Em manutenção") rows = rows.filter(i => i.situacaoGps === "Em manutenção");
    if (state.gpsStatusFilter === "Quebrado / aguardando") rows = rows.filter(i => slug(i.situacaoGps).includes("quebr"));
    rows.sort((a, b) => {
      const order = { "Em estoque": 0, "No Almoxarifado": 1, "Instalado": 2, "Em manutenção": 3 };
      const diff = (order[a.situacaoGps] ?? 4) - (order[b.situacaoGps] ?? 4);
      return diff !== 0 ? diff : String(a.tipoEquipamento || "").localeCompare(String(b.tipoEquipamento || ""), "pt-BR") || String(a.identificadorGps || "").localeCompare(String(b.identificadorGps || ""), "pt-BR", { numeric: true });
    });
    tabBody = `<div class="toolbar">
      <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar ID GPS, modelo, frota ou local..."></label>
      <div class="document-filters">${["Todos", ...types].map(value => `<button class="filter-chip ${state.gpsTypeFilter === value ? "active" : ""}" data-gps-type="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join("")}</div>
      <div class="spacer"></div>
      <button class="secondary-button" data-term-gps-warehouse>🏛 Termo p/ Almoxarifado</button>
      <button class="secondary-button" data-gps-install>＋ Instalar em frota</button>
      <button class="primary-button" data-gps-new>＋ Cadastrar no estoque</button>
    </div>
    <div class="toolbar" style="padding-top:0">
      <div class="axiagro-filters">${[["Todos", all.length], ["Em estoque", inStock], ["No Almoxarifado", inWarehouse], ["Instalado", installed], ["Em manutenção", inMaintenance], ["Quebrado / aguardando", broken]].map(([val, cnt]) => `<button class="filter-chip ${state.gpsStatusFilter === val ? "active" : ""}" data-gps-status="${escapeHtml(val)}">${escapeHtml(val)} (${cnt})</button>`).join("")}</div>
      <div class="spacer"></div>
      <span class="badge">${rows.length} de ${all.length} equipamentos</span>
    </div>
    <div class="table-wrap"><table><thead><tr><th>Equipamento</th><th>Identificação GPS</th><th>Situação</th><th>Frota vinculada</th><th>Local atual</th><th>Data</th><th>Observação</th><th>Ações</th></tr></thead><tbody>
      ${rows.length ? rows.map(item => {
        const canInstall = isGpsAvailableInStock(item);
        const isInstalled = item.situacaoGps === "Instalado";
        const statusBadge = item.situacaoGps === "Em estoque" ? `<span class="badge done">Em estoque</span>` : item.situacaoGps === "No Almoxarifado" ? `<span class="badge">No Almoxarifado</span>` : isInstalled ? `<span class="badge progress">Instalado</span>` : item.situacaoGps === "Em manutenção" ? `<span class="badge pending">Em manutenção</span>` : slug(item.situacaoGps).includes("quebr") ? `<span class="badge danger">Quebrado / aguard.</span>` : badge(item.situacaoGps || "Em estoque");
        return `<tr>
          <td><strong>${escapeHtml(item.tipoEquipamento || "—")}</strong>${item.modelo ? `<small class="table-subline">${escapeHtml(item.modelo)}</small>` : ""}</td>
          <td><span class="asset-identifier"><small>ID GPS</small>${escapeHtml(item.identificadorGps || "—")}</span></td>
          <td>${statusBadge}</td>
          <td>${item.frota ? `<strong>Frota ${escapeHtml(item.frota)}</strong>` : "—"}</td>
          <td>${escapeHtml(item.localTrabalho || "—")}</td>
          <td>${formatValue(item.dataInstalacao, "dataInstalacao")}</td>
          <td><span class="cell-truncate" title="${escapeHtml(item.observacao)}">${escapeHtml(item.observacao || "—")}</span></td>
          <td><div class="radio-inline-actions">
            ${canInstall ? `<button class="stock-quick-btn primary" data-gps-install-item="${escapeHtml(item.id)}" title="Retirar do estoque e instalar em uma frota">Instalar</button>` : ""}
            ${isInstalled ? `<button class="stock-quick-btn danger" data-gps-return-item="${escapeHtml(item.id)}" title="Retirar da frota e devolver ao estoque ou Almoxarifado">Retirar</button>` : ""}
            <button class="stock-quick-btn" data-term-gps-item="${escapeHtml(item.id)}" title="Gerar termo de entrega">🖨 Termo</button>
            <button class="row-action" data-gps-edit="${escapeHtml(item.id)}" title="Editar equipamento">✎</button>
            <button class="row-action remove-member" data-gps-delete="${escapeHtml(item.id)}" title="Excluir equipamento">×</button>
          </div></td>
        </tr>`;
      }).join("") : `<tr><td colspan="8"><div class="empty-state"><strong>${all.length ? "Nenhum equipamento encontrado" : "Estoque de GPS ainda vazio"}</strong>${all.length ? "Ajuste a busca ou os filtros acima." : "Cadastre antenas, capacetes, monitores e volantes elétricos no Estoque de GPS. Eles ficam disponíveis até serem instalados em uma frota."}${!all.length ? `<div class="radio-empty-actions"><button class="primary-button" data-gps-new>＋ Cadastrar primeiro equipamento GPS</button></div>` : ""}</div></td></tr>`}
    </tbody></table></div>
    <div class="table-footer"><span>${rows.length} equipamento${rows.length === 1 ? "" : "s"} exibido${rows.length === 1 ? "" : "s"}</span><span>${inStock} no estoque · ${inWarehouse} no Almoxarifado · ${installed} instalados</span></div>`;
  }

  return `${pageHeading(MODULES.gpsMonitoramento.title, "Mantenha os equipamentos GPS no estoque, cadastre apenas as frotas que utilizam GPS e controle as instalações, devoluções e guarda no Almoxarifado.")}
    <div class="metrics">
      <article class="metric"><span class="label">Disponível no estoque</span><strong>${inStock + inWarehouse}</strong><small>${inStock} no estoque · ${inWarehouse} no Almoxarifado</small></article>
      <article class="metric"><span class="label">Instalados em frotas</span><strong>${installed}</strong><small>em ${installedByFleet.size} frota${installedByFleet.size === 1 ? "" : "s"} (${fleets.length} cadastrada${fleets.length === 1 ? "" : "s"})</small></article>
      <article class="metric warning"><span class="label">Em manutenção</span><strong>${inMaintenance}</strong><small>aguardando retorno à operação</small></article>
      <article class="metric ${broken ? "danger" : ""}"><span class="label">Quebrado / aguard. aprovação</span><strong>${broken}</strong><small>${all.length} equipamento${all.length === 1 ? "" : "s"} GPS no total</small></article>
    </div>
    <section class="panel axiagro-panel">
      <div class="subnav axiagro-subnav">
        <button class="${!isFleets && !isInstallations ? "active" : ""}" data-gps-tab="estoque"><span>▦</span><div><strong>Estoque de GPS</strong><small>${inStock} disp. · ${inWarehouse} almox. · ${inMaintenance} manut. · ${broken} quebr.</small></div></button>
        <button class="${isFleets ? "active" : ""}" data-gps-tab="frotas"><span>⌖</span><div><strong>Frotas com GPS</strong><small>${fleets.length} cadastradas · ${installed} itens instalados</small></div></button>
        <button class="${isInstallations ? "active" : ""}" data-gps-tab="instalacoes"><span>⌘</span><div><strong>Instalações e movimentações</strong><small>${activeInstallations.length} ativas · ${returnedInstallations.length} retiradas</small></div></button>
      </div>
      ${tabBody}
    </section>`;
}

function renderAxiagroInstallations(stock) {
  const allInstallations = stored(AXIAGRO_INSTALLATIONS_KEY, []);
  const installations = allInstallations;
  const selected = installations.find(item=>item.id===state.selectedAxiagroInstallation);
  const stockById = new Map(stock.map(item=>[item.id,item]));
  if(selected){
    const items=(selected.items||[]).map(entry=>({...entry,stock:stockById.get(entry.stockId)})).filter(entry=>entry.stock);
    return `<div class="installation-detail"><div class="team-detail-head"><button class="secondary-button" data-installation-back>← Todos os equipamentos</button><div><span class="eyebrow">Kit AXIAGRO instalado</span><h2>Frota ${escapeHtml(selected.fleet)}</h2><p>${escapeHtml(selected.description||'Equipamento')} · Frente ${escapeHtml(selected.front||'—')} · ${escapeHtml(selected.location||'Local não informado')}</p></div><div class="radio-inline-actions"><button class="primary-button" data-term-axiagro-inst="${escapeHtml(selected.id)}">🖨 Termo de entrega</button><button class="secondary-button" data-installation-edit="${selected.id}">Editar equipamento</button><button class="danger-button" data-installation-delete="${selected.id}">Excluir frota</button></div></div><div class="installation-summary"><article><span>Itens instalados</span><strong>${items.reduce((sum,item)=>sum+Number(item.quantity),0)}</strong></article><article><span>Tipos de componente</span><strong>${items.length}</strong></article><article><span>Identificados</span><strong>${items.filter(item=>item.mac||item.seal).length}</strong><small>com MAC ou lacre registrado</small></article></div><div class="team-add"><div><h3>Instalar componente</h3><p>Celulares recebem MAC e cabos USB recebem número de lacre.</p></div><button class="primary-button" data-install-item="${selected.id}">＋ Instalar componente</button></div><div class="team-members"><div class="panel-header"><div><h3>Componentes instalados</h3><p>Inventário identificado e vinculado a esta frota</p></div></div>${items.length?`<div class="table-wrap"><table><thead><tr><th>Componente</th><th>Identificação</th><th>Situação</th><th>Qtd.</th><th>Instalado em</th><th></th></tr></thead><tbody>${items.map(item=>`<tr><td><strong>${escapeHtml(item.stock.equipamento)}</strong><small class="table-subline">${escapeHtml(item.stock.modelo||'')}</small></td><td>${item.mac?`<span class="asset-identifier"><small>MAC</small>${escapeHtml(item.mac)}</span>`:item.seal?`<span class="asset-identifier"><small>Lacre</small>${escapeHtml(item.seal)}</span>`:'—'}</td><td>${badge(item.status||'OK')}</td><td>${item.quantity}</td><td>${new Date(item.installedAt).toLocaleDateString('pt-BR')}</td><td><button class="row-action remove-member" data-remove-install-item="${selected.id}|${item.entryId||item.stockId}" title="Retirar componente">×</button></td></tr>`).join('')}</tbody></table></div>`:`<div class="empty-state"><strong>Nenhum componente instalado</strong>Instale um item do estoque para montar o kit deste equipamento.</div>`}</div></div>`;
  }
  const totalInstalled=installations.reduce((sum,item)=>sum+(item.items||[]).reduce((s,entry)=>s+Number(entry.quantity),0),0);
  const installedTypes=new Set(installations.flatMap(item=>(item.items||[]).map(entry=>entry.stockId))).size;
  const availableUnits=stock.reduce((sum,item)=>sum+(Number(item.quantidade)||0),0);
  const lowStockTypes=stock.filter(item=>Number(item.quantidade)<=2).length;
  const damagedUnits=installations.reduce((sum,item)=>sum+(item.returns||[]).filter(entry=>slug(entry.status)==="danificado").reduce((total,entry)=>total+Number(entry.quantity||0),0),0);
  const fronts=[...new Set(installations.map(item=>String(item.front||"Não definida")))].sort((a,b)=>a.localeCompare(b,"pt-BR",{numeric:true}));
  const query=slug(state.query);
  const visible=installations.filter(item=>
    (state.axiagroFront==="Todas"||String(item.front||"Não definida")===state.axiagroFront)&&
    (!query||slug(`${item.fleet} ${item.front} ${item.description} ${item.location} ${item.operationalStatus} ${(item.items||[]).map(entry=>`${stockById.get(entry.stockId)?.equipamento||""} ${entry.mac||""} ${entry.seal||""}`).join(" ")}`).includes(query))
  );
  return `<div class="installations-overview"><div class="installation-overview-head"><div><span class="eyebrow">Patrimônio instalado</span><h2>Frotas e equipamentos AXIAGRO</h2><p>Consulte a situação e a localização de cada frota, veja os componentes instalados e acompanhe o estoque em tempo real.</p></div><div class="radio-inline-actions"><button class="secondary-button" data-term-new="axiagro">🖨 Termo de entrega</button>${installations.length?`<button class="danger-button" data-installation-clear-all>Limpar frotas</button>`:""}<button class="primary-button" data-installation-new>＋ Cadastrar frota</button></div></div><div class="installation-summary"><article class="installation-kpi"><span class="installation-kpi-icon">▣</span><div><small>Frotas cadastradas</small><strong>${installations.length}</strong><span>equipamentos monitorados</span></div></article><article class="installation-kpi"><span class="installation-kpi-icon green">⌁</span><div><small>Componentes instalados</small><strong>${totalInstalled}</strong><span>${installedTypes} tipos de componente em uso</span></div></article><article class="installation-kpi"><span class="installation-kpi-icon blue">▦</span><div><small>Unidades disponíveis</small><strong>${availableUnits}</strong><span>${stock.length} itens no catálogo</span></div></article><article class="installation-kpi ${damagedUnits||lowStockTypes?"attention":""}"><span class="installation-kpi-icon amber">!</span><div><small>Itens para reposição</small><strong>${damagedUnits}</strong><span>danificados · ${lowStockTypes} tipos com estoque baixo</span></div></article></div><section class="installation-fleet-panel"><div class="installation-fleet-heading"><div><span class="eyebrow">VISÃO DA OPERAÇÃO</span><h3>Equipamentos por frota</h3><p>Filtre por frente ou pesquise identificação, local e componente.</p></div><span class="badge">${visible.length} de ${installations.length} frotas</span></div><div class="installation-toolbar"><label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, local, MAC ou lacre"></label><div class="document-filters">${["Todas",...fronts].map(front=>`<button class="filter-chip ${state.axiagroFront===front?'active':''}" data-axiagro-front="${escapeHtml(front)}">${front==="Todas"?"Todas":`Frente ${escapeHtml(front)}`}</button>`).join("")}</div></div>${visible.length?`<div class="installation-grid">${visible.map(item=>{const entries=item.items||[];const count=entries.reduce((sum,entry)=>sum+Number(entry.quantity),0);const componentNames=[...new Set(entries.map(entry=>stockById.get(entry.stockId)?.equipamento).filter(Boolean))];const status=item.operationalStatus||"Em operação";const statusClass=slug(status).includes("manutenc")?"pending":slug(status).includes("indispon")?"danger":"done";return `<div class="installation-card-wrap"><button class="installation-card" data-installation-open="${escapeHtml(item.id)}"><span class="installation-card-icon">${escapeHtml(String(item.fleet).slice(-2))}</span><span class="installation-card-main"><span class="installation-card-eyebrow">AXIAGRO · FRENTE ${escapeHtml(item.front||"—")}</span><strong>Frota ${escapeHtml(item.fleet)}</strong><small>${escapeHtml(item.description||"Equipamento não informado")}</small><span class="installation-card-status ${statusClass}">${badge(status)}<span>⌖ ${escapeHtml(item.location||"Local não informado")}</span></span><span class="installation-component-list">${componentNames.length?componentNames.slice(0,3).map(name=>`<i>${escapeHtml(name)}</i>`).join(""):`<i class="empty-component">Nenhum componente instalado</i>`}${componentNames.length>3?`<i>+${componentNames.length-3}</i>`:""}</span></span><span class="installation-card-count ${count?"has-items":""}"><strong>${count}</strong><small>peças</small></span><span class="installation-card-arrow">›</span></button><button type="button" class="installation-card-delete" data-installation-delete="${escapeHtml(item.id)}" title="Excluir frota do AXIAGRO" aria-label="Excluir frota ${escapeHtml(item.fleet)}">×</button></div>`}).join("")}</div>`:`<div class="empty-state"><strong>${installations.length?"Nenhuma frota encontrada":"Nenhum equipamento cadastrado"}</strong>${installations.length?"Altere a busca ou selecione outra frente.":"Cadastre a frota para começar a acompanhar os componentes AXIAGRO."}</div>`}</section></div>`;
}

const AXIAGRO_ORDER_STAGES=["Solicitado","Aprovado","Pedido realizado","Em trânsito","Recebido","Cancelado"];
function renderAxiagroPurchaseOrders(stock){
  const orders=stored(AXIAGRO_PURCHASE_ORDERS_KEY,[]);
  const stockById=new Map(stock.map(item=>[item.id,item]));
  const query=slug(state.query);
  const filtered=orders.filter(order=>(state.purchaseOrderFilter==="Todos"||order.status===state.purchaseOrderFilter)&&(!query||slug(`${order.equipmentName} ${order.model} ${order.requester} ${order.supplier} ${order.orderNumber} ${order.notes}`).includes(query)))
    .sort((a,b)=>(Date.parse(b.updatedAt||b.requestedAt)||0)-(Date.parse(a.updatedAt||a.requestedAt)||0));
  const open=orders.filter(order=>!['Recebido','Cancelado'].includes(order.status)).length;
  const ordered=orders.filter(order=>['Pedido realizado','Em trânsito'].includes(order.status)).length;
  const received=orders.filter(order=>order.status==='Recebido').reduce((sum,order)=>sum+Number(order.quantity||0),0);
  return `<div class="purchase-orders-page"><div class="purchase-orders-intro"><div><span class="eyebrow">COMPRAS · AXIAGRO</span><h2>Pedidos e reposição</h2><p>Registre a necessidade, acompanhe cada etapa e receba a quantidade aprovada direto no estoque AXIAGRO.</p></div><button class="primary-button" data-purchase-new>＋ Registrar pedido</button></div><div class="purchase-order-summary"><article><span>Pedidos em aberto</span><strong>${open}</strong><small>aguardando conclusão</small></article><article><span>Em compra / transporte</span><strong>${ordered}</strong><small>pedido realizado ou em trânsito</small></article><article><span>Unidades recebidas</span><strong>${received}</strong><small>somadas ao estoque</small></article></div><div class="toolbar purchase-order-toolbar"><label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar item, fornecedor ou número do pedido"></label><div class="document-filters">${["Todos",...AXIAGRO_ORDER_STAGES].map(value=>`<button class="filter-chip ${state.purchaseOrderFilter===value?'active':''}" data-purchase-filter="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join("")}</div><span class="spacer"></span><span class="badge">${filtered.length} pedidos</span></div>${filtered.length?`<div class="purchase-order-list">${filtered.map(order=>{const stockItem=stockById.get(order.stockId);const stageIndex=AXIAGRO_ORDER_STAGES.indexOf(order.status);const progress=order.status==="Cancelado"?0:Math.max(0,Math.min(100,stageIndex/4*100));const terminal=["Recebido","Cancelado"].includes(order.status);return `<article class="purchase-order-card ${order.status==="Cancelado"?"cancelled":""}"><div class="purchase-order-card-head"><div><span class="eyebrow">${escapeHtml(order.requestNumber||`PED-${String(order.createdAt||"").slice(0,10).replaceAll("-","")}-${String(order.id).slice(-4)}`)}</span><h3>${escapeHtml(order.equipmentName||stockItem?.equipamento||"Item AXIAGRO")}</h3><p>${escapeHtml(order.model||stockItem?.modelo||"Modelo não informado")} · Quantidade: <strong>${escapeHtml(order.quantity)}</strong></p></div><div class="purchase-order-card-actions">${badge(order.status||"Solicitado")}<button class="row-action" data-purchase-edit="${escapeHtml(order.id)}" ${terminal?"disabled title=\"Pedido encerrado\"":"title=\"Editar pedido\""}>✎</button></div></div><div class="purchase-order-progress"><div class="purchase-order-progress-track"><i style="width:${progress}%"></i></div><div class="purchase-order-stages">${AXIAGRO_ORDER_STAGES.slice(0,5).map((stage,index)=>`<span class="${stageIndex>=index&&order.status!=="Cancelado"?"reached":""}">${stage}</span>`).join("")}</div></div><div class="purchase-order-meta"><span><small>Solicitado por</small><strong>${escapeHtml(order.requester||"—")}</strong></span><span><small>Data do pedido</small><strong>${formatValue(order.requestedAt,"dataPedido")}</strong></span><span><small>Previsão de chegada</small><strong>${formatValue(order.expectedDate,"dataPrevisao")}</strong></span><span><small>Fornecedor / OC</small><strong>${escapeHtml([order.supplier,order.orderNumber].filter(Boolean).join(" · ")||"Aguardando cotação")}</strong></span></div>${order.notes?`<p class="purchase-order-notes">${escapeHtml(order.notes)}</p>`:""}<div class="purchase-order-update"><label><span>Atualizar andamento</span><select data-purchase-status="${escapeHtml(order.id)}" ${terminal?"disabled":""}>${AXIAGRO_ORDER_STAGES.map(stage=>`<option ${order.status===stage?"selected":""}>${stage}</option>`).join("")}</select></label>${order.stockReceivedAt?`<small>✓ ${Number(order.quantity)} unidade(s) adicionada(s) ao estoque em ${new Date(order.stockReceivedAt).toLocaleDateString("pt-BR")}</small>`:terminal&&order.status==="Cancelado"?`<small>Pedido cancelado · sem entrada no estoque</small>`:""}</div></article>`}).join("")}</div>`:`<div class="empty-state purchase-order-empty"><strong>${orders.length?"Nenhum pedido encontrado":"Nenhum pedido de compra registrado"}</strong>${orders.length?"Altere a busca ou o filtro de andamento.":"Registre uma necessidade de compra para iniciar o acompanhamento."}<br>${!orders.length?`<button class="primary-button" data-purchase-new>＋ Registrar primeiro pedido</button>`:""}</div>`}</div>`;
}

function normalizeMac(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const hex = raw.replace(/[^a-fA-F0-9]/g, "").toUpperCase();
  if (hex.length === 12) return hex.match(/.{2}/g).join(":");
  return raw.toUpperCase();
}
function macKey(value) {
  return slug(value).replace(/[^a-f0-9]/g, "");
}
function primaryAxiagroPhoneStock() {
  const stock = state.data?.modules?.axiagroEstoque || [];
  return stock.find(isAxiagroPhone) || null;
}
function axiagroPhonesForStock(stockId = null) {
  const all = stored(AXIAGRO_PHONES_KEY, []);
  if (!stockId) return all;
  const primaryId = primaryAxiagroPhoneStock()?.id || "";
  return all.filter(phone => phone.stockId === stockId || (!phone.stockId && stockId === primaryId));
}
function axiagroPhoneStatsForStock(stockId) {
  const list = axiagroPhonesForStock(stockId);
  const avail = list.filter(p => p.status === "Disponível").length;
  const inst = list.filter(p => p.status === "Instalado").length;
  const broken = list.filter(p => p.status === "Quebrado").length;
  const maint = list.filter(p => p.status === "Em manutenção").length;
  return { list, total: list.length, avail, inst, broken, maint };
}
function axiagroDamagedMap(installations, stock) {
  const damagedByStock = new Map();
  const brokenMacKeysByStock = new Map();
  (stock || []).forEach(row => {
    if (!isAxiagroPhone(row)) return;
    const brokenPhones = axiagroPhonesForStock(row.id).filter(p => p.status === "Quebrado");
    if (brokenPhones.length) {
      damagedByStock.set(row.id, brokenPhones.length);
      brokenMacKeysByStock.set(row.id, new Set(brokenPhones.map(p => macKey(p.mac)).filter(Boolean)));
    }
  });
  (installations || []).forEach(installation => {
    (installation.returns || []).filter(entry => slug(entry.status) === "danificado").forEach(entry => {
      const mKey = macKey(entry.mac);
      const tracked = brokenMacKeysByStock.get(entry.stockId);
      if (mKey && tracked?.has(mKey)) return;
      damagedByStock.set(entry.stockId, (damagedByStock.get(entry.stockId) || 0) + Number(entry.quantity || 0));
    });
  });
  return damagedByStock;
}

const AXIAGRO_PHONE_MODELS = ["A03 Core", "A16"];

function renderAxiagroPhones(stockItem) {
  const stats = axiagroPhoneStatsForStock(stockItem.id);
  const currentStockQty = Number(stockItem.quantidade) || 0;
  const query = slug(state.query);
  const installations = stored(AXIAGRO_INSTALLATIONS_KEY, []);
  const instById = new Map(installations.map(item => [item.id, item]));
  const instByFleet = new Map(installations.map(item => [String(item.fleet || "").trim(), item]));
  const modelCounts = Object.fromEntries(AXIAGRO_PHONE_MODELS.map(m => [m, stats.list.filter(p => slug(p.modelo) === slug(m)).length]));
  const brokenByModel = AXIAGRO_PHONE_MODELS.map(m => `${m}: ${stats.list.filter(p => p.status === "Quebrado" && slug(p.modelo) === slug(m)).length}`).join(" · ");
  const rows = stats.list
    .filter(phone => {
      if (state.axiagroPhoneFilter !== "Todos" && phone.status !== state.axiagroPhoneFilter) return false;
      if (state.axiagroPhoneModelFilter !== "Todos" && slug(phone.modelo) !== slug(state.axiagroPhoneModelFilter)) return false;
      if (!query) return true;
      return slug(`${phone.mac} ${phone.patrimonio} ${phone.modelo} ${phone.status} ${phone.frota} ${phone.defeito} ${phone.observacao}`).includes(query);
    })
    .sort((a, b) => {
      const order = { "Quebrado": 0, "Em manutenção": 1, "Instalado": 2, "Disponível": 3 };
      const diff = (order[a.status] ?? 9) - (order[b.status] ?? 9);
      return diff !== 0 ? diff : (Date.parse(b.updatedAt || b.createdAt || "") || 0) - (Date.parse(a.updatedAt || a.createdAt || "") || 0);
    });
  const isBrokenView = state.axiagroPhoneFilter === "Quebrado";
  const showSyncBar = stats.total > 0 && currentStockQty !== stats.avail;
  return `<div class="installation-detail">
    <div class="team-detail-head">
      <button class="secondary-button" data-axiagro-phone-back>← Voltar ao estoque</button>
      <div>
        <span class="eyebrow">Estoque AXIAGRO · Controle individual</span>
        <h2>${escapeHtml(stockItem.equipamento || "Celular AXIAGRO")} · MACs e modelos</h2>
        <p>Modelos ativos: <strong>A03 Core</strong> (${modelCounts["A03 Core"]}) e <strong>A16</strong> (${modelCounts["A16"]}). Aparelhos quebrados não exigem MAC — basta informar o modelo.</p>
      </div>
      <div class="radio-inline-actions">
        <button class="secondary-button" data-term-phones-ti="${escapeHtml(stockItem.id)}">🖨 Termo p/ TI</button>
        <button class="danger-button" data-axiagro-phone-new-broken="${escapeHtml(stockItem.id)}">＋ Registrar quebrado</button>
        <button class="secondary-button" data-axiagro-phone-batch="${escapeHtml(stockItem.id)}">＋ Lote de MACs</button>
        <button class="primary-button" data-axiagro-phone-new="${escapeHtml(stockItem.id)}">＋ Cadastrar celular</button>
      </div>
    </div>
    <div class="installation-summary axiagro-phone-kpis">
      <article><span>Celulares cadastrados</span><strong>${stats.total}</strong><small>A03 Core: ${modelCounts["A03 Core"]} · A16: ${modelCounts["A16"]}</small></article>
      <article><span>Disponíveis (OK)</span><strong>${stats.avail}</strong><small>saldo no estoque: ${currentStockQty} un.</small></article>
      <article><span>Instalados em frotas</span><strong>${stats.inst}</strong><small>vinculados às instalações AXIAGRO</small></article>
      <article class="${stats.broken ? "danger" : ""}"><span>Quebrados / manutenção</span><strong>${stats.broken}</strong><small>${brokenByModel}${stats.maint ? ` · ${stats.maint} manut.` : ""}</small></article>
    </div>
    ${showSyncBar ? `<div class="phone-mac-sync-bar"><div><strong>Sincronizar quantidade do estoque com os MACs disponíveis</strong><small>O estoque geral está marcando ${currentStockQty} disponível(is), enquanto há ${stats.avail} celular(es) cadastrado(s) como Disponível (OK).</small></div><button type="button" class="primary-button" data-axiagro-phone-sync="${escapeHtml(stockItem.id)}">↻ Ajustar estoque para ${stats.avail} un.</button></div>` : ""}
    ${isBrokenView || stats.broken ? `<div class="phone-broken-callout"><div><strong>Área de telefones quebrados (${stats.broken})</strong><small>${isBrokenView ? `Separados por modelo (${brokenByModel}). Não exige MAC — basta informar o modelo (A03 Core ou A16) e o defeito.` : `Há ${stats.broken} celular(es) quebrado(s) (${brokenByModel}) separado(s) do estoque disponível.`}</small></div><div class="radio-inline-actions">${!isBrokenView ? `<button type="button" class="secondary-button" data-axiagro-phone-filter="Quebrado">Ver quebrados (${stats.broken})</button>` : ""}<button type="button" class="danger-button" data-axiagro-phone-new-broken="${escapeHtml(stockItem.id)}">＋ Registrar quebrado</button></div></div>` : ""}
    <div class="toolbar">
      <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar MAC, modelo (A03 Core / A16), patrimônio, frota ou defeito..."></label>
      <div class="axiagro-filters">${[["Todos", stats.total], ["Disponível", stats.avail], ["Instalado", stats.inst], ["Quebrado", stats.broken], ["Em manutenção", stats.maint]].map(([statusVal, count]) => `<button class="filter-chip ${state.axiagroPhoneFilter === statusVal ? "active" : ""}" data-axiagro-phone-filter="${escapeHtml(statusVal)}">${statusVal === "Todos" ? "Todos" : statusVal} (${count})</button>`).join("")}</div>
    </div>
    <div class="toolbar" style="padding-top:0">
      <div class="axiagro-filters">${[["Todos", stats.total], ...AXIAGRO_PHONE_MODELS.map(m => [m, modelCounts[m]])].map(([modelVal, count]) => `<button class="filter-chip ${state.axiagroPhoneModelFilter === modelVal ? "active" : ""}" data-axiagro-phone-model="${escapeHtml(modelVal)}">${modelVal === "Todos" ? "Todos os modelos" : `${modelVal} (${count})`}</button>`).join("")}</div>
      <div class="spacer"></div>
      <span class="badge">${rows.length} celular${rows.length === 1 ? "" : "es"}</span>
    </div>
    ${rows.length ? `<div class="table-wrap"><table><thead><tr><th>Endereço MAC</th><th>Modelo</th><th>Identificação</th><th>Situação</th><th>Frota vinculada</th><th>Defeito / Observação</th><th>Ações</th></tr></thead><tbody>
      ${rows.map(phone => {
        const linkedInst = (phone.installationId && instById.get(phone.installationId)) || (phone.frota && instByFleet.get(String(phone.frota).trim())) || null;
        const fleetCell = phone.frota
          ? (linkedInst ? `<button type="button" class="stock-quick-btn" data-axiagro-phone-go-fleet="${escapeHtml(linkedInst.id)}">Frota ${escapeHtml(phone.frota)} →</button>` : `<strong>Frota ${escapeHtml(phone.frota)}</strong>`)
          : "—";
        const statusBadge = phone.status === "Quebrado" ? `<span class="badge danger">Quebrado</span>` : phone.status === "Em manutenção" ? `<span class="badge pending">Em manutenção</span>` : phone.status === "Instalado" ? `<span class="badge progress">Instalado</span>` : `<span class="badge done">Disponível</span>`;
        const macCell = phone.mac ? `<span class="asset-identifier"><small>MAC</small>${escapeHtml(phone.mac)}</span>` : `<span class="badge danger">Sem MAC</span>`;
        const details = [phone.defeito ? `Defeito: ${phone.defeito}` : "", phone.observacao || ""].filter(Boolean).join(" · ");
        return `<tr class="${phone.status === "Quebrado" ? "row-attention" : ""}">
          <td>${macCell}</td>
          <td><strong>${escapeHtml(phone.modelo || "Não informado")}</strong></td>
          <td>${escapeHtml(phone.patrimonio || "—")}</td>
          <td>${statusBadge}</td>
          <td>${fleetCell}</td>
          <td><span class="cell-truncate" title="${escapeHtml(details)}">${escapeHtml(details || "—")}</span></td>
          <td><div class="radio-inline-actions">
            ${phone.status === "Disponível" ? `<button type="button" class="stock-quick-btn danger" data-axiagro-phone-mark-broken="${escapeHtml(phone.id)}" title="Mover celular para a lista de quebrados">Quebrado</button>` : ""}
            ${["Quebrado", "Em manutenção"].includes(phone.status) ? `<button type="button" class="stock-quick-btn primary" data-axiagro-phone-mark-ok="${escapeHtml(phone.id)}" title="Marcar celular como OK e devolver ao estoque disponível">Marcar OK</button>` : ""}
            <button type="button" class="row-action" data-axiagro-phone-edit="${escapeHtml(phone.id)}" title="Editar celular">✎</button>
            <button type="button" class="row-action remove-member" data-axiagro-phone-delete="${escapeHtml(phone.id)}" title="Excluir celular">×</button>
          </div></td>
        </tr>`;
      }).join("")}
    </tbody></table></div>` : `<div class="empty-state"><strong>${stats.total ? "Nenhum celular encontrado neste filtro" : "Nenhum celular cadastrado ainda"}</strong>${stats.total ? "Altere a busca, o filtro de situação ou o modelo acima." : "Cadastre cada celular ativo com seu MAC e modelo (A03 Core ou A16), ou clique em “＋ Registrar quebrado” para lançar telefones quebrados especificando apenas o modelo."}<div class="radio-empty-actions"><button class="primary-button" data-axiagro-phone-new="${escapeHtml(stockItem.id)}">＋ Cadastrar celular</button><button class="secondary-button" data-axiagro-phone-batch="${escapeHtml(stockItem.id)}">＋ Lote de MACs</button><button class="danger-button" data-axiagro-phone-new-broken="${escapeHtml(stockItem.id)}">＋ Registrar quebrado</button></div></div>`}
  </div>`;
}

const AXIAGRO_PLAN_OPERATIONS = ["Plantio", "Soja", "Safra", "Nonino"];
const PLANTIO_2027_SEED = [
  { equipmentType: "Plantadora", count: 3 },
  { equipmentType: "Distribuidora", count: 5 },
  { equipmentType: "Tortão", count: 3 },
  { equipmentType: "Colhedora", count: 5 },
  { equipmentType: "Trator Transbordo", count: 14 },
  { equipmentType: "Caminhão Transbordo", count: 6 },
  { equipmentType: "Vivência", count: 3 }
];
const PLANTIO_2027_SEED_AT = "2026-12-08T12:00:00.000Z";

function buildDefaultKitItemsForType(equipmentType, stock = []) {
  const isVivencia = slug(equipmentType).includes("vivencia");
  const findStock = (id, regex) => stock.find(item => item.id === id) || stock.find(item => regex.test(slug(`${item.equipamento} ${item.modelo}`)));
  if (isVivencia) {
    return [
      findStock("axiagroEstoque-10", /starlink/),
      findStock("axiagroEstoque-16", /controladora/)
    ].filter(Boolean).map(item => ({ stockId: item.id, quantity: 1 }));
  }
  return [
    findStock("axiagro-stock-smartphone-v2", /celular.*axiagro/),
    findStock("axiagroEstoque-1", /suporte.*carregador/),
    findStock("axiagroEstoque-2", /carregador.*carro/),
    findStock("axiagroEstoque-4", /tipo\s*-?\s*c/),
    findStock("axiagroEstoque-6", /fusivel/)
  ].filter(Boolean).map(item => ({ stockId: item.id, quantity: 1 }));
}

function seedPlantio2027Planning() {
  const stock = state.data?.modules?.axiagroEstoque || [];
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const deleted = new Set(stored(DELETED_AXIAGRO_PLANNING_KEY, []));
  const existingIds = new Set(plans.map(p => p.id));
  let added = 0;
  PLANTIO_2027_SEED.forEach(group => {
    const typeSlug = slug(group.equipmentType).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const kit = buildDefaultKitItemsForType(group.equipmentType, stock);
    for (let idx = 1; idx <= group.count; idx++) {
      const id = `axi-plan-p27-${typeSlug}-${idx}`;
      if (existingIds.has(id) || deleted.has(id)) continue;
      plans.push({
        id,
        operation: "Plantio",
        equipmentType: group.equipmentType,
        slotNumber: idx,
        fleet: "",
        front: "Plantio 2027",
        description: "",
        status: "Planejado",
        notes: "",
        items: kit.map(e => ({ ...e })),
        createdAt: PLANTIO_2027_SEED_AT,
        updatedAt: PLANTIO_2027_SEED_AT
      });
      existingIds.add(id);
      added++;
    }
  });
  if (added > 0) save(AXIAGRO_PLANNING_KEY, plans);
  return added;
}

function axiagroPlanLabel(plan) {
  const type = plan?.equipmentType || "Equipamento";
  const slot = plan?.slotNumber ? ` #${plan.slotNumber}` : "";
  return plan?.fleet ? `${type}${slot} · Frota ${plan.fleet}` : `${type}${slot} (sem frota)`;
}

function nextAxiagroPlanSlot(plans, operation, equipmentType) {
  const normType = slug(equipmentType || "Equipamento");
  const maxSlot = plans
    .filter(p => p.operation === operation && slug(p.equipmentType || "Equipamento") === normType)
    .reduce((max, p) => Math.max(max, Number(p.slotNumber) || 0), 0);
  return maxSlot + 1;
}

function computeAxiagroPlanDemand(stock, opFilter = "Todas") {
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const pendingPlans = plans.filter(p => p.status !== "Instalado");
  const openOrders = stored(AXIAGRO_PURCHASE_ORDERS_KEY, []).filter(o => !["Recebido", "Cancelado"].includes(o.status));
  const openOrderByStock = new Map();
  openOrders.forEach(o => openOrderByStock.set(o.stockId, (openOrderByStock.get(o.stockId) || 0) + (Number(o.quantity) || 0)));

  const perStock = new Map();
  (stock || []).forEach(item => {
    const qtyNum = Number(item.quantidade);
    perStock.set(item.id, {
      stock: item,
      byOp: { Plantio: 0, Soja: 0, Safra: 0, Nonino: 0 },
      totalPlanned: 0,
      available: Number.isFinite(qtyNum) ? Math.max(0, qtyNum) : 0,
      inOpenOrders: openOrderByStock.get(item.id) || 0
    });
  });

  pendingPlans.forEach(plan => {
    const op = AXIAGRO_PLAN_OPERATIONS.includes(plan.operation) ? plan.operation : "Safra";
    (plan.items || []).forEach(entry => {
      const qty = Math.max(0, Number(entry.quantity) || 0);
      if (!qty) return;
      const bucket = perStock.get(entry.stockId);
      if (!bucket) return;
      bucket.byOp[op] += qty;
      if (opFilter === "Todas" || opFilter === op) bucket.totalPlanned += qty;
    });
  });

  return [...perStock.values()]
    .map(row => {
      const deficitGross = Math.max(0, row.totalPlanned - row.available);
      const toBuy = Math.max(0, row.totalPlanned - row.available - row.inOpenOrders);
      const surplus = Math.max(0, row.available + row.inOpenOrders - row.totalPlanned);
      return { ...row, deficitGross, toBuy, surplus };
    })
    .filter(row => row.totalPlanned > 0)
    .sort((a, b) => b.toBuy - a.toBuy || b.totalPlanned - a.totalPlanned || String(a.stock.equipamento).localeCompare(String(b.stock.equipamento), "pt-BR"));
}

function renderAxiagroPlanning(stock) {
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const stockById = new Map((stock || []).map(item => [item.id, item]));
  const opCounts = Object.fromEntries(AXIAGRO_PLAN_OPERATIONS.map(op => [op, plans.filter(p => p.operation === op).length]));
  const query = slug(state.query);
  const demandRows = computeAxiagroPlanDemand(stock, state.axiagroPlanOp);
  const totalPlannedUnits = demandRows.reduce((s, r) => s + r.totalPlanned, 0);
  const totalToBuyUnits = demandRows.reduce((s, r) => s + r.toBuy, 0);
  const itemsNeedingBuy = demandRows.filter(r => r.toBuy > 0).length;
  const coveredUnits = Math.max(0, totalPlannedUnits - totalToBuyUnits);
  const opFilteredPlans = plans.filter(p => state.axiagroPlanOp === "Todas" || p.operation === state.axiagroPlanOp);
  const assignedCount = opFilteredPlans.filter(p => String(p.fleet || "").trim()).length;
  const pendingFleetCount = opFilteredPlans.length - assignedCount;

  const seedTypeOrder = PLANTIO_2027_SEED.map(g => g.equipmentType);
  const sortTypeName = (a, b) => {
    const ia = seedTypeOrder.indexOf(a);
    const ib = seedTypeOrder.indexOf(b);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    return String(a).localeCompare(String(b), "pt-BR");
  };

  const typeCounts = new Map();
  opFilteredPlans.forEach(p => {
    const type = p.equipmentType || "Equipamento";
    typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
  });
  const sortedTypes = [...typeCounts.keys()].sort(sortTypeName);
  const activeTypeFilter = state.axiagroPlanType !== "Todos" && typeCounts.has(state.axiagroPlanType) ? state.axiagroPlanType : "Todos";

  const scopedPlans = opFilteredPlans
    .filter(p => (activeTypeFilter === "Todos" || (p.equipmentType || "Equipamento") === activeTypeFilter) &&
      (!query || slug(`${p.operation} ${p.equipmentType || ""} ${p.slotNumber || ""} ${p.fleet} ${p.front} ${p.description} ${p.status} ${p.notes} ${(p.items || []).map(e => stockById.get(e.stockId)?.equipamento || "").join(" ")}`).includes(query)));

  const groupedMap = new Map();
  scopedPlans.forEach(plan => {
    const op = AXIAGRO_PLAN_OPERATIONS.includes(plan.operation) ? plan.operation : "Safra";
    const type = plan.equipmentType || "Equipamento";
    const key = `${op}|||${type}`;
    if (!groupedMap.has(key)) groupedMap.set(key, { operation: op, equipmentType: type, plans: [] });
    groupedMap.get(key).plans.push(plan);
  });

  const groups = [...groupedMap.values()].sort((a, b) =>
    AXIAGRO_PLAN_OPERATIONS.indexOf(a.operation) - AXIAGRO_PLAN_OPERATIONS.indexOf(b.operation) ||
    sortTypeName(a.equipmentType, b.equipmentType)
  );
  groups.forEach(group => {
    group.plans.sort((a, b) => (Number(a.slotNumber) || 999) - (Number(b.slotNumber) || 999) || String(a.fleet || "").localeCompare(String(b.fleet || ""), "pt-BR", { numeric: true }));
  });

  const fleetDatalistHtml = `<datalist id="planQuickFleetOptions">${(state.data?.modules?.frotasBusca || []).map(item => `<option value="${escapeHtml(item.frota)}">${escapeHtml(`${item.equipamento || "Equipamento"}${item.modelo ? ` · ${item.modelo}` : ""}`)}</option>`).join("")}</datalist>`;

  return `<div class="installations-overview">
    ${fleetDatalistHtml}
    <div class="installation-overview-head">
      <div>
        <span class="eyebrow">Planejamento AXIAGRO · Compras e Instalações</span>
        <h2>Planejamento · Plantio, Soja, Safra e Nonino</h2>
        <p>Cadastre os equipamentos previstos por operação e tipo (mesmo sem frota definida) para calcular a compra automaticamente e informar cada frota depois.</p>
      </div>
      <div class="radio-inline-actions">
        <button class="secondary-button" data-plan-print>🖨 Relatório p/ Gerência</button>
        <button class="secondary-button" data-plan-batch>＋ Planejar em lote</button>
        <button class="primary-button" data-plan-new>＋ Planejar equipamento</button>
      </div>
    </div>
    <div class="installation-summary axiagro-phone-kpis">
      <article><span>Equipamentos planejados</span><strong>${plans.length}</strong><small>Plantio: ${opCounts.Plantio} · Soja: ${opCounts.Soja} · Safra: ${opCounts.Safra} · Nonino: ${opCounts.Nonino}</small></article>
      <article><span>Frotas definidas${state.axiagroPlanOp !== "Todas" ? ` (${escapeHtml(state.axiagroPlanOp)})` : ""}</span><strong>${assignedCount} / ${opFilteredPlans.length}</strong><small>${pendingFleetCount ? `${pendingFleetCount} vaga${pendingFleetCount === 1 ? "" : "s"} aguardando nº de frota` : "Todas as frotas já definidas"}</small></article>
      <article><span>Componentes previstos</span><strong>${totalPlannedUnits}</strong><small>${demandRows.length} tipo${demandRows.length === 1 ? "" : "s"} · ${coveredUnits} atendido${coveredUnits === 1 ? "" : "s"} (estoque/pedido)</small></article>
      <article class="${totalToBuyUnits ? "danger" : ""}"><span>Faltando / pedir compra</span><strong>${totalToBuyUnits}</strong><small>${itemsNeedingBuy} tipo${itemsNeedingBuy === 1 ? "" : "s"} com necessidade de compra</small></article>
    </div>
    <section class="plan-section-panel">
      <div class="panel-header">
        <div>
          <h3>Resumo de materiais · Estoque × Planejado × Comprar${state.axiagroPlanOp !== "Todas" ? ` (${escapeHtml(state.axiagroPlanOp)})` : ""}</h3>
          <p>Considera somente equipamentos ainda não concluídos (Planejado / Em instalação) comparados ao saldo real do estoque e pedidos em aberto.</p>
        </div>
        <div class="axiagro-filters">${[["Todas", plans.length], ...AXIAGRO_PLAN_OPERATIONS.map(op => [op, opCounts[op]])].map(([op, cnt]) => `<button class="filter-chip ${state.axiagroPlanOp === op ? "active" : ""}" data-plan-op="${escapeHtml(op)}">${op === "Todas" ? "Todas operações" : op} (${cnt})</button>`).join("")}</div>
      </div>
      ${demandRows.length ? `<div class="table-wrap"><table><thead><tr><th>Equipamento (Estoque AXIAGRO)</th><th>Plantio</th><th>Soja</th><th>Safra</th><th>Nonino</th><th>Total previsto</th><th>Estoque atual</th><th>Em pedido</th><th>Situação / Comprar</th><th>Ação</th></tr></thead><tbody>
        ${demandRows.map(row => {
          const buyBadge = row.toBuy > 0
            ? `<span class="badge danger">Pedir ${row.toBuy} un.</span>`
            : row.deficitGross > 0
              ? `<span class="badge progress">Coberto por pedido</span>`
              : `<span class="badge done">Estoque OK (+${row.surplus})</span>`;
          return `<tr class="${row.toBuy > 0 ? "row-attention" : ""}">
            <td><strong>${escapeHtml(row.stock.equipamento)}</strong>${row.stock.modelo && row.stock.modelo !== "-" ? `<small class="table-subline">${escapeHtml(row.stock.modelo)}</small>` : ""}</td>
            <td>${row.byOp.Plantio || "—"}</td>
            <td>${row.byOp.Soja || "—"}</td>
            <td>${row.byOp.Safra || "—"}</td>
            <td>${row.byOp.Nonino || "—"}</td>
            <td><strong>${row.totalPlanned}</strong></td>
            <td><span class="badge">${row.available} disp.</span></td>
            <td>${row.inOpenOrders ? `<span class="badge progress">${row.inOpenOrders} ped.</span>` : "—"}</td>
            <td>${buyBadge}</td>
            <td>${row.toBuy > 0 ? `<button class="purchase-order" data-plan-order="${escapeHtml(row.stock.id)}|${row.toBuy}">＋ Pedir ${row.toBuy} un.</button>` : `<span class="badge done">Regular</span>`}</td>
          </tr>`;
        }).join("")}
      </tbody></table></div>` : `<div class="empty-state"><strong>Nenhum material planejado ainda</strong>Clique em <b>＋ Planejar equipamento</b> ou <b>＋ Planejar em lote</b> para informar o que será instalado em Plantio, Soja, Safra e Nonino.</div>`}
    </section>
    <section class="plan-section-panel">
      <div class="panel-header">
        <div><h3>Equipamentos e vagas planejadas (separados por tipo)</h3><p>Informe o número da frota diretamente em cada linha quando souber, ou clique em <b>⚙ Ajustar kit do grupo</b> para alterar o kit de todos os equipamentos pendentes do tipo.</p></div>
        <span class="badge">${scopedPlans.length} de ${opFilteredPlans.length} equipamentos</span>
      </div>
      <div class="toolbar">
        <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar tipo, frota, operação, frente ou componente..."></label>
        <div class="spacer"></div>
        <button class="secondary-button" data-plan-batch>＋ Planejar em lote</button>
        <button class="primary-button" data-plan-new>＋ Planejar equipamento</button>
      </div>
      ${sortedTypes.length > 1 ? `<div class="plan-type-filters"><div class="axiagro-filters">
        <button class="filter-chip ${activeTypeFilter === "Todos" ? "active" : ""}" data-plan-type="Todos">Todos os tipos (${opFilteredPlans.length})</button>
        ${sortedTypes.map(type => `<button class="filter-chip ${activeTypeFilter === type ? "active" : ""}" data-plan-type="${escapeHtml(type)}">${escapeHtml(type)} (${typeCounts.get(type)})</button>`).join("")}
      </div></div>` : ""}
      ${groups.length ? groups.map(group => {
        const opCls = slug(group.operation || "safra");
        const withFleet = group.plans.filter(p => String(p.fleet || "").trim()).length;
        const pendingInGroup = group.plans.filter(p => p.status !== "Instalado").length;
        return `<div class="plan-group-block">
          <div class="plan-group-head">
            <div class="plan-group-head-left">
              <span class="plan-op-badge ${opCls}">${escapeHtml(group.operation)}</span>
              <strong>${escapeHtml(group.equipmentType)}</strong>
              <span class="badge">${group.plans.length} equipamento${group.plans.length === 1 ? "" : "s"}</span>
              <span class="badge ${withFleet === group.plans.length ? "done" : "pending"}">${withFleet}/${group.plans.length} com frota</span>
            </div>
            <div class="radio-inline-actions">
              <button type="button" class="stock-quick-btn" data-plan-group-add="${escapeHtml(group.operation)}|${escapeHtml(group.equipmentType)}" title="Adicionar mais vagas neste tipo">＋ Vaga</button>
              <button type="button" class="stock-quick-btn ${pendingInGroup ? "primary" : ""}" data-plan-group-kit="${escapeHtml(group.operation)}|${escapeHtml(group.equipmentType)}" title="Ajustar kit de todos os equipamentos pendentes deste tipo">⚙ Ajustar kit do grupo</button>
            </div>
          </div>
          <div class="table-wrap"><table><thead><tr><th style="width:74px">Vaga</th><th style="width:185px">Frota (definir aqui)</th><th>Frente / Descrição</th><th>Kit previsto</th><th>Situação</th><th>Ações</th></tr></thead><tbody>
            ${group.plans.map((plan, idx) => {
              const slotNum = plan.slotNumber || (idx + 1);
              const isDone = plan.status === "Instalado";
              const stBadge = isDone ? `<span class="badge done">Instalado</span>` : plan.status === "Em instalação" ? `<span class="badge progress">Em instalação</span>` : `<span class="badge pending">Planejado</span>`;
              const kitChips = (plan.items || []).filter(e => Number(e.quantity) > 0).map(e => {
                const st = stockById.get(e.stockId);
                return `<span class="badge">${Number(e.quantity)}× ${escapeHtml(st?.equipamento || "Item")}</span>`;
              }).join(" ");
              const subInfo = [plan.front, plan.description, plan.notes].filter(Boolean);
              return `<tr>
                <td><strong>#${slotNum}</strong></td>
                <td><div class="plan-inline-fleet">
                  <input type="text" list="planQuickFleetOptions" value="${escapeHtml(plan.fleet || "")}" data-plan-fleet-input="${escapeHtml(plan.id)}" placeholder="Nº frota" aria-label="Frota para ${escapeHtml(group.equipmentType)} #${slotNum}">
                  <button type="button" class="stock-quick-btn ${plan.fleet ? "" : "primary"}" data-plan-fleet-save="${escapeHtml(plan.id)}" title="Salvar número da frota">OK</button>
                </div></td>
                <td>${subInfo.length ? `<strong>${escapeHtml(subInfo[0])}</strong>${subInfo.length > 1 ? `<small class="table-subline">${escapeHtml(subInfo.slice(1).join(" · "))}</small>` : ""}` : "—"}</td>
                <td><div class="axiagro-filters">${kitChips || "—"}</div></td>
                <td>${stBadge}</td>
                <td><div class="radio-inline-actions">
                  <button class="stock-quick-btn ${isDone ? "" : "primary"}" data-plan-toggle="${escapeHtml(plan.id)}" title="${isDone ? "Voltar para Planejado" : "Marcar como já instalado"}">${isDone ? "Reabrir" : "✓ Instalado"}</button>
                  <button class="row-action" data-plan-edit="${escapeHtml(plan.id)}" title="Editar planejamento">✎</button>
                  <button class="row-action remove-member" data-plan-delete="${escapeHtml(plan.id)}" title="Excluir planejamento">×</button>
                </div></td>
              </tr>`;
            }).join("")}
          </tbody></table></div>
        </div>`;
      }).join("") : `<div class="empty-state"><strong>${plans.length ? "Nenhum equipamento encontrado neste filtro" : "Nenhum equipamento planejado ainda"}</strong>${plans.length ? "Altere a operação, o tipo ou a busca acima." : "Comece cadastrando os equipamentos de Plantio, Soja, Safra e Nonino com o kit AXIAGRO previsto."}</div>`}
    </section>
  </div>`;
}

function renderAxiagroBatteries() {
  const list = stored(AXIAGRO_BATTERIES_KEY, []);
  const query = slug(state.query);
  const warehouseCount = list.filter(b => slug(b.status).includes("almox") || slug(b.status) === "disponivel").length;
  const installedCount = list.filter(b => slug(b.status).includes("instalad")).length;
  const issueCount = list.filter(b => slug(b.status).includes("manut") || slug(b.status).includes("danific")).length;
  const ilumCount = list.filter(b => slug(b.application).includes("ilumin")).length;
  const axiCount = list.filter(b => slug(b.application) === "axiagro").length;

  const frontKeyFor = b => `${b.front || "Sem frente"}${b.vivencia ? ` · Vivência ${b.vivencia}` : ""}`;
  const frontCounts = new Map();
  list.forEach(b => {
    const k = frontKeyFor(b);
    frontCounts.set(k, (frontCounts.get(k) || 0) + 1);
  });
  const sortedFronts = [...frontCounts.keys()].sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));
  const activeFront = state.axiagroBatteryFront !== "Todas" && frontCounts.has(state.axiagroBatteryFront) ? state.axiagroBatteryFront : "Todas";

  const brandCounts = new Map();
  list.forEach(b => {
    const label = `${b.brand || "Sem marca"} (${b.capacity || "—"})`;
    brandCounts.set(label, (brandCounts.get(label) || 0) + 1);
  });

  const filtered = list.filter(b => {
    if (activeFront !== "Todas" && frontKeyFor(b) !== activeFront) return false;
    if (state.axiagroBatteryApp !== "Todas" && slug(b.application) !== slug(state.axiagroBatteryApp)) return false;
    if (state.axiagroBatteryStatus !== "Todas" && slug(b.status) !== slug(state.axiagroBatteryStatus)) return false;
    if (query && !slug(`${b.front} ${b.vivencia} ${b.application} ${b.brand} ${b.capacity} ${b.voltage} ${b.cca} ${b.reserve} ${b.weight} ${b.status} ${b.notes}`).includes(query)) return false;
    return true;
  });

  const groupMap = new Map();
  filtered.forEach(b => {
    const key = frontKeyFor(b);
    if (!groupMap.has(key)) groupMap.set(key, { key, front: b.front || "Sem frente", vivencia: b.vivencia || "", items: [] });
    groupMap.get(key).items.push(b);
  });
  const groups = [...groupMap.values()].sort((a, b) => a.key.localeCompare(b.key, "pt-BR", { numeric: true }));

  const statusBadge = st => {
    const s = slug(st);
    if (s.includes("instalad")) return `<span class="badge done">Instalada na Vivência</span>`;
    if (s.includes("almox") || s === "disponivel") return `<span class="badge progress">Almoxarifado Agrícola</span>`;
    if (s.includes("manut")) return `<span class="badge pending">Em manutenção</span>`;
    return `<span class="badge danger">${escapeHtml(st || "Danificada")}</span>`;
  };

  return `<div class="installations-overview">
    <div class="installation-overview-head">
      <div>
        <span class="eyebrow">AXIAGRO · Áreas de Vivência · Baterias Estacionárias</span>
        <h2>Baterias das Áreas de Vivência</h2>
        <p>Controle individual das baterias estacionárias de Iluminação e AXIAGRO por Frente / Vivência, com situação no Almoxarifado Agrícola e emissão do Termo oficial.</p>
      </div>
      <div class="radio-inline-actions">
        <button class="secondary-button" data-battery-print-term>🖨 Termo de Entrega das Baterias</button>
        <button class="primary-button" data-battery-new>＋ Cadastrar bateria</button>
      </div>
    </div>
    <div class="installation-summary axiagro-phone-kpis">
      <article><span>Total de baterias</span><strong>${list.length}</strong><small>${ilumCount} Iluminação · ${axiCount} AXIAGRO</small></article>
      <article><span>No Almoxarifado Agrícola</span><strong>${warehouseCount}</strong><small>guardadas · sincronizadas no estoque</small></article>
      <article><span>Instaladas nas Vivências</span><strong>${installedCount}</strong><small>em operação no campo</small></article>
      <article class="${issueCount ? "danger" : ""}"><span>Manutenção / danificadas</span><strong>${issueCount}</strong><small>${issueCount ? "exigem verificação ou reposição" : "todas em perfeito estado"}</small></article>
    </div>
    <section class="plan-section-panel">
      <div class="panel-header">
        <div>
          <h3>Resumo por marca / modelo</h3>
          <div class="axiagro-filters" style="margin-top:6px">
            ${[...brandCounts.entries()].sort((a, b) => b[1] - a[1]).map(([label, qty]) => `<span class="badge">${qty}× ${escapeHtml(label)}</span>`).join("") || `<span class="badge">Nenhuma bateria cadastrada</span>`}
          </div>
        </div>
        <span class="badge">${filtered.length} de ${list.length} baterias</span>
      </div>
      <div class="toolbar">
        <label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frente, vivência, marca, capacidade ou status..."></label>
        <div class="axiagro-filters">
          ${[["Todas", list.length], ["Iluminação", ilumCount], ["AXIAGRO", axiCount]].map(([app, cnt]) => `<button class="filter-chip ${state.axiagroBatteryApp === app ? "active" : ""}" data-battery-app="${escapeHtml(app)}">${app === "Todas" ? "Todas aplicações" : app} (${cnt})</button>`).join("")}
        </div>
        <div class="spacer"></div>
        <div class="axiagro-filters">
          ${["Todas", "Almoxarifado Agrícola", "Instalada na Vivência", "Em manutenção", "Danificada"].map(st => `<button class="filter-chip ${state.axiagroBatteryStatus === st ? "active" : ""}" data-battery-status="${escapeHtml(st)}">${st === "Todas" ? "Todas situações" : st === "Almoxarifado Agrícola" ? "Almoxarifado" : st === "Instalada na Vivência" ? "Instaladas" : st}</button>`).join("")}
        </div>
      </div>
      ${sortedFronts.length > 1 ? `<div class="plan-type-filters"><div class="axiagro-filters">
        <button class="filter-chip ${activeFront === "Todas" ? "active" : ""}" data-battery-front="Todas">Todas as vivências (${list.length})</button>
        ${sortedFronts.map(fk => `<button class="filter-chip ${activeFront === fk ? "active" : ""}" data-battery-front="${escapeHtml(fk)}">${escapeHtml(fk)} (${frontCounts.get(fk)})</button>`).join("")}
      </div></div>` : ""}
      ${groups.length ? groups.map(group => {
        const ilumItems = group.items.filter(b => slug(b.application).includes("ilumin")).sort((a, b) => (Number(a.number) || 99) - (Number(b.number) || 99));
        const axiItems = group.items.filter(b => !slug(b.application).includes("ilumin")).sort((a, b) => (Number(a.number) || 99) - (Number(b.number) || 99));
        const inAlmox = group.items.filter(b => slug(b.status).includes("almox") || slug(b.status) === "disponivel").length;
        const subsections = [
          { title: `${group.front.toUpperCase()}${group.vivencia ? ` – VIVÊNCIA ${group.vivencia}` : ""} · ILUMINAÇÃO`, app: "Iluminação", items: ilumItems },
          { title: `${group.front.toUpperCase()} · AXIAGRO`, app: "AXIAGRO", items: axiItems }
        ].filter(s => s.items.length);
        return `<div class="plan-group-block">
          <div class="plan-group-head">
            <div class="plan-group-head-left">
              <span class="plan-op-badge plantio">${escapeHtml(group.front)}</span>
              <strong>${group.vivencia ? `Vivência ${escapeHtml(group.vivencia)}` : "Sem vivência vinculada"}</strong>
              <span class="badge">${group.items.length} bateria${group.items.length === 1 ? "" : "s"} (${ilumItems.length} Ilum. · ${axiItems.length} AXIAGRO)</span>
              <span class="badge ${inAlmox === group.items.length ? "progress" : "done"}">${inAlmox} no Almox. · ${group.items.length - inAlmox} em campo/outros</span>
            </div>
            <div class="radio-inline-actions">
              <button type="button" class="stock-quick-btn" data-battery-new-group="${escapeHtml(group.front)}|${escapeHtml(group.vivencia)}">＋ Bateria</button>
              <button type="button" class="stock-quick-btn ${inAlmox ? "primary" : ""}" data-battery-group-status="${escapeHtml(group.front)}|${escapeHtml(group.vivencia)}|${inAlmox ? "Instalada na Vivência" : "Almoxarifado Agrícola"}">${inAlmox ? "⚡ Instalar todas na Vivência" : "📦 Guardar todas no Almox."}</button>
            </div>
          </div>
          ${subsections.map(sub => `
            <div class="battery-subhead"><span>${escapeHtml(sub.title)}</span><small>${sub.items.length} bateria${sub.items.length === 1 ? "" : "s"}</small></div>
            <div class="table-wrap"><table><thead><tr><th style="width:52px">Nº</th><th>Marca / Modelo</th><th>Capacidade</th><th>Tensão</th><th>CCA / Corrente</th><th>Reserva / RC</th><th>Tipo</th><th>Peso</th><th>Situação</th><th>Ações</th></tr></thead><tbody>
              ${sub.items.map((bat, idx) => {
                const isAlmox = slug(bat.status).includes("almox") || slug(bat.status) === "disponivel";
                return `<tr>
                  <td><strong>${bat.number || (idx + 1)}</strong></td>
                  <td><strong>${escapeHtml(bat.brand || "—")}</strong>${bat.notes ? `<small class="table-subline">${escapeHtml(bat.notes)}</small>` : ""}</td>
                  <td>${escapeHtml(bat.capacity || "—")}</td>
                  <td>${escapeHtml(bat.voltage || "12V")}</td>
                  <td>${escapeHtml(bat.cca || "—")}</td>
                  <td>${escapeHtml(bat.reserve || "—")}</td>
                  <td>${escapeHtml(bat.type || "Estacionária")}</td>
                  <td>${escapeHtml(bat.weight || "—")}</td>
                  <td>${statusBadge(bat.status)}</td>
                  <td><div class="radio-inline-actions">
                    <button type="button" class="stock-quick-btn ${isAlmox ? "primary" : ""}" data-battery-toggle="${escapeHtml(bat.id)}" title="${isAlmox ? "Marcar como instalada na Vivência" : "Devolver para o Almoxarifado Agrícola"}">${isAlmox ? "⚡ Instalar" : "📦 Almox."}</button>
                    <button type="button" class="row-action" data-battery-edit="${escapeHtml(bat.id)}" title="Editar bateria">✎</button>
                    <button type="button" class="row-action remove-member" data-battery-delete="${escapeHtml(bat.id)}" title="Excluir bateria">×</button>
                  </div></td>
                </tr>`;
              }).join("")}
            </tbody></table></div>
          `).join("")}
        </div>`;
      }).join("") : `<div class="empty-state"><strong>Nenhuma bateria encontrada neste filtro</strong>Altere a busca ou os filtros acima, ou clique em <b>＋ Cadastrar bateria</b>.</div>`}
    </section>
    <div class="battery-auth-banner">
      <strong>Regra de retirada no Almoxarifado Agrícola (Termo Oficial)</strong>
      Retirada autorizada somente para <b>Gutemberg Gomes Do Nascimento (Matrícula: 622671)</b> e <b>Marcos Vinicius Evaristo Santos (Matrícula: 624025)</b>, mediante solicitação e confirmação prévia via e-mail: <b>axiagro.cambui@usinacambui.com.br</b>.
    </div>
  </div>`;
}

function renderAxiagro() {
  ensureAxiagroBatteryStock();
  const controls = state.data.modules.axiagroControle || [];
  const stock = state.data.modules.axiagroEstoque || [];
  const duplicateValues = field => { const counts=new Map(); controls.forEach(row=>{const value=slug(row[field]);if(value)counts.set(value,(counts.get(value)||0)+1)});return new Set([...counts].filter(([,count])=>count>1).map(([value])=>value)); };
  const duplicateMacs = duplicateValues("mac"); const duplicateSeals = duplicateValues("numeroLacre");
  const issuesFor = row => { const issues=[]; if(slug(row.statusCelular).includes("no controle"))issues.push("Sem controle"); if(row.fusivel==="X"||slug(row.fusivel)==="-")issues.push("Fusível"); if(row.statusAparelho==="-"||isBlank(row.statusAparelho))issues.push("Aparelho"); if(/verificar|reforma|nao encontrado|não encontrado/i.test(`${row.statusSuporte} ${row.observacao}`))issues.push("Suporte"); if(!row.mac)issues.push("Sem MAC"); if(duplicateMacs.has(slug(row.mac)))issues.push("MAC duplicado"); if(duplicateSeals.has(slug(row.numeroLacre)))issues.push("Lacre duplicado"); return issues; };
  const enriched = controls.map(row=>({...row,_issues:issuesFor(row)}));
  const active = controls.filter(row => ["ativo","campo","controle"].includes(slug(row.statusCelular))).length;
  const noControl = controls.filter(row => slug(row.statusCelular).includes("no controle")).length;
  const attention = enriched.filter(row => row._issues.length).length;
  const installations=stored(AXIAGRO_INSTALLATIONS_KEY,[]);
  const installedByStock=new Map();
  installations.forEach(installation=>{(installation.items||[]).forEach(entry=>installedByStock.set(entry.stockId,(installedByStock.get(entry.stockId)||0)+Number(entry.quantity||0)));});
  const damagedByStock=axiagroDamagedMap(installations,stock);
  [AXIAGRO_BATTERY_STOCK_150_ID, AXIAGRO_BATTERY_STOCK_400_ID].forEach(batStockId => {
    const bStats = axiagroBatteryStatsForStock(batStockId);
    installedByStock.set(batStockId, (installedByStock.get(batStockId) || 0) + bStats.installed);
    if (bStats.damaged) damagedByStock.set(batStockId, (damagedByStock.get(batStockId) || 0) + bStats.damaged);
  });
  const knownStock = stock.filter(row => Number.isFinite(Number(row.quantidade)));
  const totalStock = knownStock.reduce((sum,row) => sum + Number(row.quantidade), 0);
  const lowStock = knownStock.filter(row => Number(row.quantidade) <= 2).length;
  const query = slug(state.query);
  let controlRows = enriched.filter(row => !query || slug(Object.values(row).join(" ")).includes(query));
  let stockRows = stock.filter(row => !query || slug(Object.values(row).join(" ")).includes(query));
  if(state.axiagroFilter==="Atenção")controlRows=controlRows.filter(row=>row._issues.length);
  if(state.axiagroFilter==="Campo")controlRows=controlRows.filter(row=>slug(row.statusCelular)==="campo");
  if(state.axiagroFilter==="Controle")controlRows=controlRows.filter(row=>slug(row.statusCelular)==="controle");
  if(state.axiagroFilter==="Sem controle")controlRows=controlRows.filter(row=>slug(row.statusCelular).includes("no controle"));
  if(state.axiagroFilter==="Duplicados")controlRows=controlRows.filter(row=>duplicateMacs.has(slug(row.mac))||duplicateSeals.has(slug(row.numeroLacre)));
  if(state.axiagroFilter==="Sem estoque")stockRows=stockRows.filter(row=>Number(row.quantidade)===0);
  if(state.axiagroFilter==="Estoque baixo")stockRows=stockRows.filter(row=>Number(row.quantidade)>0&&Number(row.quantidade)<=2);
  if(state.axiagroFilter==="Disponível")stockRows=stockRows.filter(row=>Number(row.quantidade)>2);
  const controlColumns = MODULES.axiagroControle.columns;
  const stockColumns = MODULES.axiagroEstoque.columns;
  const isControl = state.axiagroTab === "controle";
  const isInstallation = state.axiagroTab === "instalacoes";
  const isPlanning = state.axiagroTab === "planejamento";
  const isBatteries = state.axiagroTab === "baterias";
  const isPurchaseOrders = state.axiagroTab === "pedidos";
  const selectedPhoneStock = !isInstallation && !isPlanning && !isBatteries && !isPurchaseOrders && !isControl && state.axiagroPhoneStockId ? stock.find(item => item.id === state.axiagroPhoneStockId) : null;
  const rows = isControl ? controlRows : stockRows;
  const columns = isControl ? controlColumns : stockColumns;
  const module = isControl ? "axiagroControle" : "axiagroEstoque";
  const installedTotal=installations.reduce((sum,item)=>sum+(item.items||[]).reduce((total,entry)=>total+Number(entry.quantity),0),0); const damagedTotal=[...damagedByStock.values()].reduce((sum,value)=>sum+value,0);
  const planList = stored(AXIAGRO_PLANNING_KEY, []);
  const planToBuy = computeAxiagroPlanDemand(stock, "Todas").reduce((s, r) => s + r.toBuy, 0);
  const batStatsAll = axiagroBatteryStatsForStock();
  return `${pageHeading("Gestão AXIAGRO", "Controle os componentes instalados por frota, baterias das áreas de vivência, planejamento (Plantio, Soja, Safra e Nonino) e compras.")}
    <div class="metrics axiagro-metrics">
      <article class="metric"><span class="label">Frotas com AXIAGRO</span><strong>${installations.length}</strong><small>equipamentos cadastrados nas instalações</small></article>
      <article class="metric"><span class="label">Componentes instalados</span><strong>${installedTotal}</strong><small>celulares, cabos e acessórios em uso</small></article>
      <article class="metric"><span class="label">Itens disponíveis</span><strong>${totalStock}</strong><small>${stock.length} tipos no catálogo · ${batStatsAll.warehouse} baterias no almox.</small></article>
      <article class="metric danger"><span class="label">Danificados / pedir</span><strong>${damagedTotal}</strong><small>${planToBuy ? `${planToBuy} un. faltando no planejamento` : `${lowStock} tipos com estoque baixo`}</small></article>
    </div>
    <section class="panel axiagro-panel">
      <div class="subnav axiagro-subnav-5"><button class="${isInstallation ? "active" : ""}" data-axiagro-tab="instalacoes"><span>⌘</span><div><strong>Instalações</strong><small>${installations.length} frotas</small></div></button><button class="${state.axiagroTab==="estoque" ? "active" : ""}" data-axiagro-tab="estoque"><span>▦</span><div><strong>Estoque AXIAGRO</strong><small>${stock.length} tipos de componente</small></div></button><button class="${isBatteries ? "active" : ""}" data-axiagro-tab="baterias"><span>🔋</span><div><strong>Baterias · Vivências</strong><small>${batStatsAll.total} baterias · ${batStatsAll.warehouse} almox.</small></div></button><button class="${isPlanning ? "active" : ""}" data-axiagro-tab="planejamento"><span>◷</span><div><strong>Planejamento</strong><small>${planList.length} equip. · ${planToBuy ? `${planToBuy} p/ pedir` : "estoque OK"}</small></div></button><button class="${isPurchaseOrders ? "active" : ""}" data-axiagro-tab="pedidos"><span>▤</span><div><strong>Pedidos de compra</strong><small>${stored(AXIAGRO_PURCHASE_ORDERS_KEY,[]).filter(order=>!['Recebido','Cancelado'].includes(order.status)).length} em aberto</small></div></button></div>
      ${isInstallation?renderAxiagroInstallations(stock):isBatteries?renderAxiagroBatteries():isPlanning?renderAxiagroPlanning(stock):isPurchaseOrders?renderAxiagroPurchaseOrders(stock):selectedPhoneStock?renderAxiagroPhones(selectedPhoneStock):`<div class="toolbar"><label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar equipamento ou modelo..."></label><div class="axiagro-filters">${["Todos","Sem estoque","Estoque baixo","Disponível"].map(value=>`<button class="filter-chip ${state.axiagroFilter===value?'active':''}" data-axiagro-filter="${value}">${value}</button>`).join('')}</div><div class="spacer"></div><button class="secondary-button" data-term-new="axiagro">🖨 Termo de entrega</button><button class="primary-button" data-axiagro-new="${module}">＋ Adicionar item</button></div>
      <div class="table-wrap"><table><thead><tr><th>Equipamento</th><th>Modelo</th><th>Disponível</th><th>Instalado</th><th>Danificado</th><th>Ação</th><th></th></tr></thead><tbody>
        ${rows.length ? rows.map(row => {const available=Number(row.quantidade)||0;const installed=installedByStock.get(row.id)||0;const damaged=damagedByStock.get(row.id)||0;const isPhone=isAxiagroPhone(row);const phoneStats=isPhone?axiagroPhoneStatsForStock(row.id):null;const isBattery=isAxiagroBatteryStock(row);const batStats=isBattery?axiagroBatteryStatsForStock(row.id):null;const rowAttr=isPhone?`class="phone-stock-row" data-axiagro-phone-open="${escapeHtml(row.id)}"`:isBattery?`class="phone-stock-row" data-axiagro-tab-open="baterias"`:`data-open="${module}|${row.id}"`;return `<tr ${rowAttr}><td><strong>${escapeHtml(row.equipamento)}</strong>${isPhone?`<small class="table-subline">📱 ${phoneStats.total} MAC${phoneStats.total===1?'':'s'} cadastrado${phoneStats.total===1?'':'s'}${phoneStats.broken?` · ${phoneStats.broken} quebrado${phoneStats.broken===1?'':'s'}`:''} · clique para gerenciar</small>`:isBattery?`<small class="table-subline">🔋 ${batStats.total} cadastrada${batStats.total===1?'':'s'} (${batStats.warehouse} no Almoxarifado Agrícola · ${batStats.installed} em vivências) · clique para gerenciar</small>`:''}</td><td>${escapeHtml(row.modelo||'—')}</td><td>${badge(available>0?`${available} disponível`:'Sem estoque')}</td><td><span class="badge">${installed} instalado${installed===1?'':'s'}</span></td><td>${damaged?`<span class="badge danger">${damaged} danificado${damaged===1?'':'s'}</span>`:'<span class="badge done">0</span>'}</td><td><div class="radio-inline-actions">${isPhone?`<button class="stock-quick-btn primary" data-axiagro-phone-open="${escapeHtml(row.id)}">📱 MACs (${phoneStats.total})</button>${phoneStats.broken?`<button class="stock-quick-btn danger" data-axiagro-phone-open-broken="${escapeHtml(row.id)}">Quebrados (${phoneStats.broken})</button>`:''}`:isBattery?`<button class="stock-quick-btn primary" data-axiagro-tab-open="baterias">🔋 Ver baterias (${batStats.total})</button>`:''}${damaged||available<=2?`<button class="purchase-order" data-purchase-new="${row.id}">＋ Registrar pedido</button>`:(!isPhone&&!isBattery?'<span class="badge done">Regular</span>':'')}</div></td><td><button class="row-action" data-edit="${module}|${row.id}" aria-label="Editar">•••</button></td></tr>`}).join("") : `<tr><td colspan="7"><div class="empty-state"><strong>Nenhum registro encontrado</strong>Ajuste sua busca ou o filtro.</div></td></tr>`}
      </tbody></table></div><div class="table-footer"><span>${rows.length} registros exibidos</span><span>${isControl?`${attention} controles exigem revisão`:`${lowStock} itens precisam de reposição`}</span></div>`}
    </section>`;
}

function isRadioMainItem(item) {
  return ["veicular", "portatil"].includes(slug(item?.tipo)) || /\br[aá]dio\b/i.test(String(item?.item || item?.itemName || ""));
}

function renderRadios() {
  const fleets = state.data.modules.radios || [];
  const stock = stored(RADIO_STOCK_KEY, []);
  const installations = stored(RADIO_INSTALLATIONS_KEY, []);
  const activeInstallations = installations.filter(entry => entry.situacao === "Instalado");
  const returnedInstallations = installations.filter(entry => entry.situacao !== "Instalado");
  const installedByStock = new Map();
  const activeByFleet = new Map();
  installations.forEach(entry => {
    const qty = Number(entry.quantidade) || 0;
    if (entry.situacao === "Instalado") {
      installedByStock.set(entry.stockId, (installedByStock.get(entry.stockId) || 0) + qty);
      const fleetKey = String(entry.frota || "").trim();
      if (fleetKey) activeByFleet.set(fleetKey, (activeByFleet.get(fleetKey) || 0) + qty);
    }
  });
  const withRadio = fleets.filter(row => slug(row.possuiRadio) === "sim").length;
  const availableUnits = stock.reduce((sum, item) => sum + (Number(item.quantidade) || 0), 0);
  const maintenanceUnits = stock.reduce((sum, item) => sum + (Number(item.emManutencao) || 0), 0);
  const brokenUnits = stock.reduce((sum, item) => sum + (Number(item.quebradoAguardando) || 0), 0);
  const installedUnits = activeInstallations.reduce((sum, entry) => sum + (Number(entry.quantidade) || 0), 0);
  const lowStockCount = stock.filter(item => (Number(item.quantidade) || 0) <= (Number(item.minimo) ?? 2)).length;
  const query = slug(state.query);
  const isStock = state.radioTab === "estoque";
  const isInstallations = state.radioTab === "instalacoes";

  let tabBody = "";
  if (isStock) {
    let stockRows = stock.filter(item => !query || slug(`${item.item} ${item.tipo} ${item.modelo} ${item.observacao}`).includes(query));
    if (state.radioFilter === "Disponível") stockRows = stockRows.filter(item => (Number(item.quantidade) || 0) > (Number(item.minimo) ?? 2));
    if (state.radioFilter === "Estoque baixo") stockRows = stockRows.filter(item => { const q = Number(item.quantidade) || 0; const min = Number(item.minimo) ?? 2; return q > 0 && q <= min; });
    if (state.radioFilter === "Sem estoque") stockRows = stockRows.filter(item => (Number(item.quantidade) || 0) === 0);
    if (state.radioFilter === "Em manutenção") stockRows = stockRows.filter(item => (Number(item.emManutencao) || 0) > 0);
    if (state.radioFilter === "Quebrado / aguardando") stockRows = stockRows.filter(item => (Number(item.quebradoAguardando) || 0) > 0);
    tabBody = `<div class="toolbar"><label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar item, tipo ou modelo..."></label><div class="axiagro-filters">${["Todos", "Disponível", "Estoque baixo", "Sem estoque", "Em manutenção", "Quebrado / aguardando"].map(value => `<button class="filter-chip ${state.radioFilter === value ? "active" : ""}" data-radio-filter="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join("")}</div><div class="spacer"></div><button class="secondary-button" data-term-new="radio">🖨 Termo de entrega</button><button class="primary-button" data-radio-stock-new>＋ Cadastrar item</button></div>
      <div class="table-wrap"><table><thead><tr><th>Item</th><th>Tipo</th><th>Modelo</th><th>Disponível</th><th>Instalado</th><th>Em manutenção</th><th>Quebrado / aguard. aprovação</th><th>Ações</th></tr></thead><tbody>
        ${stockRows.length ? stockRows.map(item => {
          const available = Number(item.quantidade) || 0;
          const min = Number(item.minimo ?? 2);
          const installed = installedByStock.get(item.id) || 0;
          const inMaint = Number(item.emManutencao) || 0;
          const broken = Number(item.quebradoAguardando) || 0;
          const stockBadge = available === 0 ? `<span class="badge danger">Sem estoque</span>` : available <= min ? `<span class="badge pending">${available} disponível</span>` : `<span class="badge done">${available} disponível</span>`;
          return `<tr><td><strong>${escapeHtml(item.item)}</strong>${item.observacao ? `<small class="table-subline">${escapeHtml(item.observacao)}</small>` : ""}</td><td>${escapeHtml(item.tipo || "—")}</td><td>${escapeHtml(item.modelo || "—")}</td><td>${stockBadge}</td><td><span class="badge">${installed} instalado${installed === 1 ? "" : "s"}</span></td><td>${inMaint ? `<span class="badge progress">${inMaint} em manutenção</span>` : `<span class="badge">0</span>`}</td><td>${broken ? `<span class="badge danger">${broken} aguardando aprovação</span>` : `<span class="badge">0</span>`}</td><td><div class="radio-inline-actions"><button class="stock-quick-btn" data-radio-stock-add="${escapeHtml(item.id)}" title="Dar entrada de +1 unidade no estoque disponível">＋1</button><button class="stock-quick-btn primary" data-radio-install-stock="${escapeHtml(item.id)}" ${available <= 0 ? "disabled title=\"Sem saldo disponível no estoque\"" : "title=\"Tirar do estoque e instalar em uma frota\""}>Instalar</button><button class="row-action" data-radio-stock-edit="${escapeHtml(item.id)}" title="Editar quantidades (disponível, manutenção e quebrado)">✎</button></div></td></tr>`;
        }).join("") : `<tr><td colspan="8"><div class="empty-state"><strong>${stock.length ? "Nenhum item encontrado" : "Estoque de rádios ainda vazio"}</strong>${stock.length ? "Ajuste a busca ou o filtro selecionado." : "Cadastre seus rádios e acessórios no estoque para dar baixa automática ao instalar nas frotas."}${!stock.length ? `<div class="radio-empty-actions"><button class="primary-button" data-radio-stock-new>＋ Cadastrar primeiro item</button><button class="secondary-button" data-radio-stock-seed>＋ Carregar itens padrão (zerados)</button></div>` : ""}</div></td></tr>`}
      </tbody></table></div><div class="table-footer"><span>${stockRows.length} itens exibidos</span><span>${maintenanceUnits} em manutenção · ${brokenUnits} quebrados aguardando aprovação</span></div>`;
  } else if (isInstallations) {
    let rows = installations.filter(entry => !query || slug(`${entry.frota} ${entry.descricao} ${entry.setor} ${entry.itemName} ${entry.modelo} ${entry.identificador} ${entry.observacao} ${entry.returnNotes}`).includes(query))
      .sort((a, b) => (Date.parse(b.updatedAt || b.installedAt || "") || 0) - (Date.parse(a.updatedAt || a.installedAt || "") || 0));
    const retKind = entry => {
      const s = slug(entry.returnStatus || entry.situacao);
      if (s === "ok") return "ok";
      if (s.includes("manutenc")) return "manutencao";
      if (s.includes("quebr") || s.includes("aprov") || s.includes("danific")) return "quebrado";
      return "outro";
    };
    if (state.radioFilter === "Instalado") rows = rows.filter(entry => entry.situacao === "Instalado");
    if (state.radioFilter === "Retirado (OK)") rows = rows.filter(entry => entry.situacao !== "Instalado" && retKind(entry) === "ok");
    if (state.radioFilter === "Em manutenção") rows = rows.filter(entry => entry.situacao !== "Instalado" && retKind(entry) === "manutencao");
    if (state.radioFilter === "Quebrado / aguardando") rows = rows.filter(entry => entry.situacao !== "Instalado" && retKind(entry) === "quebrado");
    tabBody = `<div class="toolbar"><label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, item, identificador ou setor..."></label><div class="axiagro-filters">${["Todos", "Instalado", "Retirado (OK)", "Em manutenção", "Quebrado / aguardando"].map(value => `<button class="filter-chip ${state.radioFilter === value ? "active" : ""}" data-radio-filter="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join("")}</div><div class="spacer"></div><button class="secondary-button" data-term-new="radio">🖨 Termo de entrega</button><button class="primary-button" data-radio-install>＋ Instalar do estoque</button></div>
      <div class="table-wrap"><table><thead><tr><th>Frota</th><th>Item do estoque</th><th>Identificador</th><th>Setor</th><th>Qtd.</th><th>Situação</th><th>Data</th><th>Ação</th></tr></thead><tbody>
        ${rows.length ? rows.map(entry => {
          const isInstalled = entry.situacao === "Instalado";
          const kind = retKind(entry);
          const dateLabel = isInstalled ? (entry.installedAt ? new Date(entry.installedAt).toLocaleDateString("pt-BR") : "—") : (entry.returnedAt ? `Ret. ${new Date(entry.returnedAt).toLocaleDateString("pt-BR")}` : "—");
          const statusBadge = isInstalled ? `<span class="badge done">Instalado</span>` : kind === "manutencao" ? `<span class="badge progress">Em manutenção</span>` : kind === "quebrado" ? `<span class="badge danger">Quebrado / aguard. aprovação</span>` : `<span class="badge">Devolvido OK</span>`;
          const destLabel = kind === "ok" ? "Voltou ao estoque" : kind === "manutencao" ? "Em manutenção" : "Aguardando aprovação";
          return `<tr><td><strong>${escapeHtml(entry.frota || "—")}</strong>${entry.descricao ? `<small class="table-subline">${escapeHtml(entry.descricao)}</small>` : ""}</td><td><strong>${escapeHtml(entry.itemName || "Item de rádio")}</strong>${entry.modelo || entry.tipo ? `<small class="table-subline">${escapeHtml([entry.tipo, entry.modelo].filter(Boolean).join(" · "))}</small>` : ""}</td><td>${entry.identificador ? `<span class="asset-identifier"><small>ID</small>${escapeHtml(entry.identificador)}</span>` : "—"}</td><td>${escapeHtml(entry.setor || "—")}</td><td>${escapeHtml(entry.quantidade || 1)}</td><td>${statusBadge}${entry.returnNotes ? `<small class="table-subline">${escapeHtml(entry.returnNotes)}</small>` : ""}</td><td>${escapeHtml(dateLabel)}</td><td><div class="radio-inline-actions"><button class="stock-quick-btn" data-term-radio-inst="${escapeHtml(entry.id)}" title="Gerar termo de entrega/retirada">🖨 Termo</button>${isInstalled ? `<button class="stock-quick-btn danger" data-radio-return="${escapeHtml(entry.id)}">Retirar / Devolver</button>` : `<span class="badge">${destLabel}</span>`}</div></td></tr>`;
        }).join("") : `<tr><td colspan="8"><div class="empty-state"><strong>${installations.length ? "Nenhuma movimentação encontrada" : "Nenhuma instalação feita a partir do estoque"}</strong>${installations.length ? "Altere a busca ou o filtro." : "Cadastre itens no Estoque de rádios e clique em Instalar do estoque para dar baixa automática."}</div></td></tr>`}
      </tbody></table></div><div class="table-footer"><span>${rows.length} movimentações exibidas</span><span>${activeInstallations.length} instalações ativas</span></div>`;
  } else {
    let rows = fleets.filter(row => !query || slug(Object.values(row).join(" ")).includes(query));
    if (state.radioFilter === "Instalados") rows = rows.filter(row => slug(row.possuiRadio) === "sim");
    if (state.radioFilter === "Pendentes") rows = rows.filter(row => slug(row.possuiRadio) !== "sim");
    if (state.radioFilter === "Veicular") rows = rows.filter(row => slug(row.tipo).includes("veicular"));
    if (state.radioFilter === "Portátil") rows = rows.filter(row => slug(row.tipo).includes("portatil"));
    const pageSize = Number(state.pageSize) || 25;
    const pages = Math.max(1, Math.ceil(rows.length / pageSize));
    if (state.page > pages) state.page = pages;
    const visible = rows.slice((state.page - 1) * pageSize, state.page * pageSize);
    tabBody = `<div class="toolbar"><label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar frota, identificador, setor ou descrição..."></label><div class="axiagro-filters">${["Todos", "Pendentes", "Instalados", "Veicular", "Portátil"].map(value => `<button class="filter-chip ${state.radioFilter === value ? "active" : ""}" data-radio-filter="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join("")}</div><div class="spacer"></div><button class="secondary-button" data-term-new="radio">🖨 Termo de entrega</button><button class="secondary-button" data-radio-record-new>＋ Novo registro</button><button class="primary-button" data-radio-install>＋ Instalar do estoque</button></div>
      <div class="table-wrap"><table><thead><tr><th>Frota</th><th>Identificador</th><th>Descrição</th><th>Setor</th><th>Possui rádio</th><th>Carregador</th><th>Tipo</th><th>Estoque</th><th>Ações</th></tr></thead><tbody>
        ${visible.length ? visible.map(row => {
          const fleetKey = String(row.frota || "").trim();
          const stockCount = activeByFleet.get(fleetKey) || 0;
          return `<tr data-open="radios|${escapeHtml(row.id)}"><td><strong>${escapeHtml(row.frota || "—")}</strong></td><td>${escapeHtml(row.identificador || "—")}</td><td>${escapeHtml(row.descricao || "—")}</td><td>${escapeHtml(row.setor || "—")}</td><td>${badge(row.possuiRadio || "Não")}</td><td>${escapeHtml(row.carregador || "—")}</td><td>${escapeHtml(row.tipo || "—")}</td><td>${stockCount ? `<span class="badge done">${stockCount} item${stockCount === 1 ? "" : "s"}</span>` : `<span class="badge">—</span>`}</td><td><div class="radio-inline-actions"><button class="stock-quick-btn" data-term-radio-fleet="${escapeHtml(row.id)}" title="Gerar termo de entrega/retirada desta frota">🖨 Termo</button><button class="stock-quick-btn primary" data-radio-install-fleet="${escapeHtml(row.id)}" title="Retirar item do estoque e instalar nesta frota">Instalar</button><button class="row-action" data-edit="radios|${escapeHtml(row.id)}" aria-label="Editar">•••</button></div></td></tr>`;
        }).join("") : `<tr><td colspan="9"><div class="empty-state"><strong>Nenhum registro encontrado</strong>Ajuste sua busca ou o filtro.</div></td></tr>`}
      </tbody></table></div>
      <div class="table-footer"><span>Exibindo ${rows.length ? (state.page - 1) * pageSize + 1 : 0}–${Math.min(state.page * pageSize, rows.length)} de ${rows.length}</span><div class="pagination"><select data-page-size>${[25, 50, 100].map(size => `<option value="${size}" ${pageSize === size ? "selected" : ""}>${size}/pág</option>`).join("")}</select><button data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>‹</button><span class="badge">${state.page} / ${pages}</span><button data-page="${state.page + 1}" ${state.page >= pages ? "disabled" : ""}>›</button></div></div>`;
  }

  return `${pageHeading("Controle de rádios", "Gerencie o estoque de itens de rádio, dê baixa automática ao instalar nas frotas e acompanhe manutenção e itens quebrados.")}
    <div class="metrics">
      <article class="metric"><span class="label">Frotas com rádio (Sim)</span><strong>${withRadio}</strong><small>${fleets.length - withRadio} pendente${fleets.length - withRadio === 1 ? "" : "s"} de instalação</small></article>
      <article class="metric"><span class="label">Disponível no estoque</span><strong>${availableUnits}</strong><small>${stock.length} tipo${stock.length === 1 ? "" : "s"} · ${lowStockCount} baixo/zerado</small></article>
      <article class="metric warning"><span class="label">Em manutenção</span><strong>${maintenanceUnits}</strong><small>${installedUnits} instalado${installedUnits === 1 ? "" : "s"} nas frotas</small></article>
      <article class="metric ${brokenUnits ? "danger" : ""}"><span class="label">Quebrado / aguard. aprovação</span><strong>${brokenUnits}</strong><small>itens aguardando aprovação</small></article>
    </div>
    <section class="panel axiagro-panel">
      <div class="subnav axiagro-subnav">
        <button class="${!isStock && !isInstallations ? "active" : ""}" data-radio-tab="controle"><span>⌁</span><div><strong>Frotas e rádios</strong><small>${withRadio} instaladas · ${fleets.length - withRadio} pendentes</small></div></button>
        <button class="${isStock ? "active" : ""}" data-radio-tab="estoque"><span>▦</span><div><strong>Estoque de rádios</strong><small>${availableUnits} disp. · ${maintenanceUnits} manut. · ${brokenUnits} quebr.</small></div></button>
        <button class="${isInstallations ? "active" : ""}" data-radio-tab="instalacoes"><span>⌘</span><div><strong>Instalações do estoque</strong><small>${activeInstallations.length} ativas · ${returnedInstallations.length} retiradas</small></div></button>
      </div>
      ${tabBody}
    </section>`;
}

function renderTeams(source) {
  const teams = stored(TEAMS_KEY, []);
  const employeeById = new Map(source.map(employee => [employee.id, employee]));
  const selected = teams.find(team => team.id === state.selectedTeam);
  if (selected) {
    const members = (selected.members || []).map(id => employeeById.get(id)).filter(Boolean);
    const available = source.filter(employee => !(selected.members || []).includes(employee.id));
    const capacity = Number(selected.capacity) || 0;
    const occupancy = capacity ? Math.min(100, Math.round(members.length / capacity * 100)) : 0;
    const memberTeams = new Map(); teams.forEach(team => (team.members || []).forEach(id => { const list = memberTeams.get(id) || []; list.push(team); memberTeams.set(id, list); }));
    const conflicts = members.filter(employee => (memberTeams.get(employee.id) || []).length > 1).length;
    const inactive = members.filter(employee => slug(employee.situacao) !== "ativo").length;
    const memberQuery = slug(state.teamQuery);
    const visibleMembers = members.filter(employee => !memberQuery || slug(`${employee.nome} ${employee.cadastro} ${employee.cargo} ${employee.local}`).includes(memberQuery));
    return `<div class="team-detail-head"><button class="secondary-button" data-team-back>← Todas as equipes</button><div><span class="eyebrow">Equipe personalizada</span><h2>${escapeHtml(selected.name)}</h2><p>${escapeHtml(selected.location || "Local não definido")}${selected.leader ? ` · Responsável: ${escapeHtml(selected.leader)}` : ""}</p><div class="team-meta"><span>${badge(selected.status || "Ativa")}</span><span>${escapeHtml(selected.shift || "Não informado")}</span>${capacity ? `<span>${members.length}/${capacity} vagas</span>` : ""}</div></div><div class="heading-actions"><button class="secondary-button" data-team-export="${selected.id}">Exportar CSV</button><button class="secondary-button" data-team-duplicate="${selected.id}">Duplicar</button><button class="secondary-button" data-team-edit="${selected.id}">Editar equipe</button><button class="danger-button" data-team-delete="${selected.id}">Apagar lista</button></div></div>
      <div class="team-kpis"><article><span>Integrantes</span><strong>${members.length}</strong><small>${capacity ? `${occupancy}% da capacidade` : "sem limite definido"}</small></article><article class="${conflicts ? "warning" : ""}"><span>Em outras equipes</span><strong>${conflicts}</strong><small>possíveis conflitos de escala</small></article><article class="${inactive ? "warning" : ""}"><span>Fora de atividade</span><strong>${inactive}</strong><small>férias, afastados ou inativos</small></article><article><span>Cargos</span><strong>${new Set(members.map(item=>item.cargo).filter(Boolean)).size}</strong><small>funções diferentes</small></article></div>
      ${selected.description ? `<div class="team-note">${escapeHtml(selected.description)}</div>` : ""}
      <div class="team-add"><div><h3>Adicionar funcionário</h3><p>Busque por nome ou cadastro. O sistema também identifica vínculos com outras equipes.</p></div><div class="team-search"><input id="teamEmployeeSearch" list="team-employee-options" placeholder="Nome ou número do cadastro"><datalist id="team-employee-options">${available.map(employee=>`<option value="${escapeHtml(employee.nome)}">${escapeHtml(employee.cadastro)} · ${escapeHtml(employee.cargo)} · ${escapeHtml(employee.local)}</option>`).join("")}</datalist><button class="primary-button" data-team-add="${selected.id}">Adicionar</button></div></div>
      <div class="team-members"><div class="panel-header"><div><h3>Integrantes</h3><p>${visibleMembers.length} de ${members.length} funcionários</p></div><label class="field-inline team-member-filter"><span>⌕</span><input data-team-member-search type="search" value="${escapeHtml(state.teamQuery)}" placeholder="Filtrar integrantes..."></label></div>${members.length ? `<div class="table-wrap"><table><thead><tr><th>Cadastro</th><th>Funcionário</th><th>Cargo</th><th>Local atual</th><th>Situação</th><th>Escala</th><th></th></tr></thead><tbody>${visibleMembers.map(employee=>{const links=memberTeams.get(employee.id)||[];return `<tr data-open="funcionarios|${employee.id}"><td>${escapeHtml(employee.cadastro)}</td><td><strong>${escapeHtml(employee.nome)}</strong></td><td>${escapeHtml(employee.cargo)}</td><td>${escapeHtml(employee.local)}</td><td>${badge(employee.situacao)}</td><td>${links.length>1?`<span class="badge pending">${links.length} equipes</span>`:`<span class="badge done">Exclusiva</span>`}</td><td><button class="row-action remove-member" data-team-remove="${selected.id}|${employee.id}" title="Remover somente desta lista">×</button></td></tr>`}).join("")}</tbody></table></div>${!visibleMembers.length?`<div class="empty-state"><strong>Nenhum integrante encontrado</strong>Limpe o filtro para ver todos.</div>`:""}` : `<div class="empty-state"><strong>Equipe sem integrantes</strong>Digite o nome de um funcionário acima para começar.</div>`}</div>`;
  }
  const allAssignments = teams.flatMap(team => team.members || []);
  const assigned = new Set(allAssignments).size;
  const duplicates = allAssignments.length - assigned;
  const query = slug(state.teamQuery);
  const filtered = teams.filter(team => (!query || slug(`${team.name} ${team.location} ${team.leader}`).includes(query)) && (state.teamStatus === "Todas" || (team.status || "Ativa") === state.teamStatus));
  return `<div class="team-overview"><div class="team-overview-head"><div><span class="eyebrow">Central de equipes</span><h2>Equipes personalizadas</h2><p>Planeje grupos, acompanhe capacidade e identifique conflitos sem alterar a base.</p></div><button class="primary-button" data-team-new>＋ Nova equipe</button></div>${teams.length ? `<div class="team-summary"><article><span>Equipes</span><strong>${teams.length}</strong></article><article><span>Pessoas escaladas</span><strong>${assigned}</strong></article><article><span>Disponíveis</span><strong>${Math.max(0,source.length-assigned)}</strong></article><article class="${duplicates?"warning":""}"><span>Dupla alocação</span><strong>${duplicates}</strong></article></div><div class="team-toolbar"><label class="field-inline"><span>⌕</span><input data-team-search type="search" value="${escapeHtml(state.teamQuery)}" placeholder="Buscar equipe, local ou responsável"></label><label class="field-inline"><span>Situação</span><select data-team-status><option>Todas</option>${["Ativa","Planejada","Suspensa","Encerrada"].map(value=>`<option ${state.teamStatus===value?"selected":""}>${value}</option>`).join("")}</select></label><span class="badge">${filtered.length} resultados</span></div><div class="team-grid">${filtered.map(team=>{const members=(team.members||[]).map(id=>employeeById.get(id)).filter(Boolean);const capacity=Number(team.capacity)||0;return `<article class="team-card"><button class="team-card-main" data-team-open="${team.id}"><span class="team-avatar">${escapeHtml(team.name.slice(0,2).toUpperCase())}</span><div><strong>${escapeHtml(team.name)}</strong><small>${escapeHtml(team.location || "Sem local de referência")}</small><div class="team-meta"><span>${badge(team.status||"Ativa")}</span><span>${escapeHtml(team.shift||"Não informado")}</span></div></div><span class="team-size"><strong>${members.length}${capacity?`/${capacity}`:""}</strong><small>pessoas</small></span></button><footer><span>${team.leader ? `Responsável: ${escapeHtml(team.leader)}` : "Sem responsável"}</span><div><button class="row-action" data-team-duplicate="${team.id}" title="Duplicar equipe">⧉</button><button class="row-action" data-team-edit="${team.id}" title="Editar equipe">✎</button><button class="row-action" data-team-delete="${team.id}" title="Apagar lista">×</button></div></footer></article>`}).join("")}</div>${!filtered.length?`<div class="empty-state"><strong>Nenhuma equipe encontrada</strong>Ajuste a busca ou o filtro de situação.</div>`:""}` : `<div class="empty-state team-empty"><strong>Nenhuma equipe personalizada</strong>Crie uma lista e adicione funcionários usando os nomes já cadastrados.<br><button class="primary-button" data-team-new>＋ Criar primeira equipe</button></div>`}</div>`;
}

function renderEmployees() {
  const source = state.data.modules.funcionarios || [];
  const locations = [...new Set(source.map(row => row.local).filter(Boolean))].sort((a,b) => a.localeCompare(b,"pt-BR"));
  const areas = [...new Set(source.map(row => row.area).filter(Boolean))];
  const query = slug(state.query);
  let rows = source.filter(row => !query || slug(Object.values(row).join(" ")).includes(query));
  if (state.employeeLocation !== "Todos") rows = rows.filter(row => row.local === state.employeeLocation);
  const locationStats = locations.map(local => {
    const list = source.filter(row => row.local === local);
    const roles = new Set(list.map(row => row.cargo).filter(Boolean));
    return { local, count: list.length, roles: roles.size, area: list[0]?.area || "" };
  }).sort((a,b) => b.count-a.count);
  const recent = source.filter(row => String(row.admissao).endsWith("2026")).length;
  const pageSize = 30;
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  state.page = Math.min(state.page, pages);
  const visible = rows.slice((state.page-1)*pageSize, state.page*pageSize);
  const columns = MODULES.funcionarios.columns;
  return `${pageHeading("Distribuição de funcionários", "Organize a equipe por local de trabalho, consulte a base de ativos e cadastre novos colaboradores.")}
    <div class="metrics employee-metrics"><article class="metric"><span class="label">Funcionários ativos</span><strong>${source.filter(row=>slug(row.situacao)==="ativo").length}</strong><small>${source.length} registros na base</small></article><article class="metric"><span class="label">Locais de trabalho</span><strong>${locations.length}</strong><small>equipes distribuídas por operação</small></article><article class="metric"><span class="label">Áreas</span><strong>${areas.length}</strong><small>${areas.map(escapeHtml).join(" e ")}</small></article><article class="metric"><span class="label">Admissões em 2026</span><strong>${recent}</strong><small>colaboradores admitidos no ano</small></article></div>
    <section class="panel employee-panel">
      <div class="toolbar employee-toolbar">${state.employeeView !== "teams" ? `<label class="field-inline"><span>⌕</span><input data-local-search type="search" value="${escapeHtml(state.query)}" placeholder="Buscar nome, cadastro ou cargo"></label><label class="field-inline"><span>Local</span><select data-location-filter><option>Todos</option>${locations.map(local=>`<option ${state.employeeLocation===local?"selected":""}>${escapeHtml(local)}</option>`).join("")}</select></label>` : `<span class="badge">Listas personalizadas não alteram a base de funcionários</span>`}<div class="spacer"></div><div class="view-toggle employee-views"><button class="${state.employeeView==="locations"?"active":""}" data-employee-view="locations" title="Locais">▦</button><button class="${state.employeeView==="list"?"active":""}" data-employee-view="list" title="Lista completa">▤</button><button class="${state.employeeView==="teams"?"active":""}" data-employee-view="teams" title="Equipes personalizadas">♙</button></div>${state.employeeView !== "teams" ? `<span class="badge">${rows.length} funcionários</span>` : ""}</div>
      ${state.employeeView === "teams" ? renderTeams(source) : state.employeeView === "locations" && state.employeeLocation === "Todos" ? `<div class="location-grid">${locationStats.map((item,index)=>`<button class="location-card" data-employee-location="${escapeHtml(item.local)}"><span class="location-index">${String(index+1).padStart(2,"0")}</span><div><strong>${escapeHtml(item.local)}</strong><small>${escapeHtml(item.area)}</small></div><span class="location-count"><strong>${item.count}</strong><small>pessoas</small></span><div class="location-bar"><i style="width:${item.count/locationStats[0].count*100}%"></i></div><footer>${item.roles} cargos diferentes <b>Ver equipe →</b></footer></button>`).join("")}</div>` : `<div class="employee-context">${state.employeeLocation !== "Todos" ? `<button class="secondary-button" data-clear-location>← Todos os locais</button><div><span class="eyebrow">Equipe selecionada</span><h3>${escapeHtml(state.employeeLocation)}</h3></div>` : `<div><span class="eyebrow">Base completa</span><h3>Todos os funcionários</h3></div>`}</div><div class="table-wrap"><table><thead><tr>${columns.map(column=>`<th>${LABELS[column]}</th>`).join("")}<th></th></tr></thead><tbody>${visible.map(row=>`<tr data-open="funcionarios|${row.id}">${columns.map(column=>`<td><span class="cell-truncate" title="${escapeHtml(row[column])}">${column === "situacao" ? badge(row[column]) : formatValue(row[column],column)}</span></td>`).join("")}<td><button class="row-action" data-edit="funcionarios|${row.id}" aria-label="Editar">•••</button></td></tr>`).join("")}</tbody></table></div><div class="table-footer"><span>Exibindo ${rows.length?(state.page-1)*pageSize+1:0}–${Math.min(state.page*pageSize,rows.length)} de ${rows.length}</span><div class="pagination"><button data-page="${state.page-1}" ${state.page<=1?"disabled":""}>‹</button><span class="badge">${state.page} / ${pages}</span><button data-page="${state.page+1}" ${state.page>=pages?"disabled":""}>›</button></div></div>`}
    </section>`;
}

function renderRaw() {
  if (!state.rawSheet) {
    return `${pageHeading(MODULES.raw.title, MODULES.raw.description, false)}<div class="sheet-grid">${state.data.rawSheets.map((sheet, index) => `<button class="sheet-card" data-raw-sheet="${index}"><strong>${escapeHtml(sheet.name)}</strong><span>${sheet.rows.length} linhas com dados · ${sheet.maxColumn} colunas</span></button>`).join("")}</div>`;
  }
  const sheet = state.data.rawSheets[state.rawSheet.index];
  const maxCols = Math.max(...sheet.rows.map(row => row.values.length));
  const letters = Array.from({ length: maxCols }, (_, i) => {
    let n = i + 1, text = ""; while (n) { n--; text = String.fromCharCode(65 + (n % 26)) + text; n = Math.floor(n / 26); } return text;
  });
  return `${pageHeading(sheet.name, `${sheet.rows.length} linhas importadas da aba original.`, false)}<div style="margin-bottom:12px"><button class="secondary-button" data-back-raw>← Voltar às abas</button></div><section class="panel"><div class="table-wrap"><table class="raw-table"><thead><tr><th>Linha</th>${letters.map(l => `<th>${l}</th>`).join("")}</tr></thead><tbody>${sheet.rows.map(row => `<tr><td>${row.row}</td>${letters.map((_, i) => `<td>${formatValue(row.values[i] || "", "raw")}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`;
}

function rebuildDataFromLocal() {
  if (!state.baseModules || !state.data) return;
  state.data.modules = Object.fromEntries(
    Object.entries(state.baseModules).map(([mod, rows]) => [mod, Array.isArray(rows) ? rows.map(row => ({ ...row })) : rows])
  );
  applyLocalChanges();
  ensureAxiagroPhoneStock();
  ensureAxiagroBatteryStock();
}

function isUserEditing() {
  if (document.querySelector("dialog[open]")) return true;
  const el = document.activeElement;
  if (!el || el === document.body) return false;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || Boolean(el.isContentEditable);
}

function flushPendingCloudRender() {
  if (!state.pendingCloudRender || isUserEditing()) return;
  state.pendingCloudRender = false;
  const scrollY = window.scrollY;
  render();
  window.scrollTo(0, scrollY);
}

window.onCloudSyncUpdate = (incoming = []) => {
  try {
    rebuildDataFromLocal();
    localStorage.removeItem("entressafra-v1-pending-notifications");
    if (Array.isArray(incoming) && incoming.length) notifyIncomingChanges(incoming);
    else renderNotificationCenter();
    if (isUserEditing()) {
      state.pendingCloudRender = true;
      return;
    }
    state.pendingCloudRender = false;
    const scrollY = window.scrollY;
    render();
    window.scrollTo(0, scrollY);
  } catch (error) {
    console.warn("Falha ao atualizar visualização em tempo real:", error);
  }
};

function render() {
  state.pendingCloudRender = false;
  $("#breadcrumb").textContent = MODULES[state.route].label;
  $("#newRecordButton").classList.toggle("hidden", ["dashboard", "analytics", "deadlines", "quality", "search", "axiagro", "radios", "curvaS", "tacografos", "gpsMonitoramento", "frotasBusca", "activity", "raw"].includes(state.route));
  const special = { dashboard: renderDashboard, analytics: renderAnalytics, deadlines: renderDeadlines, quality: renderQuality, search: renderGlobalSearch, plantio: renderPlantio, caminhoesInfo: renderTruckDocuments, tacografos: renderTacographs, gpsMonitoramento: renderGpsMonitoring, radios: renderRadios, axiagro: renderAxiagro, curvaS: renderCurvaS, funcionarios: renderEmployees, activity: renderActivity, raw: renderRaw };
  $("#app").innerHTML = special[state.route] ? special[state.route]() : renderModule(state.route);
  if(!["dashboard","analytics","deadlines","quality","search","activity","raw"].includes(state.route)){
    const anchor=$("#app .metrics, #app .module-summary, #app .page-heading");
    anchor?.insertAdjacentHTML("afterend",renderProgressInsights(state.route));
  }
  bindViewEvents();
  renderNotificationCenter();
  if (state.checklistStage && $("#checklistStageDialog")?.open) renderChecklistStageModal();
}

const MODULE_CHECKLIST_FIELDS = {
  carretasReforma: ["limpezaSeco", "limpezaPipa", "porcasFaltantes", "parafusosFaltantes", "lubrificacao", "calibracao", "pneus"],
  caminhoesReforma: ["limpeza"],
  caminhoesInfo: ["possuiCrlv", "antt", "placaDianteira", "placaTraseira", "pintura", "adesivo", "dnit", "der", "tara", "radio"],
  carretasInfo: ["possuiCrlv", "antt", "situacaoPlaca", "lacre", "numeroDianteiro", "numeros", "adesivoVeiculoLongo", "faixaParachoque", "faixaRefletiva", "cordaLonas", "caboSeguranca"],
  radios: ["possuiRadio", "carregador"]
};
const CHECKLIST_SUGGESTION_FIELDS = new Set([
  "limpezaSeco", "limpezaPipa", "lubrificacao", "calibracao", "pneus", "limpeza",
  "situacaoPlaca", "lacre", "numeroDianteiro", "numeros", "adesivoVeiculoLongo",
  "faixaParachoque", "faixaRefletiva", "cordaLonas", "caboSeguranca",
  "pintura", "adesivo", "placaDianteira", "placaTraseira", "antt", "possuiCrlv", "dnit", "der", "radio"
]);

function classifyChecklistField(field, value) {
  if (isBlank(value) || String(value).trim() === "-") return "unknown";
  const text = String(value).trim();
  const norm = slug(text);
  if (["porcasFaltantes", "parafusosFaltantes"].includes(field)) {
    const num = Number(text.replace(",", "."));
    if (Number.isFinite(num)) return num === 0 ? "done" : "pending";
    if (/^(ok|nao|nenhum|sem falta|zero|0)$/.test(norm)) return "done";
    return "pending";
  }
  if (/^(nao|sem\b|pend|danific|quebr|pintar|verificar|ilegivel|venc|falta|trocar|ruim|retirado|acidente|x$)/.test(norm) || /\b(nao|pendente|danificado|quebrado|sem lacre|sem placa|faltando|pintar|verificar|vencido|ilegivel)\b/.test(norm)) {
    return "pending";
  }
  if (/\b(andamento|manutenc|aguard|parcial|orcamento)\b/.test(norm)) return "progress";
  if (/\b(ok|sim|feito|realizado|conclu|em dia|regular|bom|nova|novo|calibrado|lubrificado|trocado|pintado|instalado|ativo)\b/.test(norm)) {
    return "done";
  }
  return "done";
}

function renderChecklistBreakdown(route, rows) {
  if (route === "radios" && state.radioTab !== "controle") return "";
  const fields = MODULE_CHECKLIST_FIELDS[route];
  if (!fields?.length || !rows.length) return "";
  const total = rows.length;
  const cards = fields.map(field => {
    const counts = { done: 0, progress: 0, pending: 0, unknown: 0 };
    rows.forEach(row => counts[classifyChecklistField(field, row[field])]++);
    const pct = key => Math.round(counts[key] / total * 100);
    const donePct = pct("done"), progPct = pct("progress"), pendPct = pct("pending");
    const isMissingCounter = ["porcasFaltantes", "parafusosFaltantes"].includes(field);
    const metaParts = [
      `<b>${counts.done}/${total}</b> ${isMissingCounter ? "OK" : "realizados"}`
    ];
    if (counts.progress) metaParts.push(`${counts.progress} em and.`);
    if (counts.pending) metaParts.push(`${counts.pending} ${isMissingCounter ? "com falta" : "pend."}`);
    if (counts.unknown) metaParts.push(`${counts.unknown} sem info`);
    return `<button type="button" class="progress-checklist-card" data-checklist-stage="${escapeHtml(route)}|${escapeHtml(field)}"><div class="progress-checklist-top"><span>${escapeHtml(LABELS[field] || field)}</span><strong>${donePct}%</strong></div><div class="progress-stacked-bar"><i class="done" style="width:${donePct}%"></i><i class="progress" style="width:${progPct}%"></i><i class="pending" style="width:${pendPct}%"></i></div><div class="progress-checklist-meta">${metaParts.join(" · ")}</div><span class="progress-checklist-hint">Clique para ver frotas →</span></button>`;
  }).join("");
  const reportBtn = route === "carretasReforma"
    ? `<button type="button" class="stock-quick-btn primary" data-trailer-report>🖨 Relatório impresso das etapas</button>`
    : "";
  return `<div class="progress-checklist"><div class="progress-checklist-head"><strong>Andamento por etapa e itens preenchidos</strong><div class="progress-checklist-head-actions"><span>${fields.length} ${fields.length === 1 ? "item monitorado" : "itens monitorados"}</span>${reportBtn}</div></div><div class="progress-checklist-grid">${cards}</div></div>`;
}

function checklistStageRows(route, field, bucket = "done", queryText = "") {
  const source = state.data?.modules?.[route] || [];
  const counts = { done: 0, progress: 0, pending: 0, unknown: 0, all: source.length };
  const classified = source.map(row => {
    const kind = classifyChecklistField(field, row[field]);
    counts[kind] += 1;
    return { row, kind };
  });
  const q = slug(queryText);
  const rows = classified
    .filter(({ row, kind }) => {
      if (bucket !== "all" && kind !== bucket) return false;
      if (!q) return true;
      return slug(`${row.frota} ${row.placa} ${row.funcao} ${row.localizacao} ${row.setor} ${row.status} ${row[field]} ${row.pendencias}`).includes(q);
    })
    .sort((a, b) => String(a.row.frota || "").localeCompare(String(b.row.frota || ""), "pt-BR", { numeric: true }));
  return { counts, rows };
}

function openChecklistStageModal(route, field) {
  if (!route || !field) return;
  state.checklistStage = { route, field, bucket: "done", query: "" };
  if ($("#checklistStageSearch")) $("#checklistStageSearch").value = "";
  renderChecklistStageModal();
  $("#checklistStageDialog")?.showModal();
}

function renderChecklistStageModal() {
  const ctx = state.checklistStage;
  if (!ctx) return;
  const { route, field, bucket, query } = ctx;
  const moduleLabel = MODULES[route]?.label || route;
  const fieldLabel = LABELS[field] || field;
  const isMissingCounter = ["porcasFaltantes", "parafusosFaltantes"].includes(field);
  const { counts, rows } = checklistStageRows(route, field, bucket, query);

  if ($("#checklistStageEyebrow")) $("#checklistStageEyebrow").textContent = `ANDAMENTO POR ETAPA · ${moduleLabel.toUpperCase()}`;
  if ($("#checklistStageTitle")) $("#checklistStageTitle").textContent = fieldLabel;
  if ($("#checklistStageCounter")) $("#checklistStageCounter").textContent = `${rows.length} de ${counts.all} frotas`;

  const filterDefs = [
    ["done", isMissingCounter ? `OK (${counts.done})` : `Feitas (${counts.done})`],
    ["progress", `Em andamento (${counts.progress})`],
    ["pending", isMissingCounter ? `Com falta (${counts.pending})` : `Pendentes (${counts.pending})`],
    ["unknown", `Sem info (${counts.unknown})`],
    ["all", `Todas (${counts.all})`]
  ];
  const filtersEl = $("#checklistStageFilters");
  if (filtersEl) {
    filtersEl.innerHTML = filterDefs.map(([key, label]) =>
      `<button type="button" class="filter-chip ${bucket === key ? "active" : ""}" data-stage-bucket="${key}">${escapeHtml(label)}</button>`
    ).join("");
  }

  const bodyEl = $("#checklistStageBody");
  if (!bodyEl) return;
  if (!rows.length) {
    const emptyHint = bucket === "done" && counts.all
      ? `Nenhuma frota marcada como ${isMissingCounter ? "OK" : "feita"} em "${fieldLabel}" ainda.<br><button type="button" class="primary-button" style="margin-top:12px" data-stage-bucket="all">Ver todas as ${counts.all} frotas para editar</button>`
      : "Altere o filtro acima ou limpe a busca para visualizar outras frotas.";
    bodyEl.innerHTML = `<div class="empty-state"><strong>Nenhuma frota encontrada neste filtro</strong>${emptyHint}</div>`;
    return;
  }

  const showStatusCol = rows.some(({ row }) => "status" in row);
  bodyEl.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Frota</th><th>Placa / Descrição</th><th>Local / Setor</th><th>${escapeHtml(fieldLabel)}</th>${showStatusCol ? `<th>Situação geral</th>` : ""}<th>Pendências / Obs.</th><th>Ação</th></tr></thead><tbody>
    ${rows.map(({ row, kind }) => {
      const rawVal = isBlank(row[field]) ? "" : String(row[field]).trim();
      const stageBadgeCls = kind === "done" ? "done" : kind === "progress" ? "progress" : kind === "pending" ? "danger" : "";
      const stageDisplay = rawVal ? `<span class="badge ${stageBadgeCls}">${escapeHtml(rawVal)}</span>` : `<span class="badge">Sem info</span>`;
      const info = [row.placa, row.funcao || row.descricao || row.grupo].filter(Boolean).join(" · ");
      const loc = row.localizacao || row.setor || "—";
      const notes = row.pendencias || row.observacao || "";
      return `<tr>
        <td><strong>${escapeHtml(row.frota || "—")}</strong></td>
        <td>${escapeHtml(info || "—")}</td>
        <td>${escapeHtml(loc)}</td>
        <td>${stageDisplay}</td>
        ${showStatusCol ? `<td>${badge(row.status || normalizeStatus(row))}</td>` : ""}
        <td><span class="cell-truncate" title="${escapeHtml(notes)}">${escapeHtml(notes || "—")}</span></td>
        <td><button type="button" class="stock-quick-btn primary" data-stage-edit="${escapeHtml(route)}|${escapeHtml(row.id)}">✎ Editar</button></td>
      </tr>`;
    }).join("")}
  </tbody></table></div>`;
}

const TRAILER_REPORT_STAGES = [
  { field: "limpezaSeco", short: "Limp. Seco", label: "Limpeza a seco" },
  { field: "limpezaPipa", short: "Limp. Pipa", label: "Limpeza com pipa" },
  { field: "porcasFaltantes", short: "Porcas", label: "Porcas de roda faltantes" },
  { field: "parafusosFaltantes", short: "Parafusos", label: "Parafusos faltantes" },
  { field: "lubrificacao", short: "Lubrif.", label: "Lubrificação" },
  { field: "calibracao", short: "Calibr.", label: "Calibração" },
  { field: "pneus", short: "Pneus", label: "Pneus" }
];

const TRAILER_REPORT_SCOPE_LABELS = {
  fazendo: "Frotas sendo feitas (Em andamento ou com etapas preenchidas)",
  andamento: "Somente frotas Em andamento",
  abertas: "Frotas em aberto (Em andamento + Pendentes)",
  concluidas: "Somente frotas Concluídas (Feito)",
  todas: "Todas as frotas de reboques (completo)"
};

function trailerHasAnyStage(row) {
  return TRAILER_REPORT_STAGES.some(stage => !isBlank(row[stage.field]) && String(row[stage.field]).trim() !== "-");
}

function trailerReportRows(scope = "fazendo") {
  const all = (state.data?.modules?.carretasReforma || []).slice();
  const filtered = all.filter(row => {
    const st = normalizeStatus(row);
    if (scope === "andamento") return st === "Em andamento";
    if (scope === "abertas") return st !== "Concluído";
    if (scope === "concluidas") return st === "Concluído";
    if (scope === "todas") return true;
    return st === "Em andamento" || trailerHasAnyStage(row);
  });
  return filtered.sort((a, b) => {
    const order = { "Em andamento": 0, "Pendente": 1, "Não informado": 2, "Concluído": 3 };
    const diff = (order[normalizeStatus(a)] ?? 9) - (order[normalizeStatus(b)] ?? 9);
    if (diff !== 0) return diff;
    return String(a.frota || "").localeCompare(String(b.frota || ""), "pt-BR", { numeric: true });
  });
}

function formatTrailerStageText(field, value, showCheckboxes) {
  if (isBlank(value) || String(value).trim() === "-") {
    return { cls: "empty", text: showCheckboxes ? "☐" : "—" };
  }
  const kind = classifyChecklistField(field, value);
  const raw = String(value).trim();
  const isCounter = ["porcasFaltantes", "parafusosFaltantes"].includes(field);
  if (isCounter && Number.isFinite(Number(raw.replace(",", ".")))) {
    const num = Number(raw.replace(",", "."));
    return { cls: num === 0 ? "done" : "pending", text: num === 0 ? "✓ 0 (OK)" : `${num} falta(s)` };
  }
  return { cls: kind, text: kind === "done" ? `✓ ${raw}` : raw };
}

function renderTrailerReportPreview() {
  const scope = $("#trailerReportScope")?.value || "fazendo";
  const showCheckboxes = Boolean($("#trailerReportShowCheckboxes")?.checked);
  const rows = trailerReportRows(scope);
  const total = rows.length;
  const summaryEl = $("#trailerReportSummary");
  if (summaryEl) {
    const stageCards = TRAILER_REPORT_STAGES.map(stage => {
      const done = rows.filter(r => classifyChecklistField(stage.field, r[stage.field]) === "done").length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      return `<article><span>${escapeHtml(stage.short)}</span><strong>${done}/${total} (${pct}%)</strong></article>`;
    }).join("");
    summaryEl.innerHTML = `<article><span>Frotas no relatório</span><strong>${total}</strong></article>${stageCards}`;
  }
  const previewEl = $("#trailerReportPreview");
  if (!previewEl) return;
  if (!rows.length) {
    previewEl.innerHTML = `<div class="empty-state"><strong>Nenhuma frota neste filtro</strong>Selecione outra opção em “Frotas incluídas no relatório” (por exemplo, “Em aberto” ou “Todas as frotas”).</div>`;
    return;
  }
  previewEl.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Frota</th><th>Placa</th><th>Situação</th>${TRAILER_REPORT_STAGES.map(s => `<th>${escapeHtml(s.short)}</th>`).join("")}<th>Pendências</th></tr></thead><tbody>
    ${rows.map(row => {
      const stageCells = TRAILER_REPORT_STAGES.map(stage => {
        const cell = formatTrailerStageText(stage.field, row[stage.field], showCheckboxes);
        const badgeCls = cell.cls === "done" ? "done" : cell.cls === "progress" ? "progress" : cell.cls === "pending" ? "danger" : "";
        return `<td>${cell.cls === "empty" ? escapeHtml(cell.text) : `<span class="badge ${badgeCls}">${escapeHtml(cell.text)}</span>`}</td>`;
      }).join("");
      return `<tr><td><strong>${escapeHtml(row.frota || "—")}</strong></td><td>${escapeHtml(row.placa || "—")}</td><td>${badge(row.status || normalizeStatus(row))}</td>${stageCells}<td><span class="cell-truncate" title="${escapeHtml(row.pendencias)}">${escapeHtml(row.pendencias || "—")}</span></td></tr>`;
    }).join("")}
  </tbody></table></div>`;
}

function openTrailerReportDialog() {
  const scopeSelect = $("#trailerReportScope");
  if (scopeSelect) {
    const makingCount = trailerReportRows("fazendo").length;
    scopeSelect.value = makingCount ? "fazendo" : "abertas";
  }
  renderTrailerReportPreview();
  $("#trailerReportDialog")?.showModal();
}

function buildTrailerReportHtml({ scope = "fazendo", showCheckboxes = true, includeSignatures = true } = {}) {
  const rows = trailerReportRows(scope);
  const total = rows.length;
  const generatedAt = new Date().toLocaleString("pt-BR");
  const scopeLabel = TRAILER_REPORT_SCOPE_LABELS[scope] || TRAILER_REPORT_SCOPE_LABELS.fazendo;
  const stageStatsHtml = TRAILER_REPORT_STAGES.map(stage => {
    const done = rows.filter(r => classifyChecklistField(stage.field, r[stage.field]) === "done").length;
    const pend = rows.filter(r => classifyChecklistField(stage.field, r[stage.field]) === "pending").length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `<div class="kpi"><span>${escapeHtml(stage.label)}</span><strong>${done}/${total} <small>(${pct}%)</small></strong>${pend ? `<em>${pend} pend.</em>` : ""}</div>`;
  }).join("");
  const bodyRows = rows.map(row => {
    const notes = [row.pendencias, row.obsLubrificacao ? `Lubrif.: ${row.obsLubrificacao}` : ""].filter(Boolean).join(" · ");
    const stageTds = TRAILER_REPORT_STAGES.map(stage => {
      const cell = formatTrailerStageText(stage.field, row[stage.field], showCheckboxes);
      return `<td class="st ${cell.cls}">${escapeHtml(cell.text)}</td>`;
    }).join("");
    const stNorm = normalizeStatus(row);
    const stCls = stNorm === "Concluído" ? "done" : stNorm === "Em andamento" ? "progress" : stNorm === "Pendente" ? "pending" : "empty";
    return `<tr>
      <td class="fleet"><strong>${escapeHtml(row.frota || "—")}</strong></td>
      <td>${escapeHtml(row.placa || "—")}${row.funcao ? `<br><small>${escapeHtml(row.funcao)}</small>` : ""}</td>
      <td class="st ${stCls}">${escapeHtml(row.status || stNorm)}</td>
      <td>${escapeHtml(row.localizacao || "—")}</td>
      ${stageTds}
      <td class="notes">${escapeHtml(notes || "—")}</td>
    </tr>`;
  }).join("");
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Relatório de Reboques · Etapas de Reforma</title><style>
    @page { size: A4 landscape; margin: 9mm; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #16231f; font-size: 10px; line-height: 1.3; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; padding-bottom: 8px; border-bottom: 2px solid #1e564a; margin-bottom: 10px; }
    .head h1 { margin: 2px 0 0; font-size: 16px; color: #153c34; }
    .eyebrow { font-size: 9px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #1e564a; }
    .meta { text-align: right; font-size: 9.5px; color: #4a5a55; }
    .meta strong { color: #16231f; display: block; }
    .kpis { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-bottom: 10px; }
    .kpi { border: 1px solid #cfd9d5; border-radius: 6px; padding: 6px 7px; background: #f6faf8; }
    .kpi span { display: block; font-size: 8.5px; color: #4d5f59; font-weight: 700; }
    .kpi strong { display: block; font-size: 12px; color: #153c34; margin-top: 2px; }
    .kpi small { font-weight: 600; color: #4d5f59; font-size: 9px; }
    .kpi em { display: block; font-style: normal; font-size: 8px; color: #b43c3c; margin-top: 1px; }
    table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    thead { display: table-header-group; }
    tr { break-inside: avoid; page-break-inside: avoid; }
    th, td { border: 1px solid #cbd5d1; padding: 4.5px 5px; vertical-align: middle; word-wrap: break-word; }
    th { background: #1e564a; color: #fff; font-size: 8.5px; text-transform: uppercase; letter-spacing: .03em; text-align: left; }
    tbody tr:nth-child(even) { background: #f9fbfa; }
    td.fleet { font-size: 11px; white-space: nowrap; }
    td small { color: #5c6d67; font-size: 8.5px; }
    td.st { text-align: center; font-weight: 700; font-size: 8.5px; }
    td.st.done { background: #e6f4ee; color: #175c45; }
    td.st.progress { background: #e9f1fa; color: #1e548a; }
    td.st.pending { background: #fdecec; color: #a82828; }
    td.st.empty { color: #7a8a84; font-size: 12px; font-weight: 400; }
    td.notes { font-size: 8.5px; color: #364540; }
    .sigs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 20px; padding-top: 6px; break-inside: avoid; }
    .sig { border-top: 1px solid #3c4d48; padding-top: 4px; text-align: center; font-size: 9px; color: #4a5a55; }
    .foot { margin-top: 8px; display: flex; justify-content: space-between; font-size: 8.5px; color: #64746f; }
  </style></head><body>
    <div class="head">
      <div><div class="eyebrow">Ggomes Log · Controle EntreSafra</div><h1>Relatório de Acompanhamento de Reboques (Etapas da Reforma)</h1></div>
      <div class="meta"><strong>${escapeHtml(scopeLabel)}</strong>${total} frota${total === 1 ? "" : "s"} · Gerado em ${escapeHtml(generatedAt)}</div>
    </div>
    <div class="kpis">${stageStatsHtml}</div>
    <table>
      <colgroup>
        <col style="width:6%"><col style="width:9%"><col style="width:9%"><col style="width:8%">
        <col style="width:8%"><col style="width:8%"><col style="width:7%"><col style="width:7%"><col style="width:8%"><col style="width:7%"><col style="width:7%">
        <col style="width:16%">
      </colgroup>
      <thead><tr><th>Frota</th><th>Placa / Função</th><th>Situação</th><th>Local</th>${TRAILER_REPORT_STAGES.map(s => `<th style="text-align:center">${escapeHtml(s.short)}</th>`).join("")}<th>Pendências / Obs.</th></tr></thead>
      <tbody>${bodyRows}</tbody>
    </table>
    ${includeSignatures ? `<div class="sigs"><div class="sig">Responsável pela oficina / execução</div><div class="sig">Encarregado / conferência</div><div class="sig">Data da conferência: _____/_____/________</div></div>` : ""}
    <div class="foot"><span>Legenda: ✓ Concluído/OK · ☐ Pendente de conferência manual</span><span>Sistema EntreSafra · Reforma de carretas (reboques)</span></div>
  </body></html>`;
}

function printTrailerChecklistReport() {
  const scope = $("#trailerReportScope")?.value || "fazendo";
  const showCheckboxes = Boolean($("#trailerReportShowCheckboxes")?.checked);
  const includeSignatures = Boolean($("#trailerReportSignatures")?.checked);
  const rows = trailerReportRows(scope);
  if (!rows.length) return toast("Não há frotas neste filtro para imprimir.");
  const html = buildTrailerReportHtml({ scope, showCheckboxes, includeSignatures });
  let frame = $("#printReportFrame");
  if (!frame) {
    frame = document.createElement("iframe");
    frame.id = "printReportFrame";
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
    document.body.appendChild(frame);
  }
  const doc = frame.contentDocument || frame.contentWindow?.document;
  if (doc && frame.contentWindow) {
    doc.open();
    doc.write(html);
    doc.close();
    setTimeout(() => {
      try { frame.contentWindow.focus(); frame.contentWindow.print(); }
      catch { toast("Não foi possível abrir a janela de impressão."); }
    }, 180);
    return;
  }
  const popup = window.open("", "_blank");
  if (!popup) return toast("Libere pop-ups no navegador para imprimir o relatório.");
  popup.document.open();
  popup.document.write(html);
  popup.document.close();
  setTimeout(() => { popup.focus(); popup.print(); }, 200);
}

function exportTrailerChecklistCsv() {
  const scope = $("#trailerReportScope")?.value || "fazendo";
  const rows = trailerReportRows(scope);
  if (!rows.length) return toast("Não há frotas neste filtro para exportar.");
  const columns = ["frota", "placa", "funcao", "localizacao", "status", ...TRAILER_REPORT_STAGES.map(s => s.field), "obsLubrificacao", "pendencias", "inicio", "fim"];
  const csv = "\ufeff" + [columns.map(c => csvValue(LABELS[c] || c)).join(";"), ...rows.map(row => columns.map(c => csvValue(row[c])).join(";"))].join("\r\n");
  download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `relatorio-reboques-etapas-${new Date().toISOString().slice(0, 10)}.csv`);
  toast(`Planilha exportada com ${rows.length} reboque(s) e todas as 7 etapas.`);
}

const DEFAULT_TERM_OBSERVATION = "O(s) equipamento(s) mencionado(s) deverá(ão) ser entregue(s) no mesmo estado de conservação, limpo(s) e em conformidade com as especificações técnicas informadas em que foi(ram) retirado(s).";

function updateTermItemsCounter() {
  const rows = $$("#termItemsList .term-item-row");
  let validLines = 0;
  let totalQty = 0;
  rows.forEach(row => {
    const desc = String(row.querySelector(".term-item-desc")?.value || "").trim();
    if (!desc) return;
    validLines += 1;
    totalQty += Math.max(1, Math.floor(Number(row.querySelector(".term-item-qty")?.value) || 1));
  });
  const el = $("#termItemsCount");
  if (el) el.textContent = validLines === totalQty ? `${totalQty} item${totalQty === 1 ? "" : "s"}` : `${validLines} linha${validLines === 1 ? "" : "s"} · ${totalQty} un.`;
}

function addTermItemRow(qty = 1, description = "") {
  const list = $("#termItemsList");
  if (!list) return;
  const row = document.createElement("div");
  row.className = "term-item-row";
  row.innerHTML = `<input type="number" min="1" step="1" class="term-item-qty" value="${escapeHtml(qty || 1)}" aria-label="Quantidade" required><input type="text" class="term-item-desc" value="${escapeHtml(description || "")}" placeholder="Ex.: RÁDIO MOTOROLA – PRO 5100 · Série 103TKYJ318" aria-label="Descrição do equipamento" required><button type="button" class="row-action remove-member" data-remove-term-item title="Remover item">×</button>`;
  row.querySelector(".term-item-qty")?.addEventListener("input", updateTermItemsCounter);
  row.querySelector(".term-item-desc")?.addEventListener("input", updateTermItemsCounter);
  row.querySelector("[data-remove-term-item]")?.addEventListener("click", () => {
    if (list.children.length > 1) row.remove();
    else { row.querySelector(".term-item-qty").value = "1"; row.querySelector(".term-item-desc").value = ""; }
    updateTermItemsCounter();
  });
  list.appendChild(row);
  updateTermItemsCounter();
}

function populateTermStockPicker() {
  const select = $("#termStockPicker");
  if (!select) return;
  const gpsList = stored(GPS_EQUIPMENT_KEY, []);
  const axiStock = state.data?.modules?.axiagroEstoque || [];
  const radioStock = stored(RADIO_STOCK_KEY, []);
  const groups = [];
  if (gpsList.length) {
    groups.push(`<optgroup label="Equipamentos GPS">${gpsList.map(item => {
      const label = [item.tipoEquipamento, item.modelo, item.identificadorGps ? `ID ${item.identificadorGps}` : "", item.frota ? `Frota ${item.frota}` : "", item.situacaoGps ? `(${item.situacaoGps})` : ""].filter(Boolean).join(" · ");
      return `<option value="gps|${escapeHtml(item.id)}">${escapeHtml(label)}</option>`;
    }).join("")}</optgroup>`);
  }
  if (axiStock.length) {
    groups.push(`<optgroup label="Estoque AXIAGRO">${axiStock.map(item => {
      const label = [item.equipamento, item.modelo && item.modelo !== "-" ? item.modelo : ""].filter(Boolean).join(" – ");
      const qtyTxt = !isBlank(item.quantidade) && String(item.quantidade).trim() !== "-" ? ` (disp.: ${item.quantidade})` : "";
      return `<option value="axi|${escapeHtml(item.id)}">${escapeHtml(label + qtyTxt)}</option>`;
    }).join("")}</optgroup>`);
  }
  if (radioStock.length) {
    groups.push(`<optgroup label="Estoque de Rádios">${radioStock.map(item => {
      const label = [item.item, item.modelo, item.tipo ? `(${item.tipo})` : ""].filter(Boolean).join(" – ");
      return `<option value="rad|${escapeHtml(item.id)}">${escapeHtml(`${label} (disp.: ${Number(item.quantidade) || 0})`)}</option>`;
    }).join("")}</optgroup>`);
  }
  select.innerHTML = `<option value="">Selecione um item (GPS, AXIAGRO ou Rádios)...</option>${groups.join("")}`;
}

function addTermItemFromStock() {
  const rawVal = $("#termStockPicker")?.value || "";
  if (!rawVal) return toast("Selecione um item do estoque antes de incluir.");
  const [kind, id] = rawVal.split("|");
  const qty = Math.max(1, Math.floor(Number($("#termStockPickerQty")?.value) || 1));
  let description = "";
  if (kind === "gps") {
    const item = stored(GPS_EQUIPMENT_KEY, []).find(entry => entry.id === id);
    if (!item) return;
    description = formatGpsTermDescription(item, true);
  } else if (kind === "axi") {
    const item = findRecord("axiagroEstoque", id);
    if (!item) return;
    description = [item.equipamento, item.modelo && item.modelo !== "-" ? item.modelo : ""].filter(Boolean).join(" – ").toUpperCase();
  } else if (kind === "rad") {
    const item = stored(RADIO_STOCK_KEY, []).find(entry => entry.id === id);
    if (!item) return;
    description = [item.item, item.modelo, item.tipo ? `(${item.tipo})` : ""].filter(Boolean).join(" – ").toUpperCase();
  }
  if (!description) return;
  const list = $("#termItemsList");
  if (list && list.children.length === 1 && !String(list.children[0].querySelector(".term-item-desc")?.value || "").trim()) {
    list.innerHTML = "";
  }
  addTermItemRow(qty, description);
  if ($("#termStockPickerQty")) $("#termStockPickerQty").value = "1";
}

const DEFAULT_GPS_WAREHOUSE_OBSERVATION = "Os equipamentos GPS relacionados neste termo estão sendo entregues ao Almoxarifado para guarda e conservação, devendo permanecer armazenados em local seguro e devolvidos nas mesmas condições quando solicitados para a operação.";

function formatGpsTermDescription(item, includeFleetStatus = true) {
  const parts = [
    String(item.tipoEquipamento || "EQUIPAMENTO GPS").toUpperCase(),
    item.modelo ? String(item.modelo).toUpperCase() : "",
    item.identificadorGps ? `ID GPS: ${item.identificadorGps}` : "",
    includeFleetStatus && item.frota ? `FROTA ${item.frota}` : "",
    includeFleetStatus && item.situacaoGps ? `[${String(item.situacaoGps).toUpperCase()}]` : "",
    item.observacao ? `OBS: ${item.observacao}` : ""
  ].filter(Boolean);
  return parts.join(" · ");
}

function buildGpsTermItems(filterMode = "Todos") {
  const all = stored(GPS_EQUIPMENT_KEY, []);
  let list = all;
  if (filterMode === "Instalado") list = all.filter(item => item.situacaoGps === "Instalado");
  else if (filterMode === "Estoque") list = all.filter(item => ["Em estoque", "No Almoxarifado", "Retirado"].includes(item.situacaoGps));
  return list
    .slice()
    .sort((a, b) => String(a.tipoEquipamento || "").localeCompare(String(b.tipoEquipamento || ""), "pt-BR") || String(a.frota || "").localeCompare(String(b.frota || ""), "pt-BR", { numeric: true }) || String(a.identificadorGps || "").localeCompare(String(b.identificadorGps || ""), "pt-BR", { numeric: true }))
    .map(item => ({ qty: 1, description: formatGpsTermDescription(item, true) }));
}

function loadGpsIntoTerm({ filterMode = "Todos", forWarehouse = false } = {}) {
  const items = buildGpsTermItems(filterMode);
  if (!items.length) return toast(filterMode === "Estoque" ? "Nenhum GPS com situação “Em estoque” ou “Retirado”." : "Nenhum equipamento GPS cadastrado ainda.");
  if (forWarehouse) {
    $("#termTitle").value = "TERMO DE ENTREGA E GUARDA DE EQUIPAMENTOS GPS NO ALMOXARIFADO";
    $("#termPickupLocation").value = "CONTROLE / GPS AGRÍCOLA";
    $("#termDepartment").value = "AGRÍCOLA";
    $("#termSector").value = "ALMOXARIFADO";
    $("#termFleet").value = "";
    $("#termDestination").value = "ALMOXARIFADO (GUARDA DE EQUIPAMENTOS GPS)";
    $("#termUsageSector").value = "Almoxarifado · Guarda e Conservação";
    $("#termObservation").value = DEFAULT_GPS_WAREHOUSE_OBSERVATION;
  }
  const list = $("#termItemsList");
  if (list) {
    list.innerHTML = "";
    items.forEach(item => addTermItemRow(item.qty || 1, item.description || ""));
  }
  updateTermItemsCounter();
  toast(forWarehouse ? `${items.length} equipamento(s) GPS carregado(s) para guarda no Almoxarifado.` : `${items.length} equipamento(s) GPS carregado(s) no termo.`);
}

function openGpsItemTerm(gpsId) {
  const all = stored(GPS_EQUIPMENT_KEY, []);
  const target = all.find(item => item.id === gpsId);
  if (!target) return toast("Equipamento GPS não encontrado.");
  const fleetKey = String(target.frota || "").trim();
  const sameFleetItems = fleetKey ? all.filter(item => String(item.frota || "").trim() === fleetKey) : [target];
  const fleetInfo = fleetKey ? (state.data?.modules?.frotasBusca || []).find(f => String(f.frota || "").trim() === fleetKey) : null;
  const items = sameFleetItems
    .slice()
    .sort((a, b) => String(a.tipoEquipamento || "").localeCompare(String(b.tipoEquipamento || ""), "pt-BR"))
    .map(item => ({ qty: 1, description: formatGpsTermDescription(item, false) }));
  openHandoverTermDialog({
    title: "TERMO DE ENTREGA DE EQUIPAMENTOS GPS",
    pickupLocation: "CONTROLE / GPS AGRÍCOLA",
    department: "AGRÍCOLA",
    sector: (target.localTrabalho || "CCT").toUpperCase(),
    fleet: fleetKey,
    destination: (fleetInfo?.equipamento || "EQUIPAMENTO OPERACIONAL").toUpperCase(),
    usageSector: target.localTrabalho || "CCT",
    items
  });
}

function openGpsFleetTerm(frota) {
  const fleetKey = String(frota || "").trim();
  const all = stored(GPS_EQUIPMENT_KEY, []);
  const fleetRec = stored(GPS_FLEETS_KEY, []).find(f => String(f.frota || "").trim() === fleetKey);
  const fleetInfo = (state.data?.modules?.frotasBusca || []).find(f => String(f.frota || "").trim() === fleetKey);
  const installed = all
    .filter(item => item.situacaoGps === "Instalado" && String(item.frota || "").trim() === fleetKey)
    .sort((a, b) => String(a.tipoEquipamento || "").localeCompare(String(b.tipoEquipamento || ""), "pt-BR"));
  const items = installed.length
    ? installed.map(item => ({ qty: 1, description: formatGpsTermDescription(item, false) }))
    : [{ qty: 1, description: "" }];
  openHandoverTermDialog({
    title: "TERMO DE ENTREGA DE EQUIPAMENTOS GPS",
    pickupLocation: "CONTROLE / GPS AGRÍCOLA",
    department: "AGRÍCOLA",
    sector: (fleetRec?.localTrabalho || "CCT").toUpperCase(),
    fleet: fleetKey,
    destination: (fleetRec?.descricao || fleetInfo?.equipamento || "EQUIPAMENTO OPERACIONAL").toUpperCase(),
    usageSector: fleetRec?.localTrabalho || "CCT",
    items
  });
}

function openGpsEquipmentTerm() {
  const installed = buildGpsTermItems("Instalado");
  openHandoverTermDialog({
    title: "TERMO DE ENTREGA DE EQUIPAMENTOS GPS",
    pickupLocation: "CONTROLE / GPS AGRÍCOLA",
    department: "AGRÍCOLA",
    sector: "CCT",
    fleet: "",
    destination: "EQUIPAMENTO OPERACIONAL",
    usageSector: "CCT",
    items: installed.length ? [installed[0]] : [{ qty: 1, description: "" }]
  });
}

function openGpsWarehouseTerm() {
  const items = buildGpsTermItems("Todos");
  openHandoverTermDialog({
    title: "TERMO DE ENTREGA E GUARDA DE EQUIPAMENTOS GPS NO ALMOXARIFADO",
    pickupLocation: "CONTROLE / GPS AGRÍCOLA",
    department: "AGRÍCOLA",
    sector: "ALMOXARIFADO",
    fleet: "",
    destination: "ALMOXARIFADO (GUARDA DE EQUIPAMENTOS GPS)",
    usageSector: "Almoxarifado · Guarda e Conservação",
    observation: DEFAULT_GPS_WAREHOUSE_OBSERVATION,
    items: items.length ? items : [{ qty: 1, description: "" }]
  });
}

function buildPhoneTermItems(filterStatus = "Todos", stockId = null) {
  const targetStockId = stockId || primaryAxiagroPhoneStock()?.id || null;
  const phones = axiagroPhonesForStock(targetStockId);
  const filtered = filterStatus === "Todos" ? phones : phones.filter(p => p.status === filterStatus);
  if (!filtered.length) {
    if (filterStatus !== "Todos") return [];
    const stockItem = targetStockId ? findRecord("axiagroEstoque", targetStockId) : null;
    const qty = Math.max(1, Number(stockItem?.quantidade) || 1);
    return [{ qty, description: `${(stockItem?.equipamento || "CELULAR AXIAGRO").toUpperCase()}${stockItem?.modelo ? ` – ${stockItem.modelo.toUpperCase()}` : ""}` }];
  }
  const statusOrder = { "Disponível": 0, "Instalado": 1, "Em manutenção": 2, "Quebrado": 3 };
  return filtered
    .slice()
    .sort((a, b) => {
      const diff = (statusOrder[a.status] ?? 9) - (statusOrder[b.status] ?? 9);
      if (diff !== 0) return diff;
      const modDiff = String(a.modelo || "").localeCompare(String(b.modelo || ""), "pt-BR");
      if (modDiff !== 0) return modDiff;
      return String(a.mac || "").localeCompare(String(b.mac || ""), "pt-BR");
    })
    .map(phone => {
      const parts = [
        "CELULAR AXIAGRO",
        phone.modelo ? String(phone.modelo).toUpperCase() : "",
        phone.mac ? `MAC: ${phone.mac}` : "SEM MAC",
        phone.patrimonio ? `ID: ${phone.patrimonio}` : "",
        phone.status === "Quebrado" ? "[QUEBRADO]" : phone.status === "Em manutenção" ? "[EM MANUTENÇÃO]" : phone.status === "Instalado" ? `[FROTA ${phone.frota || "INST."}]` : "[OK]",
        phone.defeito ? `DEFEITO: ${phone.defeito}` : ""
      ].filter(Boolean);
      return { qty: 1, description: parts.join(" · ") };
    });
}

function loadPhonesIntoTerm({ filterStatus = "Todos", forTi = false, stockId = null } = {}) {
  const items = buildPhoneTermItems(filterStatus, stockId);
  if (!items.length) return toast(`Nenhum celular cadastrado com situação "${filterStatus}".`);
  if (forTi) {
    $("#termTitle").value = "TERMO DE ENTREGA DE CELULARES AXIAGRO PARA O TI";
    $("#termPickupLocation").value = "CONTROLE/AXIAGRO";
    $("#termDepartment").value = "AGRÍCOLA";
    $("#termSector").value = "TI";
    $("#termFleet").value = "";
    $("#termDestination").value = "DEPARTAMENTO DE TI";
    $("#termUsageSector").value = "TI (Tecnologia da Informação)";
  }
  const list = $("#termItemsList");
  if (list) {
    list.innerHTML = "";
    items.forEach(item => addTermItemRow(item.qty || 1, item.description || ""));
  }
  updateTermItemsCounter();
  const total = items.reduce((sum, i) => sum + (Number(i.qty) || 1), 0);
  toast(forTi ? `${total} celular(es) carregado(s) no termo para entrega ao TI.` : `${total} celular(es) carregado(s) no termo.`);
}

function openAxiagroPhonesTiTerm(stockId = null) {
  const items = buildPhoneTermItems("Todos", stockId);
  openHandoverTermDialog({
    title: "TERMO DE ENTREGA DE CELULARES AXIAGRO PARA O TI",
    pickupLocation: "CONTROLE/AXIAGRO",
    department: "AGRÍCOLA",
    sector: "TI",
    fleet: "",
    destination: "DEPARTAMENTO DE TI",
    usageSector: "TI (Tecnologia da Informação)",
    items
  });
}

function autofillTermEmployee(nameInputId, roleInputId, badgeInputId) {
  const nameVal = String($(nameInputId)?.value || "").trim();
  if (!nameVal) return;
  const employees = state.data?.modules?.funcionarios || [];
  const match = employees.find(e => slug(e.nome) === slug(nameVal) || String(e.cadastro || "").trim() === nameVal);
  if (!match) return;
  if ($(nameInputId) && match.nome) $(nameInputId).value = match.nome;
  if ($(roleInputId) && !$(roleInputId).value.trim() && match.cargo) $(roleInputId).value = match.cargo;
  if ($(badgeInputId) && !$(badgeInputId).value.trim() && match.cadastro) $(badgeInputId).value = String(match.cadastro);
}

function openHandoverTermDialog(preset = {}) {
  const form = $("#handoverTermForm");
  if (!form) return;
  form.reset();
  const employees = state.data?.modules?.funcionarios || [];
  const empList = $("#termEmployeeOptions");
  if (empList) {
    empList.innerHTML = employees
      .filter(e => e.nome)
      .map(e => `<option value="${escapeHtml(e.nome)}">${escapeHtml([e.cadastro ? `Mat. ${e.cadastro}` : "", e.cargo, e.local].filter(Boolean).join(" · "))}</option>`)
      .join("");
  }
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const todayStr = today.toISOString().slice(0, 10);
  $("#termUnit").value = preset.unit || "USINA CAMBUÍ";
  $("#termTitle").value = preset.title || "TERMO DE RETIRADA DE CONTROLADORA E RÁDIO COMUNICADOR";
  $("#termPickupLocation").value = preset.pickupLocation || "CONTROLE/AXIAGRO";
  $("#termDepartment").value = preset.department || "AGRÍCOLA";
  $("#termSector").value = preset.sector || "CCT";
  $("#termDate").value = preset.date !== undefined ? preset.date : todayStr;
  $("#termFleet").value = preset.fleet || "";
  $("#termDestination").value = preset.destination || "";
  $("#termUsageSector").value = preset.usageSector || preset.sector || "CCT";
  $("#termDeliveredBy").value = preset.deliveredBy || "";
  $("#termDeliveredRole").value = preset.deliveredRole || "";
  $("#termDeliveredBadge").value = preset.deliveredBadge || "";
  $("#termReceivedBy").value = preset.receivedBy || "";
  $("#termReceivedRole").value = preset.receivedRole || "";
  $("#termReceivedBadge").value = preset.receivedBadge || "";
  $("#termObservation").value = preset.observation || DEFAULT_TERM_OBSERVATION;
  if ($("#termTwoCopies")) $("#termTwoCopies").checked = Boolean(preset.twoCopies);
  const list = $("#termItemsList");
  if (list) {
    list.innerHTML = "";
    const items = Array.isArray(preset.items) && preset.items.length ? preset.items : [{ qty: 1, description: "" }];
    items.forEach(item => addTermItemRow(item.qty || 1, item.description || ""));
  }
  populateTermStockPicker();
  updateTermItemsCounter();
  if ($("#handoverTermDialogTitle")) {
    $("#handoverTermDialogTitle").textContent = preset.fleet ? `Termo de entrega · Frota ${preset.fleet}` : (preset.destination ? `Termo de entrega · ${preset.destination}` : "Termo de entrega e retirada");
  }
  $("#handoverTermDialog")?.showModal();
}

function openAxiagroInstallationTerm(installationId) {
  const installations = stored(AXIAGRO_INSTALLATIONS_KEY, []);
  const inst = installations.find(item => item.id === installationId);
  if (!inst) return toast("Frota AXIAGRO não encontrada.");
  const stockById = new Map((state.data?.modules?.axiagroEstoque || []).map(s => [s.id, s]));
  const phonesByMac = new Map(stored(AXIAGRO_PHONES_KEY, []).map(p => [macKey(p.mac), p]));
  const items = (inst.items || []).map(entry => {
    const stock = stockById.get(entry.stockId);
    const phone = entry.mac ? phonesByMac.get(macKey(entry.mac)) : null;
    const model = phone?.modelo || stock?.modelo || "";
    const parts = [
      (stock?.equipamento || "EQUIPAMENTO AXIAGRO").toUpperCase(),
      model ? model.toUpperCase() : "",
      entry.mac ? `MAC: ${entry.mac}` : "",
      entry.seal ? `LACRE: ${entry.seal}` : "",
      entry.notes || ""
    ].filter(Boolean);
    return { qty: Number(entry.quantity) || 1, description: parts.join(" · ") };
  });
  openHandoverTermDialog({
    title: "TERMO DE ENTREGA E RETIRADA DE EQUIPAMENTOS AXIAGRO",
    pickupLocation: "CONTROLE/AXIAGRO",
    department: "AGRÍCOLA",
    sector: inst.front ? `FRENTE ${inst.front}` : "CCT",
    fleet: String(inst.fleet || ""),
    destination: (inst.description || "EQUIPAMENTO OPERACIONAL").toUpperCase(),
    usageSector: [inst.front ? `Frente ${inst.front}` : "", inst.location || ""].filter(Boolean).join(" · ") || "CCT",
    items: items.length ? items : [{ qty: 1, description: "" }]
  });
}

function openRadioInstallTerm(installId) {
  const entry = stored(RADIO_INSTALLATIONS_KEY, []).find(item => item.id === installId);
  if (!entry) return toast("Movimentação de rádio não encontrada.");
  const descParts = [
    (entry.itemName || "RÁDIO COMUNICADOR").toUpperCase(),
    entry.modelo ? entry.modelo.toUpperCase() : "",
    entry.tipo ? `(${entry.tipo.toUpperCase()})` : "",
    entry.identificador ? `SÉRIE/ID: ${entry.identificador}` : "",
    entry.carregador && entry.carregador !== "-" ? `CARREGADOR: ${entry.carregador.toUpperCase()}` : ""
  ].filter(Boolean);
  openHandoverTermDialog({
    title: "TERMO DE RETIRADA DE CONTROLADORA E RÁDIO COMUNICADOR",
    pickupLocation: "CONTROLE/AXIAGRO",
    department: "AGRÍCOLA",
    sector: (entry.setor || "CCT").toUpperCase(),
    fleet: String(entry.frota || ""),
    destination: (entry.descricao || "EQUIPAMENTO OPERACIONAL").toUpperCase(),
    usageSector: entry.setor || "CCT",
    items: [{ qty: Number(entry.quantidade) || 1, description: descParts.join(" – ") }]
  });
}

function openRadioFleetTerm(recordId) {
  const row = findRecord("radios", recordId);
  if (!row) return toast("Registro de frota não encontrado.");
  const fleetKey = String(row.frota || "").trim();
  const activeStockItems = stored(RADIO_INSTALLATIONS_KEY, []).filter(e => e.situacao === "Instalado" && String(e.frota || "").trim() === fleetKey);
  let items = activeStockItems.map(entry => {
    const descParts = [
      (entry.itemName || "RÁDIO COMUNICADOR").toUpperCase(),
      entry.modelo ? entry.modelo.toUpperCase() : "",
      entry.identificador ? `SÉRIE/ID: ${entry.identificador}` : "",
      entry.carregador && entry.carregador !== "-" ? `CARREGADOR: ${entry.carregador.toUpperCase()}` : ""
    ].filter(Boolean);
    return { qty: Number(entry.quantidade) || 1, description: descParts.join(" – ") };
  });
  if (!items.length) {
    const fallbackDesc = [
      "RÁDIO COMUNICADOR",
      row.tipo ? String(row.tipo).toUpperCase() : "",
      row.identificador ? `SÉRIE/ID: ${row.identificador}` : "",
      row.carregador && !["-", "não", "nao"].includes(slug(row.carregador)) ? `CARREGADOR: ${String(row.carregador).toUpperCase()}` : ""
    ].filter(Boolean).join(" – ");
    items = [{ qty: 1, description: fallbackDesc }];
  }
  openHandoverTermDialog({
    title: "TERMO DE RETIRADA DE CONTROLADORA E RÁDIO COMUNICADOR",
    pickupLocation: "CONTROLE/AXIAGRO",
    department: "AGRÍCOLA",
    sector: (row.setor || "CCT").toUpperCase(),
    fleet: fleetKey,
    destination: (row.descricao || "EQUIPAMENTO OPERACIONAL").toUpperCase(),
    usageSector: row.setor || "CCT",
    items
  });
}

function buildHandoverTermHtml(payload) {
  const unit = String(payload.unit || "USINA CAMBUÍ").trim();
  const title = String(payload.title || "TERMO DE RETIRADA DE CONTROLADORA E RÁDIO COMUNICADOR").trim();
  const pickupLocation = String(payload.pickupLocation || "CONTROLE/AXIAGRO").trim();
  const department = String(payload.department || "AGRÍCOLA").trim();
  const sector = String(payload.sector || "CCT").trim();
  const fleet = String(payload.fleet || "").trim();
  const destination = String(payload.destination || "").trim();
  const usageSector = String(payload.usageSector || sector || "CCT").trim();
  const dateDisplay = payload.date && /^\d{4}-\d{2}-\d{2}/.test(payload.date)
    ? payload.date.slice(0, 10).split("-").reverse().join("/")
    : "____/____/________";
  const items = (payload.items || []).filter(i => String(i.description || "").trim());
  const totalQty = items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
  const plural = totalQty > 1 || items.length > 1;
  const isCompact = items.length > 8;
  const showIndex = items.length > 5;
  const targetLabel = [destination, fleet ? `FROTA ${fleet}` : ""].filter(Boolean).join(" - ") || "EQUIPAMENTO INFORMADO";
  const destHeadline = destination && fleet
    ? `${plural ? "EQUIPAMENTOS DESTINADOS" : "EQUIPAMENTO DESTINADO"} A ${destination} - (FROTA ${fleet})`
    : fleet
      ? `${plural ? "EQUIPAMENTOS DESTINADOS" : "EQUIPAMENTO DESTINADO"} À FROTA ${fleet}`
      : destination
        ? `${plural ? "EQUIPAMENTOS DESTINADOS" : "EQUIPAMENTO DESTINADO"} A: ${destination}`
        : `${plural ? "EQUIPAMENTOS DESTINADOS" : "EQUIPAMENTO DESTINADO"} À OPERAÇÃO`;
  const purposeClause = fleet
    ? `Para fins informativos, ${plural ? "os equipamentos acima estão sendo retirados para serem utilizados" : "o equipamento acima está sendo retirado para ser utilizado"} em (${targetLabel}) para o Departamento ${department} no Setor de ${usageSector}.`
    : `Para fins informativos, ${plural ? `todos os ${totalQty} equipamentos listados acima estão sendo entregues` : "o equipamento listado acima está sendo entregue"} para (${targetLabel}) · Departamento ${department} · Setor ${usageSector}.`;
  const declarationText = `Declaro para os devidos fins que ${plural ? "os equipamentos descritos" : "o equipamento descrito"} neste termo ${plural ? "estão sendo entregues" : "está sendo entregue"} ao Responsável pela retirada/recebimento, conferidos e aceitos conforme as quantidades, modelos, identificações (MAC/Série) e situações descritas acima. ${purposeClause}`;
  const observationText = String(payload.observation || DEFAULT_TERM_OBSERVATION).trim();
  const lineOr = val => String(val || "").trim() ? `<strong>${escapeHtml(val)}</strong>` : `<span class="blank-line"></span>`;
  const renderCopy = copyLabel => `<section class="sheet ${isCompact ? "compact-sheet" : ""}">
    ${copyLabel ? `<div class="copy-tag">${escapeHtml(copyLabel)}</div>` : ""}
    <div class="doc-header">
      <div class="unit">${escapeHtml(unit)}</div>
      <h1>${escapeHtml(title)}</h1>
    </div>
    <table class="meta-table">
      <tr>
        <td><span class="lbl">Local da Retirada:</span> <strong>${escapeHtml(pickupLocation)}</strong></td>
        <td style="width:32%"><span class="lbl">Data:</span> <strong>${escapeHtml(dateDisplay)}</strong></td>
      </tr>
      <tr>
        <td><span class="lbl">Departamento:</span> <strong>${escapeHtml(department)}</strong></td>
        <td><span class="lbl">Setor:</span> <strong>${escapeHtml(sector)}</strong></td>
      </tr>
    </table>
    <div class="dest-bar">${escapeHtml(destHeadline)}</div>
    <table class="items-table ${isCompact ? "compact" : ""}">
      <thead><tr>${showIndex ? `<th style="width:7%;text-align:center">#</th>` : ""}<th style="width:${showIndex ? "10%" : "14%"};text-align:center">QTD.</th><th>EQUIPAMENTOS / DESCRIÇÃO E IDENTIFICAÇÃO</th></tr></thead>
      <tbody>
        ${items.map((item, idx) => `<tr>${showIndex ? `<td class="idx">${idx + 1}</td>` : ""}<td class="qty">${escapeHtml(item.qty || 1)}</td><td>${escapeHtml(item.description)}</td></tr>`).join("")}
      </tbody>
      ${items.length > 1 ? `<tfoot><tr><td colspan="${showIndex ? 2 : 1}" class="qty">${totalQty}</td><td>TOTAL GERAL: ${totalQty} EQUIPAMENTO${totalQty === 1 ? "" : "S"} (${items.length} REGISTRO${items.length === 1 ? "" : "S"})</td></tr></tfoot>` : ""}
    </table>
    <div class="section-box">
      <div class="section-title">DECLARAÇÃO</div>
      <p>${escapeHtml(declarationText)}</p>
    </div>
    <div class="sig-grid">
      <div class="sig-card">
        <div class="sig-role-title">ENTREGUE POR</div>
        <div class="sig-line">Assinatura</div>
        <div class="sig-field"><span>Nome:</span> ${lineOr(payload.deliveredBy)}</div>
        <div class="sig-field"><span>Cargo:</span> ${lineOr(payload.deliveredRole)}</div>
        <div class="sig-field"><span>Matrícula:</span> ${lineOr(payload.deliveredBadge)}</div>
        <div class="sig-field"><span>Data:</span> <strong>${escapeHtml(dateDisplay)}</strong></div>
      </div>
      <div class="sig-card">
        <div class="sig-role-title">RETIRADO / RECEBIDO POR</div>
        <div class="sig-line">Assinatura</div>
        <div class="sig-field"><span>Nome:</span> ${lineOr(payload.receivedBy)}</div>
        <div class="sig-field"><span>Cargo:</span> ${lineOr(payload.receivedRole)}</div>
        <div class="sig-field"><span>Matrícula:</span> ${lineOr(payload.receivedBadge)}</div>
        <div class="sig-field"><span>Data:</span> <strong>${escapeHtml(dateDisplay)}</strong></div>
      </div>
    </div>
    <div class="obs-box">
      <div class="section-title">OBSERVAÇÃO</div>
      <p>${escapeHtml(observationText)}</p>
    </div>
  </section>`;

  const bodyContent = payload.twoCopies
    ? `${renderCopy("1ª VIA · CONTROLE / AXIAGRO")}<div class="page-break"></div>${renderCopy("2ª VIA · RESPONSÁVEL PELA RETIRADA")}`
    : renderCopy("");

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${escapeHtml(title)}${fleet ? ` · Frota ${escapeHtml(fleet)}` : ""}</title><style>
    @page { size: A4 portrait; margin: ${isCompact ? "10mm 11mm" : "14mm 15mm"}; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #151f1c; font-size: ${isCompact ? "10.5px" : "12px"}; line-height: ${isCompact ? "1.35" : "1.5"}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .sheet { border: 1.5px solid #1e4d41; padding: 18px 20px; border-radius: 4px; position: relative; }
    .sheet.compact-sheet { border: 0; padding: 0; }
    .copy-tag { position: absolute; top: 8px; right: 12px; font-size: 9px; font-weight: 700; letter-spacing: .06em; color: #1e4d41; background: #eaf3f0; border: 1px solid #bfd6ce; padding: 2px 7px; border-radius: 3px; }
    .compact-sheet .copy-tag { top: 0; right: 0; }
    .doc-header { text-align: center; padding-bottom: ${isCompact ? "8px" : "12px"}; border-bottom: 2px solid #1e4d41; margin-bottom: ${isCompact ? "9px" : "14px"}; }
    .unit { font-size: ${isCompact ? "13.5px" : "15px"}; font-weight: 800; letter-spacing: .12em; color: #1e4d41; }
    .doc-header h1 { margin: 4px 0 0; font-size: ${isCompact ? "12.5px" : "14px"}; font-weight: 800; text-transform: uppercase; color: #111; }
    .meta-table { width: 100%; border-collapse: collapse; margin-bottom: ${isCompact ? "8px" : "12px"}; }
    .meta-table td { border: 1px solid #b9c7c2; padding: ${isCompact ? "5px 8px" : "7px 10px"}; font-size: ${isCompact ? "10.5px" : "11.5px"}; }
    .lbl { color: #465852; font-weight: 700; }
    .dest-bar { background: #1e4d41; color: #fff; text-align: center; font-weight: 800; font-size: ${isCompact ? "11px" : "12px"}; letter-spacing: .04em; padding: ${isCompact ? "6px 8px" : "8px 10px"}; margin-bottom: ${isCompact ? "8px" : "12px"}; text-transform: uppercase; }
    .items-table { width: 100%; border-collapse: collapse; margin-bottom: ${isCompact ? "10px" : "14px"}; }
    .items-table thead { display: table-header-group; }
    .items-table tr { break-inside: avoid; page-break-inside: avoid; }
    .items-table th { background: #eaf3f0; color: #14382f; border: 1px solid #9eb5ad; padding: 8px 10px; font-size: 11px; text-transform: uppercase; text-align: left; }
    .items-table td { border: 1px solid #9eb5ad; padding: 9px 10px; font-size: 12px; font-weight: 700; }
    .items-table td.qty, .items-table td.idx { text-align: center; font-size: 12px; }
    .items-table td.idx { color: #566862; font-weight: 600; }
    .items-table tbody tr:nth-child(even) { background: #f9fbfa; }
    .items-table tfoot td { background: #eaf3f0; color: #14382f; font-weight: 800; }
    .items-table.compact th { padding: 5px 7px; font-size: 9.5px; }
    .items-table.compact td { padding: 4px 7px; font-size: 9.5px; font-weight: 600; }
    .items-table.compact td.qty, .items-table.compact td.idx { font-size: 9.5px; }
    .section-box, .obs-box { border: 1px solid #b9c7c2; border-radius: 3px; padding: ${isCompact ? "8px 11px" : "11px 14px"}; margin-bottom: ${isCompact ? "10px" : "14px"}; background: #fbfdfc; break-inside: avoid; page-break-inside: avoid; }
    .obs-box { margin-bottom: 0; background: #f5f9f7; }
    .section-title { font-size: 10.5px; font-weight: 800; letter-spacing: .08em; color: #1e4d41; margin-bottom: 5px; text-transform: uppercase; }
    .section-box p, .obs-box p { margin: 0; text-align: justify; font-size: ${isCompact ? "10.5px" : "11.5px"}; }
    .sig-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: ${isCompact ? "10px" : "14px"}; break-inside: avoid; page-break-inside: avoid; }
    .sig-card { border: 1px solid #b9c7c2; border-radius: 3px; padding: ${isCompact ? "9px 12px" : "12px 14px"}; }
    .sig-role-title { font-size: 10px; font-weight: 800; letter-spacing: .06em; color: #1e4d41; text-align: center; margin-bottom: ${isCompact ? "22px" : "28px"}; }
    .sig-line { border-top: 1px solid #2c3c37; text-align: center; font-size: 9px; color: #566660; padding-top: 3px; margin-bottom: 8px; }
    .sig-field { display: flex; align-items: baseline; gap: 6px; margin-top: 5px; font-size: ${isCompact ? "10px" : "11px"}; }
    .sig-field span:first-child { color: #465852; font-weight: 700; white-space: nowrap; }
    .blank-line { flex: 1; border-bottom: 1px solid #6b7c76; height: 11px; display: inline-block; }
    .page-break { page-break-before: always; break-before: page; }
  </style></head><body>${bodyContent}</body></html>`;
}

function printHandoverTerm(event) {
  event.preventDefault();
  const rows = $$("#termItemsList .term-item-row").map(row => ({
    qty: Math.max(1, Math.floor(Number(row.querySelector(".term-item-qty")?.value) || 1)),
    description: String(row.querySelector(".term-item-desc")?.value || "").trim()
  })).filter(item => item.description);
  if (!rows.length) return toast("Adicione pelo menos 1 equipamento no termo antes de imprimir.");
  const payload = {
    unit: $("#termUnit")?.value,
    title: $("#termTitle")?.value,
    pickupLocation: $("#termPickupLocation")?.value,
    department: $("#termDepartment")?.value,
    sector: $("#termSector")?.value,
    date: $("#termDate")?.value,
    fleet: $("#termFleet")?.value,
    destination: $("#termDestination")?.value,
    usageSector: $("#termUsageSector")?.value,
    deliveredBy: $("#termDeliveredBy")?.value,
    deliveredRole: $("#termDeliveredRole")?.value,
    deliveredBadge: $("#termDeliveredBadge")?.value,
    receivedBy: $("#termReceivedBy")?.value,
    receivedRole: $("#termReceivedRole")?.value,
    receivedBadge: $("#termReceivedBadge")?.value,
    observation: $("#termObservation")?.value,
    twoCopies: Boolean($("#termTwoCopies")?.checked),
    items: rows
  };
  const html = buildHandoverTermHtml(payload);
  let frame = $("#printReportFrame");
  if (!frame) {
    frame = document.createElement("iframe");
    frame.id = "printReportFrame";
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
    document.body.appendChild(frame);
  }
  const doc = frame.contentDocument || frame.contentWindow?.document;
  if (doc && frame.contentWindow) {
    doc.open();
    doc.write(html);
    doc.close();
    setTimeout(() => {
      try { frame.contentWindow.focus(); frame.contentWindow.print(); }
      catch { toast("Não foi possível abrir a janela de impressão."); }
    }, 180);
    return;
  }
  const popup = window.open("", "_blank");
  if (!popup) return toast("Libere pop-ups no navegador para imprimir o termo.");
  popup.document.open();
  popup.document.write(html);
  popup.document.close();
  setTimeout(() => { popup.focus(); popup.print(); }, 200);
}

function renderStockBreakdown(route, rows) {
  if (!rows.length) return "";
  if (route === "axiagro" && state.axiagroTab === "estoque") {
    const installations = stored(AXIAGRO_INSTALLATIONS_KEY, []);
    const installedByStock = new Map();
    installations.forEach(inst => {
      (inst.items || []).forEach(e => installedByStock.set(e.stockId, (installedByStock.get(e.stockId) || 0) + (Number(e.quantity) || 0)));
    });
    const damagedByStock = axiagroDamagedMap(installations, rows);
    const maxQty = Math.max(1, ...rows.map(r => {
      const q = Number(r.quantidade);
      return (Number.isFinite(q) ? q : 0) + (installedByStock.get(r.id) || 0) + (damagedByStock.get(r.id) || 0);
    }));
    const cards = rows.map(row => {
      const hasNum = !isBlank(row.quantidade) && String(row.quantidade).trim() !== "-" && Number.isFinite(Number(row.quantidade));
      const avail = hasNum ? Number(row.quantidade) : 0;
      const inst = installedByStock.get(row.id) || 0;
      const dmg = damagedByStock.get(row.id) || 0;
      const availPct = Math.round((avail / maxQty) * 100);
      const instPct = Math.round((inst / maxQty) * 100);
      const dmgPct = Math.round((dmg / maxQty) * 100);
      const meta = hasNum
        ? [`<b>${avail}</b> disp.`, ...(inst ? [`${inst} inst.`] : []), ...(dmg ? [`${dmg} danif.`] : [])]
        : ["<b>—</b> sem contagem"];
      return `<article class="progress-checklist-card"><div class="progress-checklist-top"><span>${escapeHtml(row.equipamento || "Item")}</span><strong>${hasNum ? `${avail} un.` : "—"}</strong></div><div class="progress-stacked-bar"><i class="done" style="width:${availPct}%"></i><i class="progress" style="width:${instPct}%"></i><i class="pending" style="width:${dmgPct}%"></i></div><div class="progress-checklist-meta">${meta.join(" · ")}</div></article>`;
    }).join("");
    return `<div class="progress-checklist"><div class="progress-checklist-head"><strong>Saldo real por item do estoque AXIAGRO</strong><span>${rows.length} itens no catálogo</span></div><div class="progress-checklist-grid">${cards}</div></div>`;
  }
  if (route === "radios" && state.radioTab === "estoque") {
    const installations = stored(RADIO_INSTALLATIONS_KEY, []).filter(e => e.situacao === "Instalado");
    const installedByStock = new Map();
    installations.forEach(e => installedByStock.set(e.stockId, (installedByStock.get(e.stockId) || 0) + (Number(e.quantidade) || 0)));
    const maxQty = Math.max(1, ...rows.map(r => (Number(r.quantidade) || 0) + (installedByStock.get(r.id) || 0) + (Number(r.emManutencao) || 0) + (Number(r.quebradoAguardando) || 0)));
    const cards = rows.map(row => {
      const avail = Number(row.quantidade) || 0;
      const inst = installedByStock.get(row.id) || 0;
      const maint = Number(row.emManutencao) || 0;
      const broken = Number(row.quebradoAguardando) || 0;
      const availPct = Math.round((avail / maxQty) * 100);
      const instPct = Math.round(((inst + maint) / maxQty) * 100);
      const brokenPct = Math.round((broken / maxQty) * 100);
      const meta = [`<b>${avail}</b> disp.`, ...(inst ? [`${inst} inst.`] : []), ...(maint ? [`${maint} manut.`] : []), ...(broken ? [`${broken} quebr.`] : [])];
      return `<article class="progress-checklist-card"><div class="progress-checklist-top"><span>${escapeHtml(row.item || "Item")}</span><strong>${avail} un.</strong></div><div class="progress-stacked-bar"><i class="done" style="width:${availPct}%"></i><i class="progress" style="width:${instPct}%"></i><i class="pending" style="width:${brokenPct}%"></i></div><div class="progress-checklist-meta">${meta.join(" · ")}</div></article>`;
    }).join("");
    return `<div class="progress-checklist"><div class="progress-checklist-head"><strong>Saldo real por item do estoque de rádios</strong><span>${rows.length} itens cadastrados</span></div><div class="progress-checklist-grid">${cards}</div></div>`;
  }
  return "";
}

function renderProgressInsights(route){
  let rows=[]; let title="Progresso do módulo"; let bucketFor;
  let labels = { done: "Concluído / instalado", progress: "Em andamento", pending: "Atenção necessária", unknown: "Sem informação", centerSub: "andamento", badgeSuffix: "concluído / instalado", summarySuffix: "registros concluídos ou instalados" };
  const source=state.data.modules[route]||[];
  if(route==="gpsMonitoramento"){
    rows=stored(GPS_EQUIPMENT_KEY,[]); title="Distribuição do estoque e instalações GPS";
    bucketFor=row=>row.situacaoGps==="Instalado"?"done":["Em estoque","No Almoxarifado","Retirado"].includes(row.situacaoGps)?"progress":["Em manutenção","Quebrado / aguardando aprovação"].includes(row.situacaoGps)?"pending":"unknown";
    labels = { done: "Instalados em frotas", progress: "Disponíveis (Estoque / Almox.)", pending: "Manutenção / Quebrados", unknown: "Sem informação", centerSub: "instalados", badgeSuffix: "instalados", summarySuffix: "equipamentos GPS instalados em frotas" };
  }else if(route==="tacografos"){
    rows=state.data.modules.caminhoesInfo||[]; title="Aferição e vencimentos da frota";
    bucketFor=row=>({"Vencidos":"pending","90 dias":"progress","Válidos":"done","Revisar":"unknown"}[truckDocumentStatus(row).key]||"unknown");
    labels = { done: "Válidos", progress: "Vencem em até 90 dias", pending: "Vencidos", unknown: "Sem aferição / revisar", centerSub: "válidos", badgeSuffix: "válidos", summarySuffix: "veículos com tacógrafo válido" };
  }else if(route==="caminhoesInfo"){
    rows=source; title="Completude da documentação";
    bucketFor=row=>documentCompleteness(row)>=90?"done":"pending";
    labels = { done: "Documentação completa (≥ 90%)", progress: "Em revisão", pending: "Documentação incompleta", unknown: "Sem informação", centerSub: "completos", badgeSuffix: "completos", summarySuffix: "caminhões com documentação completa" };
  }else if(route==="funcionarios"){
    rows=source; title="Situação da equipe";
    bucketFor=row=>slug(row.situacao)==="ativo"?"done":/ferias|afast/i.test(slug(row.situacao))?"progress":isBlank(row.situacao)?"unknown":"pending";
    labels = { done: "Ativos", progress: "Férias / afastados", pending: "Inativos", unknown: "Sem informação", centerSub: "ativos", badgeSuffix: "ativos", summarySuffix: "funcionários ativos" };
  }else if(route==="radios"){
    if(state.radioTab==="estoque"){
      rows=stored(RADIO_STOCK_KEY,[]); title="Disponibilidade do estoque de rádios";
      bucketFor=row=>{
        if(isBlank(row.quantidade)||String(row.quantidade).trim()==="-"||!Number.isFinite(Number(row.quantidade)))return "unknown";
        const q=Number(row.quantidade);const min=Number(row.minimo??2);
        return q>min?"done":q>0?"progress":"pending";
      };
      labels = { done: "Estoque regular", progress: "Estoque baixo", pending: "Sem estoque (0 un.)", unknown: "Sem contagem informada", centerSub: "regular", badgeSuffix: "com estoque regular", summarySuffix: "itens com estoque regular" };
    }else if(state.radioTab==="instalacoes"){
      rows=stored(RADIO_INSTALLATIONS_KEY,[]); title="Instalações feitas a partir do estoque";
      bucketFor=row=>{const s=slug(row.returnStatus||row.situacao);return row.situacao==="Instalado"?"done":s.includes("quebr")||s.includes("aprov")||s.includes("danific")?"pending":"progress";};
      labels = { done: "Instalados ativos", progress: "Devolvidos / em manutenção", pending: "Quebrados / aguard. aprovação", unknown: "Sem informação", centerSub: "ativos", badgeSuffix: "instalados ativos", summarySuffix: "itens ativos instalados nas frotas" };
    }else{
      rows=source; title="Cobertura de rádios na frota";
      bucketFor=row=>slug(row.possuiRadio)==="sim"?"done":isBlank(row.possuiRadio)?"unknown":"pending";
      labels = { done: "Com rádio (Sim)", progress: "Em andamento", pending: "Pendentes (Não)", unknown: "Sem informação", centerSub: "com rádio", badgeSuffix: "com rádio", summarySuffix: "frotas com rádio instalado" };
    }
  }else if(route==="axiagro"){
    if(state.axiagroTab==="baterias"){
      rows=stored(AXIAGRO_BATTERIES_KEY,[]); title="Situação das baterias estacionárias (Áreas de Vivência)";
      bucketFor=row=>{const s=slug(row.status); return s.includes("instalad")?"done":(s.includes("almox")||s==="disponivel")?"progress":"pending";};
      labels = { done: "Instaladas nas Vivências", progress: "No Almoxarifado Agrícola", pending: "Manutenção / danificadas", unknown: "Sem informação", centerSub: "instaladas", badgeSuffix: "instaladas", summarySuffix: "baterias estacionárias instaladas nas vivências" };
    }else if(state.axiagroTab==="planejamento"){
      rows=stored(AXIAGRO_PLANNING_KEY,[]); title="Andamento do planejamento (Plantio, Soja, Safra e Nonino)";
      bucketFor=row=>row.status==="Instalado"?"done":row.status==="Em instalação"?"progress":"pending";
      labels = { done: "Instalados", progress: "Em instalação", pending: "Planejados (pendentes)", unknown: "Sem informação", centerSub: "instalados", badgeSuffix: "instalados", summarySuffix: "frotas planejadas já instaladas" };
    }else if(state.axiagroTab==="estoque"){
      rows=state.data.modules.axiagroEstoque||[]; title="Disponibilidade real do estoque AXIAGRO";
      bucketFor=row=>{
        if(isBlank(row.quantidade)||String(row.quantidade).trim()==="-"||!Number.isFinite(Number(row.quantidade)))return "unknown";
        const q=Number(row.quantidade);
        return q>2?"done":q>0?"progress":"pending";
      };
      labels = { done: "Estoque regular (> 2 un.)", progress: "Estoque baixo (1–2 un.)", pending: "Sem estoque (0 un.)", unknown: "Sem contagem informada (-)", centerSub: "regular", badgeSuffix: "com estoque regular", summarySuffix: "tipos com estoque regular (> 2 un.)" };
    }else if(state.axiagroTab==="pedidos"){
      rows=stored(AXIAGRO_PURCHASE_ORDERS_KEY,[]); title="Andamento dos pedidos AXIAGRO";
      bucketFor=row=>row.status==="Recebido"?"done":row.status==="Cancelado"?"unknown":["Pedido realizado","Em trânsito"].includes(row.status)?"progress":"pending";
      labels = { done: "Recebidos", progress: "Pedido realizado / em trânsito", pending: "Solicitados / aprovados", unknown: "Cancelados", centerSub: "recebidos", badgeSuffix: "recebidos", summarySuffix: "pedidos recebidos no estoque" };
    }else if(state.axiagroTab==="controle"){
      rows=state.data.modules.axiagroControle||[]; title="Condição dos equipamentos AXIAGRO";
      bucketFor=row=>/danific|reforma|pendente|nao encontrado|não encontrado/i.test(`${row.statusAparelho} ${row.statusSuporte} ${row.statusCelular}`)?"pending":!isBlank(row.mac)?"done":"unknown";
    }else{
      rows=stored(AXIAGRO_INSTALLATIONS_KEY,[]); title="Frotas e kits AXIAGRO instalados";
      bucketFor=row=>(row.items||[]).length?"done":"pending";
      labels = { done: "Frotas com componentes", progress: "Em andamento", pending: "Frotas sem componentes", unknown: "Sem informação", centerSub: "com kit", badgeSuffix: "com componentes", summarySuffix: "frotas com componentes instalados" };
    }
  }else if(route==="carretasInfo"){
    rows=source; title="Conformidade dos documentos de carretas";
    bucketFor=row=>slug(row.possuiCrlv)==="sim"&&!isBlank(row.antt)?"done":isBlank(row.possuiCrlv)&&isBlank(row.antt)?"unknown":"pending";
  }else if(route==="plantio" && state.plantioTab !== "todos"){
    rows=source.filter(r=>Boolean(plantio2027ClassFor(r))); title="Andamento da manutenção · Plantio 2027 (7 classes)";
    bucketFor=row=>({"Concluído":"done","Em andamento":"progress","Pendente":"pending","Não informado":"unknown"})[normalizeStatus(row)]||"unknown";
  }else if(route==="curvaS"){
    rows=curvaSRows(); title="Andamento geral das frotas programadas";
    bucketFor=row=>({"Concluído":"done","Em andamento":"progress","Pendente":"pending","Não informado":"unknown"})[row.statusNorm]||"unknown";
  }else{
    rows=source; title=`Andamento · ${MODULES[route]?.label||"módulo"}`;
    bucketFor=row=>{
      if("status" in row)return ({"Concluído":"done","Em andamento":"progress","Pendente":"pending","Não informado":"unknown"})[normalizeStatus(row)]||"unknown";
      const value=row.situacaoGps||row.operationalStatus||row.situacao||row.possuiRadio||row.possuiCrlv||row.tacografo||"";
      const normalized=slug(value);
      if(/conclu|feito|realizado|ativo|instalado|^sim$|^ok$/.test(normalized))return "done";
      if(/andamento|manutenc|reforma/.test(normalized))return "progress";
      if(/pend|venc|danific|inativo|retirado|^nao$/.test(normalized))return "pending";
      return "unknown";
    };
  }
  const counts={done:0,progress:0,pending:0,unknown:0}; rows.forEach(row=>counts[bucketFor(row)]++);
  const total=rows.length; const pct=key=>total?Math.round(counts[key]/total*100):0;
  const donePct=pct("done"), progressPct=pct("progress"), pendingPct=pct("pending");
  const legend=[{key:"done",label:labels.done,count:counts.done},{key:"progress",label:labels.progress,count:counts.progress},{key:"pending",label:labels.pending,count:counts.pending},{key:"unknown",label:labels.unknown,count:counts.unknown}];
  const breakdownHtml = renderChecklistBreakdown(route, rows) || renderStockBreakdown(route, rows);
  return `<section class="progress-insights panel"><div class="panel-header"><div><span class="eyebrow">VISÃO DO MÓDULO</span><h3>${escapeHtml(title)}</h3><p>${total?`${total} registros considerados · atualizado a partir dos dados atuais`:"Nenhum registro cadastrado ainda nesta visão."}</p></div><span class="badge ${total&&donePct>=70?"done":""}">${donePct}% ${escapeHtml(labels.badgeSuffix)}</span></div><div class="progress-insights-content"><div class="progress-donut-wrap"><div class="progress-donut" style="--done:${donePct}%;--progress:${donePct+progressPct}%;--pending:${donePct+progressPct+pendingPct}%"><div><strong>${donePct}%</strong><small>${escapeHtml(labels.centerSub)}</small></div></div><span>${counts.done} de ${total} ${escapeHtml(labels.summarySuffix)}</span></div><div class="progress-chart-list">${legend.map(item=>`<div class="progress-chart-row"><div><span class="progress-chart-dot ${item.key}"></span><span>${escapeHtml(item.label)}</span><strong>${item.count}</strong></div><div class="progress-chart-track"><i class="${item.key}" style="width:${pct(item.key)}%"></i></div></div>`).join("")}</div></div>${breakdownHtml}</section>`;
}

function bindViewEvents() {
  $$('[data-route]', $("#app")).forEach(button => button.addEventListener("click", () => navigate(button.dataset.route)));
  $$('[data-open]').forEach(element => element.addEventListener("click", event => {
    if (event.target.closest("[data-edit], [data-team-remove], [data-radio-install-fleet], [data-term-radio-fleet]")) return;
    const [module, id] = element.dataset.open.split("|"); openDetails(module, id);
  }));
  $$('[data-edit]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); const [module, id] = button.dataset.edit.split("|"); openForm(module, id); }));
  $$('[data-tacograph-new]').forEach(button => button.addEventListener("click", () => openTacographDialog(null)));
  $$('[data-tacograph-edit]').forEach(button => button.addEventListener("click", () => openTacographDialog(button.dataset.tacographEdit)));
  $$('[data-tacograph-delete]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); deleteTacograph(button.dataset.tacographDelete); }));
  $$("[data-gps-new]").forEach(button=>button.addEventListener("click",()=>openGpsDialog()));
  $$("[data-gps-edit]").forEach(button=>button.addEventListener("click",()=>openGpsDialog(button.dataset.gpsEdit)));
  $$("[data-gps-delete]").forEach(button=>button.addEventListener("click",()=>deleteGpsEquipment(button.dataset.gpsDelete)));
  $$("[data-gps-tab]").forEach(button=>button.addEventListener("click",()=>{state.gpsTab=button.dataset.gpsTab;state.gpsStatusFilter="Todos";state.gpsTypeFilter="Todos";state.query="";render();}));
  $$('[data-gps-type]').forEach(button=>button.addEventListener("click",()=>{state.gpsTypeFilter=button.dataset.gpsType;render();}));
  $$('[data-gps-status]').forEach(button=>button.addEventListener("click",()=>{state.gpsStatusFilter=button.dataset.gpsStatus;render();}));
  $$('[data-gps-fleet-new]').forEach(button=>button.addEventListener("click",()=>openGpsFleetDialog()));
  $$('[data-gps-fleet-edit]').forEach(button=>button.addEventListener("click",()=>openGpsFleetDialog(button.dataset.gpsFleetEdit)));
  $$('[data-gps-fleet-delete]').forEach(button=>button.addEventListener("click",()=>deleteGpsFleet(button.dataset.gpsFleetDelete)));
  $$('[data-gps-install]').forEach(button=>button.addEventListener("click",()=>openGpsInstallDialog()));
  $$('[data-gps-install-item]').forEach(button=>button.addEventListener("click",()=>openGpsInstallDialog({equipmentId:button.dataset.gpsInstallItem})));
  $$('[data-gps-install-fleet]').forEach(button=>button.addEventListener("click",()=>openGpsInstallDialog({frota:button.dataset.gpsInstallFleet})));
  $$('[data-gps-return-item]').forEach(button=>button.addEventListener("click",()=>openGpsReturnDialog({equipmentId:button.dataset.gpsReturnItem})));
  $$('[data-gps-return-install]').forEach(button=>button.addEventListener("click",()=>openGpsReturnDialog({installationId:button.dataset.gpsReturnInstall})));
  $$('[data-purchase-new]').forEach(button=>button.addEventListener("click",event=>{event.stopPropagation();openPurchaseOrderDialog(null,button.dataset.purchaseNew||null);}));
  $$('[data-purchase-edit]').forEach(button=>button.addEventListener("click",()=>openPurchaseOrderDialog(button.dataset.purchaseEdit)));
  $$('[data-purchase-filter]').forEach(button=>button.addEventListener("click",()=>{state.purchaseOrderFilter=button.dataset.purchaseFilter;render();}));
  $$('[data-purchase-status]').forEach(select=>select.addEventListener("change",()=>updatePurchaseOrderStatus(select.dataset.purchaseStatus,select.value)));
  const localSearch = $("[data-local-search]");
  if (localSearch) localSearch.addEventListener("input", event => { state.query = event.target.value; state.page = 1; render(); requestAnimationFrame(() => { const input = $("[data-local-search]"); input?.focus(); input?.setSelectionRange(input.value.length, input.value.length); }); });
  const statusFilter = $("[data-status-filter]");
  if (statusFilter) statusFilter.addEventListener("change", event => { state.status = event.target.value; state.page = 1; render(); });
  const companyFilter = $("[data-company-filter]");
  if (companyFilter) companyFilter.addEventListener("change", event => { state.company = event.target.value; state.page = 1; render(); });
  $$('[data-page]').forEach(button => button.addEventListener("click", () => { state.page = Number(button.dataset.page); render(); }));
  $$('[data-view]').forEach(button => button.addEventListener("click", () => { state.viewMode = button.dataset.view; render(); }));
  $$('[data-document-filter]').forEach(button => button.addEventListener("click", () => { state.documentFilter=button.dataset.documentFilter; render(); }));
  $$('[data-document-view]').forEach(button => button.addEventListener("click", () => { state.documentView=button.dataset.documentView; render(); }));
  $$('[data-sort]').forEach(button => button.addEventListener("click", () => { const column=button.dataset.sort; state.sortDir=state.sortBy===column&&state.sortDir==='asc'?'desc':'asc'; state.sortBy=column; state.page=1; render(); }));
  $("[data-page-size]")?.addEventListener("change", event => { state.pageSize=Number(event.target.value); state.page=1; render(); });
  $$('[data-axiagro-tab]').forEach(button => button.addEventListener("click", () => { state.axiagroTab = button.dataset.axiagroTab; state.axiagroFilter="Todos"; state.purchaseOrderFilter="Todos"; state.axiagroPhoneStockId=null; state.axiagroPhoneFilter="Todos"; state.axiagroPhoneModelFilter="Todos"; state.query = ""; render(); }));
  $$('[data-axiagro-phone-open]').forEach(el => el.addEventListener("click", event => { if (event.target.closest("[data-edit], [data-purchase-new], [data-axiagro-phone-open-broken]")) return; event.stopPropagation(); state.axiagroPhoneStockId = el.dataset.axiagroPhoneOpen; state.axiagroPhoneFilter = "Todos"; state.axiagroPhoneModelFilter = "Todos"; state.query = ""; render(); }));
  $$('[data-axiagro-phone-open-broken]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); state.axiagroPhoneStockId = button.dataset.axiagroPhoneOpenBroken; state.axiagroPhoneFilter = "Quebrado"; state.axiagroPhoneModelFilter = "Todos"; state.query = ""; render(); }));
  $('[data-axiagro-phone-back]')?.addEventListener("click", () => { state.axiagroPhoneStockId = null; state.axiagroPhoneFilter = "Todos"; state.axiagroPhoneModelFilter = "Todos"; state.query = ""; render(); });
  $$('[data-axiagro-phone-filter]').forEach(button => button.addEventListener("click", () => { state.axiagroPhoneFilter = button.dataset.axiagroPhoneFilter; render(); }));
  $$('[data-axiagro-phone-model]').forEach(button => button.addEventListener("click", () => { state.axiagroPhoneModelFilter = button.dataset.axiagroPhoneModel; render(); }));
  $$('[data-axiagro-phone-new]').forEach(button => button.addEventListener("click", () => openAxiagroPhoneDialog(null, button.dataset.axiagroPhoneNew, "Disponível")));
  $$('[data-axiagro-phone-new-broken]').forEach(button => button.addEventListener("click", () => openAxiagroPhoneDialog(null, button.dataset.axiagroPhoneNewBroken, "Quebrado")));
  $$('[data-axiagro-phone-batch]').forEach(button => button.addEventListener("click", () => openAxiagroPhoneBatchDialog(button.dataset.axiagroPhoneBatch)));
  $$('[data-axiagro-phone-edit]').forEach(button => button.addEventListener("click", () => openAxiagroPhoneDialog(button.dataset.axiagroPhoneEdit)));
  $$('[data-axiagro-phone-mark-broken]').forEach(button => button.addEventListener("click", () => openAxiagroPhoneDialog(button.dataset.axiagroPhoneMarkBroken, null, "Quebrado")));
  $$('[data-axiagro-phone-mark-ok]').forEach(button => button.addEventListener("click", () => markAxiagroPhoneOk(button.dataset.axiagroPhoneMarkOk)));
  $$('[data-axiagro-phone-delete]').forEach(button => button.addEventListener("click", () => deleteAxiagroPhone(button.dataset.axiagroPhoneDelete)));
  $$('[data-axiagro-phone-sync]').forEach(button => button.addEventListener("click", () => syncAxiagroPhoneStockQuantity(button.dataset.axiagroPhoneSync)));
  $$('[data-axiagro-phone-go-fleet]').forEach(button => button.addEventListener("click", () => { state.axiagroTab = "instalacoes"; state.axiagroPhoneStockId = null; state.selectedAxiagroInstallation = button.dataset.axiagroPhoneGoFleet; state.query = ""; render(); }));
  $$('[data-plan-op]').forEach(button => button.addEventListener("click", () => { state.axiagroPlanOp = button.dataset.planOp; state.axiagroPlanType = "Todos"; render(); }));
  $$('[data-plan-type]').forEach(button => button.addEventListener("click", () => { state.axiagroPlanType = button.dataset.planType; render(); }));
  $$('[data-plan-new]').forEach(button => button.addEventListener("click", () => openAxiagroPlanDialog()));
  $$('[data-plan-group-add]').forEach(button => button.addEventListener("click", () => { const [operation, equipmentType] = button.dataset.planGroupAdd.split("|"); openAxiagroPlanDialog(null, { operation, equipmentType }); }));
  $$('[data-plan-group-kit]').forEach(button => button.addEventListener("click", () => { const [operation, equipmentType] = button.dataset.planGroupKit.split("|"); openAxiagroPlanGroupKitDialog(operation, equipmentType); }));
  $$('[data-plan-fleet-save]').forEach(button => button.addEventListener("click", () => { const id = button.dataset.planFleetSave; const input = button.closest(".plan-inline-fleet")?.querySelector("[data-plan-fleet-input]"); assignAxiagroPlanFleet(id, input?.value ?? ""); }));
  $$('[data-plan-fleet-input]').forEach(input => input.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); assignAxiagroPlanFleet(input.dataset.planFleetInput, input.value); } }));
  $$('[data-plan-batch]').forEach(button => button.addEventListener("click", () => openAxiagroPlanBatchDialog()));
  $$('[data-plan-edit]').forEach(button => button.addEventListener("click", () => openAxiagroPlanDialog(button.dataset.planEdit)));
  $$('[data-plan-toggle]').forEach(button => button.addEventListener("click", () => toggleAxiagroPlanStatus(button.dataset.planToggle)));
  $$('[data-plan-delete]').forEach(button => button.addEventListener("click", () => deleteAxiagroPlan(button.dataset.planDelete)));
  $$('[data-plan-order]').forEach(button => button.addEventListener("click", () => { const [stockId, qty] = button.dataset.planOrder.split("|"); openPurchaseOrderDialog(null, stockId, Number(qty) || 1, `Necessidade calculada no Planejamento AXIAGRO (${state.axiagroPlanOp === "Todas" ? "Plantio, Soja, Safra e Nonino" : state.axiagroPlanOp})`); }));
  $$('[data-plan-print]').forEach(button => button.addEventListener("click", () => openAxiagroPlanReportDialog()));
  $$('[data-axiagro-tab-open]').forEach(el => el.addEventListener("click", event => { if (event.target.closest("button.purchase-order, button.row-action")) return; event.stopPropagation(); state.axiagroTab = el.dataset.axiagroTabOpen; state.query = ""; render(); }));
  $$('[data-battery-front]').forEach(button => button.addEventListener("click", () => { state.axiagroBatteryFront = button.dataset.batteryFront; render(); }));
  $$('[data-battery-app]').forEach(button => button.addEventListener("click", () => { state.axiagroBatteryApp = button.dataset.batteryApp; render(); }));
  $$('[data-battery-status]').forEach(button => button.addEventListener("click", () => { state.axiagroBatteryStatus = button.dataset.batteryStatus; render(); }));
  $$('[data-battery-new]').forEach(button => button.addEventListener("click", () => openAxiagroBatteryDialog()));
  $$('[data-battery-new-group]').forEach(button => button.addEventListener("click", () => { const [front, vivencia] = button.dataset.batteryNewGroup.split("|"); openAxiagroBatteryDialog(null, { front, vivencia }); }));
  $$('[data-battery-edit]').forEach(button => button.addEventListener("click", () => openAxiagroBatteryDialog(button.dataset.batteryEdit)));
  $$('[data-battery-toggle]').forEach(button => button.addEventListener("click", () => toggleAxiagroBatteryStatus(button.dataset.batteryToggle)));
  $$('[data-battery-group-status]').forEach(button => button.addEventListener("click", () => { const [front, vivencia, nextStatus] = button.dataset.batteryGroupStatus.split("|"); setAxiagroBatteryGroupStatus(front, vivencia, nextStatus); }));
  $$('[data-battery-delete]').forEach(button => button.addEventListener("click", () => deleteAxiagroBattery(button.dataset.batteryDelete)));
  $$('[data-battery-print-term]').forEach(button => button.addEventListener("click", () => openAxiagroBatteryTermDialog()));
  $$('[data-radio-tab]').forEach(button => button.addEventListener("click", () => { state.radioTab = button.dataset.radioTab; state.radioFilter = "Todos"; state.query = ""; state.page = 1; render(); }));
  $$('[data-radio-filter]').forEach(button => button.addEventListener("click", () => { state.radioFilter = button.dataset.radioFilter; state.page = 1; render(); }));
  $$('[data-radio-stock-new]').forEach(button => button.addEventListener("click", () => openRadioStockDialog()));
  $$('[data-radio-stock-edit]').forEach(button => button.addEventListener("click", () => openRadioStockDialog(button.dataset.radioStockEdit)));
  $$('[data-radio-stock-add]').forEach(button => button.addEventListener("click", () => adjustRadioStock(button.dataset.radioStockAdd, 1, "Entrada rápida no estoque")));
  $$('[data-radio-stock-seed]').forEach(button => button.addEventListener("click", () => seedDefaultRadioStock()));
  $$('[data-radio-record-new]').forEach(button => button.addEventListener("click", () => openForm("radios")));
  $$('[data-radio-install]').forEach(button => button.addEventListener("click", () => openRadioInstallDialog()));
  $$('[data-radio-install-stock]').forEach(button => button.addEventListener("click", () => openRadioInstallDialog({ stockId: button.dataset.radioInstallStock })));
  $$('[data-radio-install-fleet]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); const row = findRecord("radios", button.dataset.radioInstallFleet); openRadioInstallDialog({ frota: String(row?.frota || ""), descricao: row?.descricao || "", setor: row?.setor || "" }); }));
  $$('[data-radio-return]').forEach(button => button.addEventListener("click", () => openRadioReturnDialog(button.dataset.radioReturn)));
  $("[data-activity-user]")?.addEventListener("change", event => { state.activityUser = event.target.value; render(); });
  $("[data-activity-module]")?.addEventListener("change", event => { state.activityModule = event.target.value; render(); });
  $$('[data-activity-action]').forEach(button => button.addEventListener("click", () => { state.activityAction = button.dataset.activityAction; render(); }));
  $$('[data-activity-open]').forEach(button => button.addEventListener("click", () => { const item = allNotifications().find(entry => String(entry.id) === button.dataset.activityOpen); openNotificationTarget(item); }));
  $$('[data-toggle-desktop-notifications]', $("#app")).forEach(button => button.addEventListener("click", toggleDesktopNotifications));
  $$('[data-notifications-read-all]', $("#app")).forEach(button => button.addEventListener("click", markAllNotificationsRead));
  $$('[data-notifications-clear-all]', $("#app")).forEach(button => button.addEventListener("click", clearAllNotifications));
  $$('[data-notification-delete]', $("#app")).forEach(button => button.addEventListener("click", () => deleteNotificationEntry(button.dataset.notificationDelete)));
  $("[data-curvas-module]")?.addEventListener("change", event => { state.curvaSModule = event.target.value; state.page = 1; render(); });
  $$('[data-curvas-tab]').forEach(button => button.addEventListener("click", () => { state.curvaSTab = button.dataset.curvasTab; render(); }));
  $$('[data-curvas-activity]').forEach(button => button.addEventListener("click", () => { state.curvaSActivity = button.dataset.curvasActivity; state.page = 1; render(); }));
  $$('[data-curvas-filter]').forEach(button => button.addEventListener("click", () => { state.curvaSFilter = button.dataset.curvasFilter; state.page = 1; render(); }));
  $$('[data-curvas-edit]').forEach(button => button.addEventListener("click", () => { const [mod, id] = button.dataset.curvasEdit.split("|"); openCurvaSDialog(mod, id); }));
  $$('[data-curvas-apply-pbi]').forEach(button => button.addEventListener("click", () => applyPowerBiForecastsToSystem()));
  $$('[data-axiagro-filter]').forEach(button => button.addEventListener("click", () => { state.axiagroFilter=button.dataset.axiagroFilter; render(); }));
  $$('[data-axiagro-front]').forEach(button => button.addEventListener("click", () => { state.axiagroFront=button.getAttribute("data-axiagro-front") || "Todas"; state.selectedAxiagroInstallation=null; render(); }));
  $("[data-axiagro-new]")?.addEventListener("click", event => openForm(event.currentTarget.dataset.axiagroNew));
  $("[data-installation-new]")?.addEventListener("click", () => openInstallationDialog());
  $$('[data-installation-open]').forEach(button=>button.addEventListener("click",()=>{state.selectedAxiagroInstallation=button.dataset.installationOpen;render();}));
  $("[data-installation-back]")?.addEventListener("click",()=>{state.selectedAxiagroInstallation=null;render();});
  $("[data-installation-edit]")?.addEventListener("click",event=>openInstallationDialog(event.currentTarget.dataset.installationEdit));
  $$('[data-installation-delete]').forEach(button=>button.addEventListener("click",event=>{event.stopPropagation();deleteInstallation(button.dataset.installationDelete);}));
  $("[data-installation-clear-all]")?.addEventListener("click",()=>clearAllAxiagroInstallations());
  $("[data-install-item]")?.addEventListener("click",event=>installAxiagroItem(event.currentTarget.dataset.installItem));
  $$('[data-remove-install-item]').forEach(button=>button.addEventListener("click",event=>{const [installationId,entryId]=event.currentTarget.dataset.removeInstallItem.split("|");openAxiagroReturnDialog(installationId,entryId);}));
  $$('[data-employee-view]').forEach(button => button.addEventListener("click", () => { state.employeeView = button.dataset.employeeView; state.page = 1; render(); }));
  $$('[data-employee-location]').forEach(button => button.addEventListener("click", () => { state.employeeLocation = button.dataset.employeeLocation; state.employeeView = "list"; state.page = 1; render(); }));
  $("[data-location-filter]")?.addEventListener("change", event => { state.employeeLocation = event.target.value; state.employeeView = event.target.value === "Todos" ? state.employeeView : "list"; state.page = 1; render(); });
  $("[data-clear-location]")?.addEventListener("click", () => { state.employeeLocation = "Todos"; state.employeeView = "locations"; state.page = 1; render(); });
  $$('[data-team-new]').forEach(button => button.addEventListener("click", () => openTeamDialog()));
  $$('[data-team-open]').forEach(button => button.addEventListener("click", () => { state.selectedTeam = button.dataset.teamOpen; state.teamQuery = ""; render(); }));
  $("[data-team-back]")?.addEventListener("click", () => { state.selectedTeam = null; state.teamQuery = ""; render(); });
  $$('[data-team-edit]').forEach(button => button.addEventListener("click", () => openTeamDialog(button.dataset.teamEdit)));
  $$('[data-team-delete]').forEach(button => button.addEventListener("click", () => deleteTeam(button.dataset.teamDelete)));
  $$('[data-team-duplicate]').forEach(button => button.addEventListener("click", () => duplicateTeam(button.dataset.teamDuplicate)));
  $$('[data-team-export]').forEach(button => button.addEventListener("click", () => exportTeam(button.dataset.teamExport)));
  $("[data-team-add]")?.addEventListener("click", event => addTeamMember(event.currentTarget.dataset.teamAdd));
  $("#teamEmployeeSearch")?.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); addTeamMember($("[data-team-add]")?.dataset.teamAdd); } });
  $("[data-team-search]")?.addEventListener("input", event => { state.teamQuery = event.target.value; render(); requestAnimationFrame(() => { const input=$("[data-team-search]"); input?.focus(); input?.setSelectionRange(input.value.length,input.value.length); }); });
  $("[data-team-member-search]")?.addEventListener("input", event => { state.teamQuery = event.target.value; render(); requestAnimationFrame(() => { const input=$("[data-team-member-search]"); input?.focus(); input?.setSelectionRange(input.value.length,input.value.length); }); });
  $("[data-team-status]")?.addEventListener("change", event => { state.teamStatus = event.target.value; render(); });
  $$('[data-team-remove]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); const [teamId,employeeId]=button.dataset.teamRemove.split("|"); removeTeamMember(teamId,employeeId); }));
  $$('[data-checklist-stage]').forEach(button => button.addEventListener("click", () => { const [route, field] = button.dataset.checklistStage.split("|"); openChecklistStageModal(route, field); }));
  $$('[data-trailer-report]').forEach(button => button.addEventListener("click", () => openTrailerReportDialog()));
  $$('[data-term-axiagro-inst]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); openAxiagroInstallationTerm(button.dataset.termAxiagroInst); }));
  $$('[data-term-phones-ti]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); openAxiagroPhonesTiTerm(button.dataset.termPhonesTi); }));
  $$('[data-term-gps-item]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); if (button.dataset.termGpsItem) openGpsItemTerm(button.dataset.termGpsItem); else if (button.dataset.termGpsFleet) openGpsFleetTerm(button.dataset.termGpsFleet); }));
  $$('[data-term-gps-fleet]:not([data-term-gps-item])').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); openGpsFleetTerm(button.dataset.termGpsFleet); }));
  $$('[data-term-gps-equip]').forEach(button => button.addEventListener("click", () => openGpsEquipmentTerm()));
  $$('[data-term-gps-warehouse]').forEach(button => button.addEventListener("click", () => openGpsWarehouseTerm()));
  $$('[data-term-radio-inst]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); openRadioInstallTerm(button.dataset.termRadioInst); }));
  $$('[data-term-radio-fleet]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); openRadioFleetTerm(button.dataset.termRadioFleet); }));
  $$('[data-term-new]').forEach(button => button.addEventListener("click", () => {
    const isAxi = button.dataset.termNew === "axiagro";
    openHandoverTermDialog({
      title: isAxi ? "TERMO DE ENTREGA E RETIRADA DE EQUIPAMENTOS AXIAGRO" : "TERMO DE RETIRADA DE CONTROLADORA E RÁDIO COMUNICADOR",
      pickupLocation: "CONTROLE/AXIAGRO",
      department: "AGRÍCOLA",
      sector: "CCT",
      items: [{ qty: 1, description: isAxi ? "" : "RÁDIO MOTOROLA – " }]
    });
  }));
  $$('[data-action="copy-plantio-whats"]').forEach(button => button.addEventListener("click", () => copyPlantioFleetsForWhatsApp()));
  $$('[data-plantio-tab]').forEach(button => button.addEventListener("click", () => { state.plantioTab = button.dataset.plantioTab; state.page = 1; render(); }));
  $$('[data-plantio-class]').forEach(button => button.addEventListener("click", () => { state.plantioClass = button.dataset.plantioClass; render(); }));
  $$('[data-plantio-add-class]').forEach(button => button.addEventListener("click", event => { event.stopPropagation(); openForm("plantio", null, { equipamento: button.dataset.plantioAddClass }); }));
  $$('[data-plantio-quick-status]').forEach(select => select.addEventListener("change", event => { event.stopPropagation(); updatePlantioQuickStatus(select.dataset.plantioQuickStatus, select.value); }));
  $$('[data-action="print"]').forEach(button => button.addEventListener("click", () => state.route === "carretasReforma" ? openTrailerReportDialog() : print()));
  $$('[data-action="export-csv"]').forEach(button => button.addEventListener("click", () => exportCsv(state.route)));
  $$('[data-raw-sheet]').forEach(button => button.addEventListener("click", () => { state.rawSheet = { index: Number(button.dataset.rawSheet) }; render(); }));
  $("[data-back-raw]")?.addEventListener("click", () => { state.rawSheet = null; render(); });
}

function openInstallationDialog(installationId=null){
  const installation=stored(AXIAGRO_INSTALLATIONS_KEY,[]).find(item=>item.id===installationId)||{};
  const fleetInput=$("#installationFleet"); const fleetOptions=$("#installation-fleet-options") || document.createElement("datalist"); fleetOptions.id="installation-fleet-options"; fleetOptions.innerHTML=(state.data.modules.frotasBusca||[]).map(item=>`<option value="${escapeHtml(item.frota)}">${escapeHtml(`${item.equipamento} · ${item.placa||item.chassi||'sem identificação'}`)}</option>`).join(""); if(!fleetOptions.parentElement) document.body.appendChild(fleetOptions); fleetInput?.setAttribute("list","installation-fleet-options");
  $("#installationFleet").value=installation.fleet||""; $("#installationFront").value=installation.front||""; $("#installationDescription").value=installation.description||""; $("#installationLocation").value=installation.location||""; $("#installationStatus").value=installation.operationalStatus||"Em operação";
  $("#installationForm").dataset.installationId=installationId||"";
  if($("#installationDialogTitle")) $("#installationDialogTitle").textContent=installationId?"Editar equipamento":"Cadastrar equipamento";
  if($("#saveInstallationButton")) $("#saveInstallationButton").textContent=installationId?"Salvar alterações":"Cadastrar equipamento";
  $("#deleteInstallationButton")?.classList.toggle("hidden",!installationId);
  $("#installationDialog").showModal();
}

function saveInstallation(event){
  event.preventDefault(); const values=Object.fromEntries(new FormData(event.currentTarget).entries()); const id=event.currentTarget.dataset.installationId; const installations=stored(AXIAGRO_INSTALLATIONS_KEY,[]);
  if (state.data.modules.frotasBusca?.length && !state.data.modules.frotasBusca.some(item => String(item.frota).trim() === String(values.fleet).trim())) return toast("Selecione uma frota existente na Busca Frota.");
  if(id){const item=installations.find(entry=>entry.id===id);if(item)Object.assign(item,values,{updatedAt:new Date().toISOString()});}
  else {const item={id:`installation-${Date.now()}`,...values,items:[],createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};installations.push(item);state.selectedAxiagroInstallation=item.id;}
  save(AXIAGRO_INSTALLATIONS_KEY,installations); audit(id?"Edição":"Inclusão","axiagroControle",{id:id||state.selectedAxiagroInstallation,frota:values.fleet},"Equipamento AXIAGRO"); $("#installationDialog").close(); toast("Equipamento AXIAGRO salvo."); render();
}

function deleteInstallation(installationId){
  const installations=stored(AXIAGRO_INSTALLATIONS_KEY,[]);
  const target=installations.find(item=>item.id===installationId);
  if(!target) return;
  const installedQty=(target.items||[]).reduce((sum,entry)=>sum+(Number(entry.quantity)||0),0);
  const extra=installedQty?`\n\nOs ${installedQty} componente(s) instalado(s) serão devolvidos automaticamente ao estoque disponível.`:"";
  if(!confirm(`Excluir a frota ${target.fleet} do AXIAGRO?${extra}`)) return;
  (target.items||[]).forEach(entry=>{changeAxiagroStock(entry.stockId,Number(entry.quantity)||0);if(entry.mac)releaseAxiagroPhoneFromInstall(entry.stockId,entry.mac,"OK","");});
  const deleted=stored(DELETED_AXIAGRO_INSTALLATIONS_KEY,[]);
  if(!deleted.includes(installationId)) deleted.push(installationId);
  save(DELETED_AXIAGRO_INSTALLATIONS_KEY,deleted);
  save(AXIAGRO_INSTALLATIONS_KEY,installations.filter(item=>item.id!==installationId));
  if(state.selectedAxiagroInstallation===installationId) state.selectedAxiagroInstallation=null;
  if($("#installationDialog")?.open) $("#installationDialog").close();
  audit("Exclusão","axiagroControle",{id:installationId,frota:target.fleet},installedQty?`Frota removida do AXIAGRO (${installedQty} componente(s) devolvido(s) ao estoque)`:"Frota removida do AXIAGRO");
  toast(installedQty?`Frota ${target.fleet} excluída e ${installedQty} componente(s) devolvido(s) ao estoque.`:`Frota ${target.fleet} excluída do AXIAGRO.`);
  render();
}

async function clearAllAxiagroInstallations(){
  const installations=stored(AXIAGRO_INSTALLATIONS_KEY,[]);
  if(!installations.length) return;
  const totalItems=installations.reduce((sum,item)=>sum+(item.items||[]).reduce((s,e)=>s+(Number(e.quantity)||0),0),0);
  const extra=totalItems?`\n\nOs ${totalItems} componente(s) instalado(s) voltarão automaticamente ao estoque disponível.`:"";
  if(!confirm(`Excluir todas as ${installations.length} frotas cadastradas no AXIAGRO?${extra}`)) return;
  installations.forEach(item=>(item.items||[]).forEach(entry=>{changeAxiagroStock(entry.stockId,Number(entry.quantity)||0);if(entry.mac)releaseAxiagroPhoneFromInstall(entry.stockId,entry.mac,"OK","");}));
  localStorage.setItem(AXIAGRO_INSTALLATIONS_CLEARED_AT_KEY,new Date().toISOString());
  localStorage.setItem(AXIAGRO_INSTALLATIONS_KEY,"[]");
  localStorage.setItem(DELETED_AXIAGRO_INSTALLATIONS_KEY,"[]");
  state.selectedAxiagroInstallation=null;
  audit("Exclusão","axiagroControle",{id:"axiagro-clear-all",frota:"AXIAGRO"},`${installations.length} frota(s) removida(s) do AXIAGRO`);
  await Promise.race([window.FirebaseSync?.pushNow?.()||Promise.resolve(false),new Promise(r=>setTimeout(()=>r(false),5000))]);
  toast("Todas as frotas cadastradas no AXIAGRO foram excluídas.");
  render();
}

function openPurchaseOrderDialog(orderId=null,stockId=null,presetQty=null,presetNotes=""){
  const orders=stored(AXIAGRO_PURCHASE_ORDERS_KEY,[]);const order=orders.find(item=>item.id===orderId)||{};const form=$("#purchaseOrderForm");form.reset();form.dataset.orderId=orderId||"";
  const items=state.data.modules.axiagroEstoque||[];$("#purchaseStockItem").innerHTML=`<option value="">Selecione o item</option>${items.map(item=>`<option value="${escapeHtml(item.id)}">${escapeHtml(item.equipamento)} · ${escapeHtml(item.modelo||"sem modelo")} · estoque: ${Number(item.quantidade)||0}</option>`).join("")}`;
  $("#purchaseStockItem").value=order.stockId||stockId||"";$("#purchaseQuantity").value=order.quantity||presetQty||1;$("#purchaseRequester").value=order.requester||window.FirebaseSync?.user?.email||"";
  const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());const todayValue=today.toISOString().slice(0,10);
  $("#purchaseRequestedAt").value=order.requestedAt||todayValue;$("#purchaseSupplier").value=order.supplier||"";$("#purchaseExternalNumber").value=order.orderNumber||"";$("#purchaseExpectedDate").value=order.expectedDate||"";$("#purchaseNotes").value=order.notes||presetNotes||"";
  $("#purchaseOrderDialogTitle").textContent=orderId?"Editar pedido de compra":"Registrar pedido de compra";$("#purchaseOrderDialog").showModal();
}

function renderPlanItemsGrid(containerSelector, selectedItems = []) {
  const container = $(containerSelector);
  if (!container) return;
  const stock = state.data?.modules?.axiagroEstoque || [];
  const qtyByStock = new Map((selectedItems || []).map(e => [e.stockId, Number(e.quantity) || 0]));
  container.innerHTML = stock.map(item => {
    const qty = qtyByStock.get(item.id) || 0;
    const avail = Number.isFinite(Number(item.quantidade)) ? `${item.quantidade} disp.` : "sem saldo";
    return `<div class="plan-item-row ${qty > 0 ? "selected" : ""}" data-plan-stock-row="${escapeHtml(item.id)}">
      <div class="plan-item-label"><strong>${escapeHtml(item.equipamento)}</strong><small>${escapeHtml(item.modelo && item.modelo !== "-" ? `${item.modelo} · ` : "")}${avail}</small></div>
      <input type="number" min="0" step="1" class="plan-item-qty" data-plan-stock-qty="${escapeHtml(item.id)}" value="${qty}" aria-label="Quantidade de ${escapeHtml(item.equipamento)}">
    </div>`;
  }).join("");
  $$("[data-plan-stock-qty]", container).forEach(input => {
    input.addEventListener("input", () => {
      const row = input.closest(".plan-item-row");
      row?.classList.toggle("selected", (Number(input.value) || 0) > 0);
    });
  });
}

function readPlanItemsGrid(containerSelector) {
  const container = $(containerSelector);
  if (!container) return [];
  return $$("[data-plan-stock-qty]", container)
    .map(input => ({ stockId: input.dataset.planStockQty, quantity: Math.max(0, Math.floor(Number(input.value) || 0)) }))
    .filter(e => e.stockId && e.quantity > 0);
}

function applyDefaultAxiagroPlanKit(containerSelector, equipmentType = "") {
  const container = $(containerSelector);
  if (!container) return;
  const stock = state.data?.modules?.axiagroEstoque || [];
  const kitMap = new Map(buildDefaultKitItemsForType(equipmentType, stock).map(e => [e.stockId, e.quantity]));
  stock.forEach(item => {
    const input = container.querySelector(`[data-plan-stock-qty="${CSS.escape(item.id)}"]`);
    if (!input) return;
    const val = kitMap.get(item.id) || 0;
    input.value = String(val);
    input.closest(".plan-item-row")?.classList.toggle("selected", val > 0);
  });
}

function clearAxiagroPlanKit(containerSelector) {
  const container = $(containerSelector);
  if (!container) return;
  $$("[data-plan-stock-qty]", container).forEach(input => {
    input.value = "0";
    input.closest(".plan-item-row")?.classList.remove("selected");
  });
}

function autofillAxiagroPlanFleet() {
  const fleetKey = String($("#axiagroPlanFleet")?.value || "").trim();
  if (!fleetKey) return;
  const info = (state.data?.modules?.frotasBusca || []).find(item => String(item.frota || "").trim() === fleetKey);
  if (!info) return;
  if ($("#axiagroPlanDescription") && !$("#axiagroPlanDescription").value.trim() && info.equipamento) {
    $("#axiagroPlanDescription").value = [info.equipamento, info.modelo].filter(Boolean).join(" · ");
  }
}

function updateAxiagroPlanSlotsVisibility() {
  const form = $("#axiagroPlanForm");
  const slotsField = $("#axiagroPlanSlotsField");
  if (!form || !slotsField) return;
  const isEditing = Boolean(form.dataset.planId);
  const isGroupKit = Boolean(form.dataset.groupOp);
  const hasFleet = Boolean(String($("#axiagroPlanFleet")?.value || "").trim());
  slotsField.classList.toggle("hidden", isEditing || isGroupKit || hasFleet);
}

function openAxiagroPlanDialog(planId = null, preset = null) {
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const plan = planId ? plans.find(p => p.id === planId) : null;
  if (planId && !plan) return;
  const form = $("#axiagroPlanForm");
  form.reset();
  form.classList.remove("plan-group-kit-mode");
  form.dataset.planId = planId || "";
  form.dataset.groupOp = "";
  form.dataset.groupType = "";
  const list = $("#axiagroPlanFleetOptions");
  if (list) {
    list.innerHTML = (state.data?.modules?.frotasBusca || [])
      .map(item => `<option value="${escapeHtml(item.frota)}">${escapeHtml(`${item.equipamento || "Equipamento"}${item.modelo ? ` · ${item.modelo}` : ""}${item.placa ? ` · ${item.placa}` : ""}`)}</option>`)
      .join("");
  }
  const opVal = plan?.operation || preset?.operation || (state.axiagroPlanOp !== "Todas" ? state.axiagroPlanOp : "Plantio");
  const typeVal = plan?.equipmentType || preset?.equipmentType || (state.axiagroPlanType !== "Todos" ? state.axiagroPlanType : "");
  $("#axiagroPlanOperation").disabled = false;
  $("#axiagroPlanType").readOnly = false;
  $("#axiagroPlanOperation").value = opVal;
  $("#axiagroPlanType").value = typeVal;
  $("#axiagroPlanStatus").value = plan?.status || "Planejado";
  $("#axiagroPlanFleet").value = plan?.fleet || "";
  $("#axiagroPlanSlots").value = "1";
  $("#axiagroPlanFront").value = plan?.front || (opVal === "Plantio" ? "Plantio 2027" : "");
  $("#axiagroPlanDescription").value = plan?.description || "";
  $("#axiagroPlanNotes").value = plan?.notes || "";
  $("#axiagroPlanDialogTitle").textContent = planId ? `Editar planejamento · ${axiagroPlanLabel(plan)}` : (typeVal ? `Planejar ${typeVal} (${opVal})` : "Planejar equipamento AXIAGRO");
  $("#axiagroPlanKitHeading").textContent = "Equipamentos do estoque AXIAGRO previstos por unidade";
  $("#saveAxiagroPlanButton").textContent = planId ? "Salvar alterações" : "Salvar planejamento";
  $("#deleteAxiagroPlanButton")?.classList.toggle("hidden", !planId);
  renderPlanItemsGrid("#axiagroPlanItemsGrid", plan?.items || []);
  if (!planId) applyDefaultAxiagroPlanKit("#axiagroPlanItemsGrid", typeVal);
  updateAxiagroPlanSlotsVisibility();
  $("#axiagroPlanDialog").showModal();
}

function openAxiagroPlanGroupKitDialog(operation, equipmentType) {
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const pendingGroup = plans.filter(p => p.operation === operation && (p.equipmentType || "Equipamento") === equipmentType && p.status !== "Instalado");
  if (!pendingGroup.length) return toast(`Todos os equipamentos de ${equipmentType} (${operation}) já estão marcados como Instalados.`);
  const form = $("#axiagroPlanForm");
  form.reset();
  form.classList.add("plan-group-kit-mode");
  form.dataset.planId = "";
  form.dataset.groupOp = operation;
  form.dataset.groupType = equipmentType;
  $("#axiagroPlanOperation").value = operation;
  $("#axiagroPlanOperation").disabled = true;
  $("#axiagroPlanType").value = equipmentType;
  $("#axiagroPlanType").readOnly = true;
  $("#axiagroPlanDialogTitle").textContent = `Ajustar kit do grupo · ${equipmentType} (${operation})`;
  $("#axiagroPlanKitHeading").textContent = `Kit aplicado aos ${pendingGroup.length} equipamento${pendingGroup.length === 1 ? "" : "s"} pendente${pendingGroup.length === 1 ? "" : "s"} de ${equipmentType}`;
  $("#saveAxiagroPlanButton").textContent = `Aplicar kit ao grupo (${pendingGroup.length})`;
  $("#deleteAxiagroPlanButton")?.classList.add("hidden");
  renderPlanItemsGrid("#axiagroPlanItemsGrid", pendingGroup[0].items || []);
  updateAxiagroPlanSlotsVisibility();
  $("#axiagroPlanDialog").showModal();
}

function assignAxiagroPlanFleet(planId, rawFleet) {
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const plan = plans.find(p => p.id === planId);
  if (!plan) return;
  const fleet = String(rawFleet || "").trim();
  const prevFleet = String(plan.fleet || "").trim();
  if (!fleet && !prevFleet) return toast("Digite o número da frota antes de salvar.");
  if (fleet === prevFleet) return toast(`Frota ${fleet} já está vinculada a ${axiagroPlanLabel(plan)}.`);
  plan.fleet = fleet;
  if (fleet && !plan.description) {
    const info = (state.data?.modules?.frotasBusca || []).find(item => String(item.frota || "").trim() === fleet);
    if (info?.equipamento) plan.description = [info.equipamento, info.modelo].filter(Boolean).join(" · ");
  }
  plan.updatedAt = new Date().toISOString();
  save(AXIAGRO_PLANNING_KEY, plans);
  audit("Edição", "axiagroEstoque", { id: plan.id, frota: fleet || plan.equipmentType || "Vaga" }, `Planejamento ${plan.operation} (${plan.equipmentType || "Equipamento"} #${plan.slotNumber || 1}): frota ${prevFleet || "vazia"} → ${fleet || "vazia"}`, [{ field: "fleet", before: prevFleet, after: fleet }]);
  toast(fleet ? `Frota ${fleet} vinculada a ${plan.equipmentType || "Equipamento"} #${plan.slotNumber || 1}.` : `Frota removida da vaga ${plan.equipmentType || "Equipamento"} #${plan.slotNumber || 1}.`);
  render();
}

function saveAxiagroPlan(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const planId = form.dataset.planId || "";
  const groupOp = form.dataset.groupOp || "";
  const groupType = form.dataset.groupType || "";
  const items = readPlanItemsGrid("#axiagroPlanItemsGrid");
  if (!items.length) return toast("Selecione pelo menos 1 equipamento do estoque AXIAGRO com quantidade maior que zero.");
  const now = new Date().toISOString();
  const plans = stored(AXIAGRO_PLANNING_KEY, []);

  if (groupOp && groupType) {
    let updated = 0;
    plans.forEach(p => {
      if (p.operation === groupOp && (p.equipmentType || "Equipamento") === groupType && p.status !== "Instalado") {
        p.items = items.map(e => ({ ...e }));
        p.updatedAt = now;
        updated++;
      }
    });
    save(AXIAGRO_PLANNING_KEY, plans);
    audit("Edição", "axiagroEstoque", { id: `axi-plan-group-${Date.now()}`, frota: groupType }, `Kit do grupo ${groupType} (${groupOp}) atualizado em ${updated} equipamento(s)`);
    $("#axiagroPlanDialog").close();
    toast(`Kit atualizado para ${updated} equipamento(s) pendente(s) de ${groupType} (${groupOp}).`, 3800);
    render();
    return;
  }

  const raw = Object.fromEntries(new FormData(form).entries());
  const equipmentType = String(raw.equipmentType || "").trim();
  if (!equipmentType) return toast("Informe o tipo de equipamento (ex.: Plantadora, Colhedora, Vivência).");
  const fleet = String(raw.fleet || "").trim();
  const operation = AXIAGRO_PLAN_OPERATIONS.includes(raw.operation) ? raw.operation : "Plantio";
  const status = raw.status || "Planejado";
  const front = String(raw.front || "").trim();
  const description = String(raw.description || "").trim();
  const notes = String(raw.notes || "").trim();

  if (planId) {
    const existing = plans.find(p => p.id === planId);
    if (!existing) return toast("Planejamento não encontrado.");
    Object.assign(existing, { operation, equipmentType, status, fleet, front, description, notes, items, updatedAt: now });
    audit("Edição", "axiagroEstoque", { id: existing.id, frota: fleet || equipmentType }, `Planejamento ${operation} · ${axiagroPlanLabel(existing)} (${items.reduce((s, e) => s + e.quantity, 0)} itens)`);
    save(AXIAGRO_PLANNING_KEY, plans);
    $("#axiagroPlanDialog").close();
    toast(`Planejamento de ${axiagroPlanLabel(existing)} atualizado.`);
    render();
    return;
  }

  const count = fleet ? 1 : Math.max(1, Math.min(100, Math.floor(Number(raw.slots) || 1)));
  const startSlot = nextAxiagroPlanSlot(plans, operation, equipmentType);
  for (let i = 0; i < count; i++) {
    plans.push({
      id: `axi-plan-${crypto.randomUUID()}`,
      operation,
      equipmentType,
      slotNumber: startSlot + i,
      status,
      fleet: i === 0 ? fleet : "",
      front,
      description,
      notes,
      items: items.map(e => ({ ...e })),
      createdAt: now,
      updatedAt: now
    });
  }
  save(AXIAGRO_PLANNING_KEY, plans);
  audit("Inclusão", "axiagroEstoque", { id: `axi-plan-add-${Date.now()}`, frota: fleet || equipmentType }, `${count}× ${equipmentType} planejado(s) para ${operation}${fleet ? ` (Frota ${fleet})` : " (sem frota definida)"}`);
  $("#axiagroPlanDialog").close();
  toast(fleet ? `${equipmentType} (Frota ${fleet}) adicionado ao planejamento de ${operation}.` : `${count} vaga(s) de ${equipmentType} adicionada(s) ao planejamento de ${operation}.`);
  render();
}

function toggleAxiagroPlanStatus(planId) {
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const plan = plans.find(p => p.id === planId);
  if (!plan) return;
  const prev = plan.status || "Planejado";
  plan.status = prev === "Instalado" ? "Planejado" : "Instalado";
  plan.updatedAt = new Date().toISOString();
  save(AXIAGRO_PLANNING_KEY, plans);
  const label = axiagroPlanLabel(plan);
  audit("Edição", "axiagroEstoque", { id: plan.id, frota: plan.fleet || plan.equipmentType || "Vaga" }, `Planejamento ${plan.operation} (${label}): ${prev} → ${plan.status}`, [{ field: "status", before: prev, after: plan.status }]);
  toast(plan.status === "Instalado" ? `${label} marcado como Instalado (removido da necessidade de compra).` : `${label} reaberto como Planejado.`);
  render();
}

function deleteAxiagroPlan(planId) {
  if (!planId) return;
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const target = plans.find(p => p.id === planId);
  if (!target) return;
  const label = axiagroPlanLabel(target);
  if (!confirm(`Excluir ${label} (${target.operation}) do planejamento AXIAGRO?`)) return;
  const deleted = stored(DELETED_AXIAGRO_PLANNING_KEY, []);
  if (!deleted.includes(planId)) deleted.push(planId);
  save(DELETED_AXIAGRO_PLANNING_KEY, deleted);
  save(AXIAGRO_PLANNING_KEY, plans.filter(p => p.id !== planId));
  audit("Exclusão", "axiagroEstoque", { id: planId, frota: target.fleet || target.equipmentType || "Vaga" }, `Planejamento ${target.operation} · ${label} excluído`);
  if ($("#axiagroPlanDialog")?.open) $("#axiagroPlanDialog").close();
  toast(`Planejamento de ${label} excluído.`);
  render();
}

function openAxiagroPlanBatchDialog() {
  const form = $("#axiagroPlanBatchForm");
  form.reset();
  const opVal = state.axiagroPlanOp !== "Todas" ? state.axiagroPlanOp : "Plantio";
  const typeVal = state.axiagroPlanType !== "Todos" ? state.axiagroPlanType : "";
  $("#axiagroPlanBatchOperation").value = opVal;
  $("#axiagroPlanBatchType").value = typeVal;
  $("#axiagroPlanBatchFront").value = opVal === "Plantio" ? "Plantio 2027" : "";
  renderPlanItemsGrid("#axiagroPlanBatchItemsGrid", []);
  applyDefaultAxiagroPlanKit("#axiagroPlanBatchItemsGrid", typeVal);
  $("#axiagroPlanBatchDialog").showModal();
}

function saveAxiagroPlanBatch(event) {
  event.preventDefault();
  const raw = Object.fromEntries(new FormData(event.currentTarget).entries());
  const operation = AXIAGRO_PLAN_OPERATIONS.includes(raw.operation) ? raw.operation : "Plantio";
  const equipmentType = String(raw.equipmentType || "").trim();
  if (!equipmentType) return toast("Informe o tipo de equipamento (ex.: Colhedora, Trator Transbordo).");
  const front = String(raw.front || "").trim();
  const items = readPlanItemsGrid("#axiagroPlanBatchItemsGrid");
  if (!items.length) return toast("Selecione pelo menos 1 componente do kit com quantidade maior que zero.");
  const fleets = [...new Set(String(raw.fleets || "").split(/[\r\n,;]+/).map(s => s.trim()).filter(Boolean))];
  const qty = fleets.length || Math.max(0, Math.min(100, Math.floor(Number(raw.qty) || 0)));
  if (!qty) return toast("Informe a quantidade de vagas ou cole os números das frotas.");
  const buscaByFleet = new Map((state.data?.modules?.frotasBusca || []).map(f => [String(f.frota || "").trim(), f]));
  const plans = stored(AXIAGRO_PLANNING_KEY, []);
  const startSlot = nextAxiagroPlanSlot(plans, operation, equipmentType);
  const now = new Date().toISOString();
  for (let i = 0; i < qty; i++) {
    const fleet = fleets[i] || "";
    const info = fleet ? buscaByFleet.get(fleet) : null;
    plans.push({
      id: `axi-plan-${crypto.randomUUID()}`,
      operation,
      equipmentType,
      slotNumber: startSlot + i,
      status: "Planejado",
      fleet,
      front,
      description: info ? [info.equipamento, info.modelo].filter(Boolean).join(" · ") : "",
      notes: "",
      items: items.map(e => ({ ...e })),
      createdAt: now,
      updatedAt: now
    });
  }
  save(AXIAGRO_PLANNING_KEY, plans);
  audit("Inclusão", "axiagroEstoque", { id: `axi-plan-batch-${Date.now()}`, frota: equipmentType }, `${qty}× ${equipmentType} planejado(s) em lote para ${operation}${fleets.length ? " (com frotas)" : " (aguardando frotas)"}`);
  $("#axiagroPlanBatchDialog").close();
  toast(`${qty} equipamento(s) de ${equipmentType} adicionado(s) ao planejamento de ${operation}. Necessidade de compra recalculada.`, 4000);
  render();
}

function readAxiagroPlanReportOptions() {
  const opFilter = $("#axiagroPlanReportScope")?.value || state.axiagroPlanOp || "Todas";
  const defaultRef = opFilter === "Plantio" ? "Plantio 2027 — Levantamento AXIAGRO" : opFilter === "Todas" ? "Planejamento Geral AXIAGRO (Plantio, Soja, Safra e Nonino)" : `${opFilter} — Levantamento AXIAGRO`;
  return {
    opFilter,
    reference: String($("#axiagroPlanReportRef")?.value || "").trim() || defaultRef,
    author: String($("#axiagroPlanReportAuthor")?.value || "").trim(),
    recipient: String($("#axiagroPlanReportRecipient")?.value || "").trim() || "Gerência Agrícola / Operacional",
    note: String($("#axiagroPlanReportNote")?.value || "").trim(),
    showScope: $("#axiagroPlanReportShowScope") ? $("#axiagroPlanReportShowScope").checked : true,
    showBuyList: $("#axiagroPlanReportShowBuyList") ? $("#axiagroPlanReportShowBuyList").checked : true,
    showFullStock: $("#axiagroPlanReportShowFullStock") ? $("#axiagroPlanReportShowFullStock").checked : true,
    showSignatures: $("#axiagroPlanReportShowSignatures") ? $("#axiagroPlanReportShowSignatures").checked : true
  };
}

function openAxiagroPlanReportDialog() {
  const dialog = $("#axiagroPlanReportDialog");
  if (!dialog) return printAxiagroPlanReport();
  const scope = $("#axiagroPlanReportScope");
  if (scope) scope.value = state.axiagroPlanOp || "Todas";
  const ref = $("#axiagroPlanReportRef");
  if (ref) {
    const op = scope?.value || "Todas";
    ref.value = op === "Plantio" ? "Plantio 2027 — Levantamento AXIAGRO" : op === "Todas" ? "Plantio 2027 / Planejamento Geral AXIAGRO" : `${op} — Levantamento AXIAGRO`;
  }
  const author = $("#axiagroPlanReportAuthor");
  if (author && !author.value.trim()) {
    const u = window.FirebaseSync?.user;
    author.value = u?.displayName || u?.email || "";
  }
  renderAxiagroPlanReportPreview();
  dialog.showModal();
}

function renderAxiagroPlanReportPreview() {
  const box = $("#axiagroPlanReportPreview");
  if (!box) return;
  const opts = readAxiagroPlanReportOptions();
  const stock = state.data?.modules?.axiagroEstoque || [];
  const demand = computeAxiagroPlanDemand(stock, opts.opFilter);
  const plans = stored(AXIAGRO_PLANNING_KEY, []).filter(p => p.status !== "Instalado" && (opts.opFilter === "Todas" || p.operation === opts.opFilter));
  const totalPlanned = demand.reduce((s, r) => s + r.totalPlanned, 0);
  const totalBuy = demand.reduce((s, r) => s + r.toBuy, 0);
  const buyRows = demand.filter(r => r.toBuy > 0);
  const totalStockAvailable = stock.reduce((s, item) => s + (Number.isFinite(Number(item.quantidade)) ? Math.max(0, Number(item.quantidade)) : 0), 0);
  box.innerHTML = `
    <div class="trailer-report-kpis">
      <div><span>Equipamentos previstos</span><strong>${plans.length}</strong></div>
      <div><span>Peças necessárias</span><strong>${totalPlanned}</strong></div>
      <div><span>Estoque atual (geral)</span><strong>${totalStockAvailable}</strong></div>
      <div><span>Faltando comprar</span><strong style="color:${totalBuy ? "#a82828" : "#175c45"}">${totalBuy} un.</strong></div>
    </div>
    ${buyRows.length ? `<div class="table-wrap" style="margin-top:10px"><table><thead><tr><th>Resumo do que precisa comprar</th><th>Necessário</th><th>Estoque hoje</th><th>Em pedido</th><th>Comprar</th></tr></thead><tbody>
      ${buyRows.map(r => `<tr><td><strong>${escapeHtml(r.stock.equipamento)}</strong></td><td>${r.totalPlanned}</td><td>${r.available}</td><td>${r.inOpenOrders || "—"}</td><td><span class="badge danger">Pedir ${r.toBuy} un.</span></td></tr>`).join("")}
    </tbody></table></div>` : `<div class="empty-state" style="padding:18px"><strong>${demand.length ? "Estoque atual atende 100% do planejamento selecionado!" : "Nenhum item planejado nesta operação."}</strong></div>`}
  `;
}

function buildAxiagroPlanPrintHtml(opFilterOrOptions = "Todas") {
  ensureAxiagroBatteryStock();
  const opts = typeof opFilterOrOptions === "string"
    ? { opFilter: opFilterOrOptions, reference: opFilterOrOptions === "Todas" ? "Planejamento Geral AXIAGRO (Plantio, Soja, Safra e Nonino)" : `${opFilterOrOptions} — Levantamento AXIAGRO`, author: "", recipient: "Gerência Agrícola / Operacional", note: "", showScope: true, showBuyList: true, showFullStock: true, showSignatures: true }
    : opFilterOrOptions;
  const opFilter = opts.opFilter || "Todas";
  const stock = state.data?.modules?.axiagroEstoque || [];
  const stockById = new Map(stock.map(item => [item.id, item]));
  const demand = computeAxiagroPlanDemand(stock, opFilter);
  const demandById = new Map(demand.map(r => [r.stock.id, r]));
  const plans = stored(AXIAGRO_PLANNING_KEY, []).filter(p => p.status !== "Instalado" && (opFilter === "Todas" || p.operation === opFilter));
  const installations = stored(AXIAGRO_INSTALLATIONS_KEY, []);
  const installedByStock = new Map();
  installations.forEach(inst => (inst.items || []).forEach(e => installedByStock.set(e.stockId, (installedByStock.get(e.stockId) || 0) + (Number(e.quantity) || 0))));
  const damagedByStock = axiagroDamagedMap(installations, stock);
  [AXIAGRO_BATTERY_STOCK_150_ID, AXIAGRO_BATTERY_STOCK_400_ID].forEach(batStockId => {
    const bStats = axiagroBatteryStatsForStock(batStockId);
    installedByStock.set(batStockId, (installedByStock.get(batStockId) || 0) + bStats.installed);
    if (bStats.damaged) damagedByStock.set(batStockId, (damagedByStock.get(batStockId) || 0) + bStats.damaged);
  });

  const generatedAt = new Date().toLocaleString("pt-BR");
  const generatedDate = new Date().toLocaleDateString("pt-BR");
  const totalPlanned = demand.reduce((s, r) => s + r.totalPlanned, 0);
  const totalBuy = demand.reduce((s, r) => s + r.toBuy, 0);
  const totalDemandAvailable = demand.reduce((s, r) => s + r.available, 0);
  const totalDemandOrders = demand.reduce((s, r) => s + r.inOpenOrders, 0);
  const totalCovered = Math.max(0, totalPlanned - totalBuy);
  const buyRows = demand.filter(r => r.toBuy > 0);
  const totalStockAll = stock.reduce((s, item) => s + (Number.isFinite(Number(item.quantidade)) ? Math.max(0, Number(item.quantidade)) : 0), 0);
  const scopeLabel = opFilter === "Todas" ? "Plantio, Soja, Safra e Nonino" : `Operação: ${opFilter}`;

  const seedTypeOrder = PLANTIO_2027_SEED.map(g => g.equipmentType);
  const sortTypeName = (a, b) => {
    const ia = seedTypeOrder.indexOf(a);
    const ib = seedTypeOrder.indexOf(b);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    return String(a).localeCompare(String(b), "pt-BR");
  };

  const groupMap = new Map();
  plans.forEach(p => {
    const op = AXIAGRO_PLAN_OPERATIONS.includes(p.operation) ? p.operation : "Safra";
    const type = p.equipmentType || "Equipamento";
    const key = `${op}|||${type}`;
    if (!groupMap.has(key)) groupMap.set(key, { op, type, count: 0, withFleet: 0, sampleItems: p.items || [], totalComponents: 0 });
    const g = groupMap.get(key);
    g.count++;
    if (String(p.fleet || "").trim()) g.withFleet++;
    g.totalComponents += (p.items || []).reduce((s, e) => s + (Number(e.quantity) || 0), 0);
  });
  const scopeGroups = [...groupMap.values()].sort((a, b) =>
    AXIAGRO_PLAN_OPERATIONS.indexOf(a.op) - AXIAGRO_PLAN_OPERATIONS.indexOf(b.op) || sortTypeName(a.type, b.type)
  );

  const showAllOpCols = opFilter === "Todas";
  const sortedFullStock = [...stock].sort((a, b) => {
    const da = demandById.get(a.id);
    const db = demandById.get(b.id);
    return (db?.toBuy || 0) - (da?.toBuy || 0) || (db?.totalPlanned || 0) - (da?.totalPlanned || 0) || (Number(b.quantidade) || 0) - (Number(a.quantidade) || 0) || String(a.equipamento).localeCompare(String(b.equipamento), "pt-BR");
  });

  const formatKitSummary = (items) => (items || [])
    .filter(e => Number(e.quantity) > 0)
    .map(e => `${Number(e.quantity)}× ${stockById.get(e.stockId)?.equipamento || "Item"}`)
    .join(", ") || "—";

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Relatório Gerencial AXIAGRO · ${escapeHtml(opts.reference)}</title><style>
    @page { size: A4 portrait; margin: 11mm 12mm; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #16231f; font-size: 9.8px; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .doc-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; padding-bottom: 9px; border-bottom: 2.5px solid #1e564a; margin-bottom: 10px; }
    .doc-brand { font-size: 8.5px; font-weight: 800; letter-spacing: .09em; text-transform: uppercase; color: #1e564a; }
    .doc-head h1 { margin: 2px 0 3px; font-size: 15px; color: #11352d; line-height: 1.2; }
    .doc-sub { font-size: 10px; color: #465953; font-weight: 600; }
    .doc-meta { text-align: right; font-size: 9px; color: #4a5a55; white-space: nowrap; }
    .doc-meta strong { display: block; font-size: 10px; color: #11352d; margin-bottom: 2px; }
    .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 11px; }
    .kpi { border: 1px solid #cbd7d2; border-radius: 6px; padding: 7px 9px; background: #f6faf8; }
    .kpi.danger { background: #fdecec; border-color: #e6aaaa; }
    .kpi.ok { background: #e8f5ee; border-color: #a9d5be; }
    .kpi span { display: block; font-size: 8px; color: #4d5f59; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; }
    .kpi strong { display: block; font-size: 15px; color: #11352d; margin: 2px 0 1px; }
    .kpi.danger strong { color: #a82828; }
    .kpi.ok strong { color: #175c45; }
    .kpi small { display: block; font-size: 8.3px; color: #566862; }
    .note-box { border-left: 3.5px solid #1e564a; background: #f4f8f6; padding: 7px 10px; margin-bottom: 11px; border-radius: 0 5px 5px 0; font-size: 9.5px; }
    .note-box strong { display: block; font-size: 8.5px; text-transform: uppercase; color: #1e564a; margin-bottom: 2px; }
    .sec-title { display: flex; justify-content: space-between; align-items: baseline; margin: 12px 0 5px; padding-bottom: 3px; border-bottom: 1.5px solid #cfd9d5; page-break-after: avoid; break-after: avoid; }
    .sec-title h2 { margin: 0; font-size: 11.2px; color: #153c34; text-transform: uppercase; letter-spacing: .03em; }
    .sec-title span { font-size: 8.8px; color: #566862; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
    thead { display: table-header-group; }
    tr { break-inside: avoid; }
    th, td { border: 1px solid #cbd5d1; padding: 4.5px 6px; text-align: left; vertical-align: middle; }
    th { background: #1e564a; color: #fff; font-size: 8.3px; text-transform: uppercase; letter-spacing: .03em; }
    td.num, th.num { text-align: center; white-space: nowrap; }
    tbody tr:nth-child(even) { background: #f9fbfa; }
    .sub { display: block; font-size: 8.3px; color: #586a64; font-weight: 400; margin-top: 1px; }
    td.buy { background: #fdecec !important; color: #a82828; font-weight: 800; text-align: center; white-space: nowrap; }
    td.warn { background: #fff6e0 !important; color: #8c5a00; font-weight: 700; text-align: center; white-space: nowrap; }
    td.ok { background: #e6f4ee !important; color: #175c45; font-weight: 700; text-align: center; white-space: nowrap; }
    td.muted { color: #5f6f6a; text-align: center; }
    tfoot td { background: #e8f1ee !important; font-weight: 800; color: #11352d; }
    .buy-callout { border: 1.5px solid #d98282; border-radius: 6px; padding: 8px 10px 4px; background: #fff9f9; margin-top: 10px; break-inside: avoid; }
    .buy-callout .sec-title { margin-top: 0; border-bottom-color: #eababa; }
    .buy-callout .sec-title h2 { color: #9c1f1f; }
    .buy-callout th { background: #9c1f1f; }
    .sigs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 22px; break-inside: avoid; page-break-inside: avoid; }
    .sig { text-align: center; padding-top: 28px; }
    .sig-line { border-top: 1px solid #354742; padding-top: 4px; font-size: 9px; font-weight: 700; color: #16231f; }
    .sig-role { font-size: 8.2px; color: #586a64; margin-top: 1px; }
    .doc-foot { margin-top: 14px; padding-top: 6px; border-top: 1px solid #d4deda; display: flex; justify-content: space-between; font-size: 8px; color: #647570; }
  </style></head><body>
    <div class="doc-head">
      <div>
        <div class="doc-brand">Usina Cambuí · Gestão de Equipamentos e Tecnologia (AXIAGRO)</div>
        <h1>Relatório Gerencial — Estoque Atual × Necessidade de Compra</h1>
        <div class="doc-sub">${escapeHtml(opts.reference)} · Destinatário: ${escapeHtml(opts.recipient)}</div>
      </div>
      <div class="doc-meta">
        <strong>${escapeHtml(scopeLabel)}</strong>
        Emitido em ${escapeHtml(generatedAt)}
        ${opts.author ? `<br>Responsável: ${escapeHtml(opts.author)}` : ""}
      </div>
    </div>

    <div class="kpis">
      <div class="kpi">
        <span>Equipamentos previstos</span>
        <strong>${plans.length}</strong>
        <small>${scopeGroups.length} tipo${scopeGroups.length === 1 ? "" : "s"} no escopo</small>
      </div>
      <div class="kpi">
        <span>Total necessário</span>
        <strong>${totalPlanned} un.</strong>
        <small>${demand.length} tipo${demand.length === 1 ? "" : "s"} de material</small>
      </div>
      <div class="kpi ok">
        <span>Atendido (estoque/pedido)</span>
        <strong>${totalCovered} un.</strong>
        <small>${totalStockAll} un. disponíveis no estoque geral</small>
      </div>
      <div class="kpi ${totalBuy ? "danger" : "ok"}">
        <span>Faltando para comprar</span>
        <strong>${totalBuy} un.</strong>
        <small>${buyRows.length ? `${buyRows.length} item(ns) para aprovação` : "Nenhuma compra necessária"}</small>
      </div>
    </div>

    ${opts.note ? `<div class="note-box"><strong>Observação para a Gerência</strong>${escapeHtml(opts.note).replace(/\n/g, "<br>")}</div>` : ""}

    ${opts.showScope && scopeGroups.length ? `
    <div class="sec-title"><h2>1. Escopo do Planejamento — Equipamentos Previstos por Tipo</h2><span>Total: ${plans.length} equipamento(s)</span></div>
    <table>
      <thead><tr><th style="width:72px">Operação</th><th style="width:135px">Tipo de Equipamento</th><th class="num" style="width:52px">Qtd.</th><th class="num" style="width:70px">Frotas def.</th><th>Kit AXIAGRO Previsto (por unidade)</th></tr></thead>
      <tbody>
        ${scopeGroups.map(g => `<tr>
          <td><strong>${escapeHtml(g.op)}</strong></td>
          <td><strong>${escapeHtml(g.type)}</strong></td>
          <td class="num"><strong>${g.count}</strong></td>
          <td class="num">${g.withFleet} / ${g.count}</td>
          <td>${escapeHtml(formatKitSummary(g.sampleItems))}</td>
        </tr>`).join("")}
      </tbody>
      <tfoot><tr><td colspan="2">TOTAL DE EQUIPAMENTOS NO ESCOPO</td><td class="num">${plans.length}</td><td class="num">${plans.filter(p => String(p.fleet || "").trim()).length} / ${plans.length}</td><td>${totalPlanned} componentes previstos no total</td></tr></tfoot>
    </table>` : ""}

    <div class="sec-title"><h2>${opts.showScope && scopeGroups.length ? "2." : "1."} Comparativo de Materiais — O que Temos × O que Vamos Precisar</h2><span>Estoque atual comparado à demanda pendente</span></div>
    <table>
      <thead><tr>
        <th>Material / Equipamento AXIAGRO</th>
        ${showAllOpCols ? `<th class="num">Plantio</th><th class="num">Soja</th><th class="num">Safra</th><th class="num">Nonino</th>` : `<th style="width:110px">Modelo</th>`}
        <th class="num">Necessário</th>
        <th class="num">Estoque Atual</th>
        <th class="num">Em Pedido</th>
        <th class="num">Situação / Comprar</th>
      </tr></thead>
      <tbody>
        ${demand.map(r => {
          const stClass = r.toBuy > 0 ? "buy" : r.deficitGross > 0 ? "warn" : "ok";
          const stText = r.toBuy > 0 ? `COMPRAR ${r.toBuy} UN.` : r.deficitGross > 0 ? "COBERTO P/ PEDIDO" : `OK (+${r.surplus} sobra)`;
          return `<tr>
            <td><strong>${escapeHtml(r.stock.equipamento)}</strong>${showAllOpCols && r.stock.modelo && r.stock.modelo !== "-" ? `<span class="sub">${escapeHtml(r.stock.modelo)}</span>` : ""}</td>
            ${showAllOpCols
              ? `<td class="num">${r.byOp.Plantio || "—"}</td><td class="num">${r.byOp.Soja || "—"}</td><td class="num">${r.byOp.Safra || "—"}</td><td class="num">${r.byOp.Nonino || "—"}</td>`
              : `<td>${escapeHtml(r.stock.modelo || "—")}</td>`}
            <td class="num"><strong>${r.totalPlanned}</strong></td>
            <td class="num">${r.available}</td>
            <td class="num">${r.inOpenOrders || "—"}</td>
            <td class="${stClass}">${stText}</td>
          </tr>`;
        }).join("")}
      </tbody>
      <tfoot><tr>
        <td colspan="${showAllOpCols ? 5 : 2}">TOTAIS DOS ITENS DEMANDADOS</td>
        <td class="num">${totalPlanned}</td>
        <td class="num">${totalDemandAvailable}</td>
        <td class="num">${totalDemandOrders || "—"}</td>
        <td class="${totalBuy ? "buy" : "ok"}">${totalBuy ? `COMPRAR ${totalBuy} UN.` : "ESTOQUE OK"}</td>
      </tr></tfoot>
    </table>

    ${opts.showBuyList && buyRows.length ? `
    <div class="buy-callout">
      <div class="sec-title"><h2>Resumo Prioritário de Compras — Aprovação da Gerência</h2><span>${buyRows.length} item(ns) · ${totalBuy} unidade(s)</span></div>
      <table>
        <thead><tr><th>Item a Comprar</th><th>Modelo</th><th class="num">Necessário</th><th class="num">Temos Hoje</th><th class="num">Em Pedido</th><th class="num">Qtd. Comprar</th><th class="num" style="width:92px">Aprovação</th></tr></thead>
        <tbody>
          ${buyRows.map(r => `<tr>
            <td><strong>${escapeHtml(r.stock.equipamento)}</strong></td>
            <td>${escapeHtml(r.stock.modelo || "—")}</td>
            <td class="num">${r.totalPlanned}</td>
            <td class="num">${r.available}</td>
            <td class="num">${r.inOpenOrders || "—"}</td>
            <td class="buy">${r.toBuy} un.</td>
            <td class="num">☐ Sim &nbsp; ☐ Não</td>
          </tr>`).join("")}
        </tbody>
        <tfoot><tr><td colspan="5">TOTAL GERAL A COMPRAR</td><td class="buy">${totalBuy} un.</td><td class="num">—</td></tr></tfoot>
      </table>
    </div>` : ""}

    ${opts.showFullStock ? `
    <div class="sec-title"><h2>Inventário Completo do Estoque AXIAGRO Atual (Tudo o que Temos Hoje)</h2><span>${stock.length} itens cadastrados no estoque · ${totalStockAll} unidades disponíveis</span></div>
    <table>
      <thead><tr><th>Equipamento / Componente</th><th>Modelo</th><th class="num">Disponível Hoje</th><th class="num">Instalado</th><th class="num">Danificado</th><th class="num">Previsto Plano</th><th class="num">Situação</th></tr></thead>
      <tbody>
        ${sortedFullStock.map(item => {
          const avail = Number.isFinite(Number(item.quantidade)) ? Math.max(0, Number(item.quantidade)) : 0;
          const inst = installedByStock.get(item.id) || 0;
          const dmg = damagedByStock.get(item.id) || 0;
          const dRow = demandById.get(item.id);
          const phoneInfo = isAxiagroPhone(item) ? axiagroPhoneStatsForStock(item.id) : null;
          const phoneSub = phoneInfo && phoneInfo.total ? `<span class="sub">MACs cadastrados: ${phoneInfo.available} disp. · ${phoneInfo.installed} instalados · ${phoneInfo.broken} quebrados</span>` : "";
          const batInfo = isAxiagroBatteryStock(item) ? axiagroBatteryStatsForStock(item.id) : null;
          const batSub = batInfo && batInfo.total ? `<span class="sub">Áreas de Vivência: ${batInfo.warehouse} no Almoxarifado Agrícola · ${batInfo.installed} instaladas${batInfo.damaged ? ` · ${batInfo.damaged} danificadas` : ""}</span>` : "";
          let stCls = "muted";
          let stLabel = avail > 0 ? "Em estoque" : "Zerado";
          if (dRow) {
            if (dRow.toBuy > 0) { stCls = "buy"; stLabel = `Comprar ${dRow.toBuy} un.`; }
            else if (dRow.deficitGross > 0) { stCls = "warn"; stLabel = "Coberto p/ pedido"; }
            else { stCls = "ok"; stLabel = `Atende (+${dRow.surplus})`; }
          } else if (avail > 0) {
            stCls = "ok";
          }
          return `<tr>
            <td><strong>${escapeHtml(item.equipamento)}</strong>${phoneSub}${batSub}</td>
            <td>${escapeHtml(item.modelo || "—")}</td>
            <td class="num"><strong>${avail}</strong></td>
            <td class="num">${inst || "—"}</td>
            <td class="num">${dmg || "—"}</td>
            <td class="num">${dRow ? dRow.totalPlanned : "—"}</td>
            <td class="${stCls}">${stLabel}</td>
          </tr>`;
        }).join("")}
      </tbody>
    </table>` : ""}

    ${opts.showSignatures ? `
    <div class="sigs">
      <div class="sig"><div class="sig-line">${escapeHtml(opts.author || "Elaborado por")}</div><div class="sig-role">Responsável pelo Levantamento · ${escapeHtml(generatedDate)}</div></div>
      <div class="sig"><div class="sig-line">Coordenação / TI</div><div class="sig-role">Conferência de Estoque e Kits</div></div>
      <div class="sig"><div class="sig-line">${escapeHtml(opts.recipient)}</div><div class="sig-role">Ciência e Aprovação de Compra</div></div>
    </div>` : ""}

    <div class="doc-foot">
      <span>Sistema EntreSafra · Usina Cambuí · Módulo AXIAGRO</span>
      <span>Relatório gerado em ${escapeHtml(generatedAt)}</span>
    </div>
  </body></html>`;
}

function printAxiagroPlanReport(customOptions = null) {
  const opts = customOptions || readAxiagroPlanReportOptions();
  const stock = state.data?.modules?.axiagroEstoque || [];
  const demand = computeAxiagroPlanDemand(stock, opts.opFilter);
  if (!demand.length && !opts.showFullStock) return toast("Cadastre pelo menos 1 equipamento no planejamento antes de imprimir.");
  const html = buildAxiagroPlanPrintHtml(opts);
  let frame = $("#printReportFrame");
  if (!frame) {
    frame = document.createElement("iframe");
    frame.id = "printReportFrame";
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
    document.body.appendChild(frame);
  }
  const doc = frame.contentDocument || frame.contentWindow?.document;
  if (doc && frame.contentWindow) {
    doc.open(); doc.write(html); doc.close();
    setTimeout(() => { try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch { toast("Não foi possível abrir a janela de impressão."); } }, 180);
    return;
  }
  const popup = window.open("", "_blank");
  if (!popup) return toast("Libere pop-ups no navegador para imprimir.");
  popup.document.open(); popup.document.write(html); popup.document.close();
  setTimeout(() => { popup.focus(); popup.print(); }, 200);
}

function exportAxiagroPlanReportCsv() {
  const opts = readAxiagroPlanReportOptions();
  const demand = computeAxiagroPlanDemand(state.data?.modules?.axiagroEstoque || [], opts.opFilter);
  const headers = ["Equipamento", "Modelo", "Plantio", "Soja", "Safra", "Nonino", "Total necessario", "Estoque atual", "Em pedido aberto", "Faltando p/ comprar"];
  const csv = "\ufeff" + [
    headers.map(csvValue).join(";"),
    ...demand.map(r => [r.stock.equipamento, r.stock.modelo || "", r.byOp.Plantio, r.byOp.Soja, r.byOp.Safra, r.byOp.Nonino, r.totalPlanned, r.available, r.inOpenOrders, r.toBuy].map(csvValue).join(";"))
  ].join("\r\n");
  download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `relatorio-gerencia-axiagro-${slug(opts.opFilter)}-${new Date().toISOString().slice(0, 10)}.csv`);
}

function nextAxiagroBatteryNumber(list, front, vivencia, application) {
  const maxNum = list
    .filter(b => slug(b.front) === slug(front) && slug(b.vivencia) === slug(vivencia) && slug(b.application) === slug(application))
    .reduce((max, b) => Math.max(max, Number(b.number) || 0), 0);
  return maxNum + 1;
}

function openAxiagroBatteryDialog(batteryId = null, preset = null) {
  const list = stored(AXIAGRO_BATTERIES_KEY, []);
  const bat = batteryId ? list.find(b => b.id === batteryId) : null;
  if (batteryId && !bat) return;
  const form = $("#axiagroBatteryForm");
  form.reset();
  form.dataset.batteryId = batteryId || "";
  $("#axiagroBatteryFront").value = bat?.front || preset?.front || "Frente 4001";
  $("#axiagroBatteryVivencia").value = bat?.vivencia || preset?.vivencia || "";
  $("#axiagroBatteryApp").value = bat?.application || preset?.application || "Iluminação";
  $("#axiagroBatteryStatus").value = bat?.status || "Almoxarifado Agrícola";
  $("#axiagroBatteryBrand").value = bat?.brand || "";
  $("#axiagroBatteryCapacity").value = bat?.capacity || "20h / 150Ah";
  $("#axiagroBatteryVoltage").value = bat?.voltage || "12V";
  $("#axiagroBatteryCca").value = bat?.cca || "";
  $("#axiagroBatteryReserve").value = bat?.reserve || "";
  $("#axiagroBatteryWeight").value = bat?.weight || "";
  $("#axiagroBatteryType").value = bat?.type || "Estacionária";
  $("#axiagroBatteryQty").value = "1";
  $("#axiagroBatteryNotes").value = bat?.notes || "";
  $("#axiagroBatteryQtyField")?.classList.toggle("hidden", Boolean(batteryId));
  $("#axiagroBatteryDialogTitle").textContent = batteryId ? `Editar bateria · ${bat.front} (Vivência ${bat.vivencia || "—"})` : "Cadastrar bateria estacionária";
  $("#saveAxiagroBatteryButton").textContent = batteryId ? "Salvar alterações" : "Salvar bateria";
  $("#deleteAxiagroBatteryButton")?.classList.toggle("hidden", !batteryId);
  $("#axiagroBatteryDialog").showModal();
}

function saveAxiagroBattery(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const batteryId = form.dataset.batteryId || "";
  const raw = Object.fromEntries(new FormData(form).entries());
  const front = String(raw.front || "").trim();
  const vivencia = String(raw.vivencia || "").trim();
  const brand = String(raw.brand || "").trim();
  if (!front || !brand) return toast("Informe a Frente e a Marca / Modelo da bateria.");
  const application = raw.application || "Iluminação";
  const status = raw.status || "Almoxarifado Agrícola";
  const capacity = String(raw.capacity || "").trim() || "150Ah";
  const voltage = String(raw.voltage || "").trim() || "12V";
  const cca = String(raw.cca || "").trim() || "-";
  const reserve = String(raw.reserve || "").trim() || "-";
  const weight = String(raw.weight || "").trim() || "-";
  const type = String(raw.type || "").trim() || "Estacionária";
  const notes = String(raw.notes || "").trim();
  const now = new Date().toISOString();
  const list = stored(AXIAGRO_BATTERIES_KEY, []);

  if (batteryId) {
    const existing = list.find(b => b.id === batteryId);
    if (!existing) return toast("Bateria não encontrada.");
    Object.assign(existing, { front, vivencia, application, status, brand, capacity, voltage, cca, reserve, weight, type, notes, updatedAt: now });
    save(AXIAGRO_BATTERIES_KEY, list);
    syncAxiagroBatteryStockQuantities();
    audit("Edição", "axiagroEstoque", { id: existing.id, equipamento: `${brand} (${front})` }, `Bateria ${brand} · ${front} Vivência ${vivencia} (${application}) → ${status}`);
    $("#axiagroBatteryDialog").close();
    toast("Bateria atualizada com sucesso.");
    render();
    return;
  }

  const qty = Math.max(1, Math.min(50, Math.floor(Number(raw.quantity) || 1)));
  const startNum = nextAxiagroBatteryNumber(list, front, vivencia, application);
  for (let i = 0; i < qty; i++) {
    list.push({
      id: `axi-bat-${crypto.randomUUID()}`,
      front,
      vivencia,
      application,
      number: startNum + i,
      brand,
      capacity,
      voltage,
      cca,
      reserve,
      type,
      weight,
      status,
      notes,
      createdAt: now,
      updatedAt: now
    });
  }
  save(AXIAGRO_BATTERIES_KEY, list);
  syncAxiagroBatteryStockQuantities();
  audit("Inclusão", "axiagroEstoque", { id: `axi-bat-add-${Date.now()}`, equipamento: `${qty}× ${brand}` }, `${qty} bateria(s) ${brand} cadastrada(s) em ${front} · Vivência ${vivencia} (${application})`);
  $("#axiagroBatteryDialog").close();
  toast(`${qty} bateria(s) ${brand} cadastrada(s) em ${front} · Vivência ${vivencia}.`);
  render();
}

function toggleAxiagroBatteryStatus(batteryId) {
  const list = stored(AXIAGRO_BATTERIES_KEY, []);
  const bat = list.find(b => b.id === batteryId);
  if (!bat) return;
  const prev = bat.status || "Almoxarifado Agrícola";
  const isAlmox = slug(prev).includes("almox") || slug(prev) === "disponivel";
  bat.status = isAlmox ? "Instalada na Vivência" : "Almoxarifado Agrícola";
  bat.updatedAt = new Date().toISOString();
  save(AXIAGRO_BATTERIES_KEY, list);
  syncAxiagroBatteryStockQuantities();
  audit("Edição", "axiagroEstoque", { id: bat.id, equipamento: `${bat.brand} #${bat.number || 1}` }, `Bateria ${bat.front} Vivência ${bat.vivencia} (${bat.application}): ${prev} → ${bat.status}`, [{ field: "status", before: prev, after: bat.status }]);
  toast(`${bat.brand} #${bat.number || 1} (${bat.front} · Vivência ${bat.vivencia}) → ${bat.status}.`);
  render();
}

function setAxiagroBatteryGroupStatus(front, vivencia, nextStatus) {
  const list = stored(AXIAGRO_BATTERIES_KEY, []);
  const now = new Date().toISOString();
  let updated = 0;
  list.forEach(b => {
    if (b.front === front && String(b.vivencia || "") === String(vivencia || "") && b.status !== nextStatus) {
      b.status = nextStatus;
      b.updatedAt = now;
      updated++;
    }
  });
  if (!updated) return toast("Todas as baterias desta vivência já estão nesta situação.");
  save(AXIAGRO_BATTERIES_KEY, list);
  syncAxiagroBatteryStockQuantities();
  audit("Edição", "axiagroEstoque", { id: `axi-bat-grp-${Date.now()}`, equipamento: `${front} Vivência ${vivencia}` }, `${updated} bateria(s) de ${front} · Vivência ${vivencia} atualizadas para ${nextStatus}`);
  toast(`${updated} bateria(s) de ${front} · Vivência ${vivencia} marcada(s) como "${nextStatus}".`);
  render();
}

function deleteAxiagroBattery(batteryId) {
  if (!batteryId) return;
  const list = stored(AXIAGRO_BATTERIES_KEY, []);
  const target = list.find(b => b.id === batteryId);
  if (!target) return;
  if (!confirm(`Excluir a bateria ${target.brand} #${target.number || 1} (${target.front} · Vivência ${target.vivencia})?`)) return;
  const deleted = stored(DELETED_AXIAGRO_BATTERIES_KEY, []);
  if (!deleted.includes(batteryId)) deleted.push(batteryId);
  save(DELETED_AXIAGRO_BATTERIES_KEY, deleted);
  save(AXIAGRO_BATTERIES_KEY, list.filter(b => b.id !== batteryId));
  syncAxiagroBatteryStockQuantities();
  audit("Exclusão", "axiagroEstoque", { id: batteryId, equipamento: `${target.brand} (${target.front})` }, `Bateria ${target.brand} #${target.number || 1} removida de ${target.front} · Vivência ${target.vivencia}`);
  if ($("#axiagroBatteryDialog")?.open) $("#axiagroBatteryDialog").close();
  toast(`Bateria ${target.brand} excluída.`);
  render();
}

function batteryFrontKey(bat) {
  return `${bat?.front || "Sem frente"}${bat?.vivencia ? ` · Vivência ${bat.vivencia}` : ""}`;
}

function filterAxiagroBatteriesForTerm(opts = {}) {
  const all = stored(AXIAGRO_BATTERIES_KEY, []);
  const statusFilter = opts.statusFilter || "todas";
  const selectedFronts = Array.isArray(opts.selectedFronts) ? new Set(opts.selectedFronts) : null;
  return all.filter(b => {
    const s = slug(b.status);
    if (statusFilter === "instaladas" && !s.includes("instalad")) return false;
    if (statusFilter === "almoxarifado" && !(s.includes("almox") || s === "disponivel")) return false;
    if (selectedFronts && !selectedFronts.has(batteryFrontKey(b))) return false;
    return true;
  });
}

function readAxiagroBatteryTermOptions() {
  const mode = $("#batteryTermMode")?.value || "almoxarifado";
  const statusFilter = $("#batteryTermFilter")?.value || "todas";
  const checks = $$("#batteryTermVivenciaPicker input[type='checkbox']");
  const selectedFronts = checks.length ? checks.filter(c => c.checked).map(c => c.value) : null;
  return {
    mode,
    statusFilter,
    selectedFronts,
    sector: String($("#batteryTermSector")?.value || "").trim() || "Agrícola",
    department: String($("#batteryTermDepartment")?.value || "").trim() || "CCT",
    location: String($("#batteryTermLocation")?.value || "").trim() || (mode === "instalacao" ? "Áreas de Vivência · Campo" : "Almoxarifado Agrícola"),
    date: String($("#batteryTermDate")?.value || "").trim(),
    deliveredBy: String($("#batteryTermDeliveredBy")?.value || "").trim(),
    deliveredRole: String($("#batteryTermDeliveredRole")?.value || "").trim(),
    receivedBy: String($("#batteryTermReceivedBy")?.value || "").trim(),
    receivedRole: String($("#batteryTermReceivedRole")?.value || "").trim(),
    updateStatus: Boolean($("#batteryTermUpdateStatus")?.checked)
  };
}

function syncBatteryTermModeUi(autoPickFilter = false) {
  const mode = $("#batteryTermMode")?.value || "almoxarifado";
  const loc = $("#batteryTermLocation");
  if (loc) {
    if (mode === "instalacao" && (!loc.value.trim() || loc.value.trim() === "Almoxarifado Agrícola")) loc.value = "Áreas de Vivência · Campo";
    if (mode === "almoxarifado" && (!loc.value.trim() || loc.value.trim() === "Áreas de Vivência · Campo")) loc.value = "Almoxarifado Agrícola";
  }
  const updateLabel = $("#batteryTermUpdateStatusLabel");
  if (updateLabel) {
    updateLabel.textContent = mode === "instalacao"
      ? 'Ao imprimir, atualizar a situação das baterias deste termo para "Instalada na Vivência"'
      : 'Ao imprimir, atualizar a situação das baterias deste termo para "Almoxarifado Agrícola"';
  }
  if (autoPickFilter && $("#batteryTermFilter")) {
    const all = stored(AXIAGRO_BATTERIES_KEY, []);
    const installedCount = all.filter(b => slug(b.status).includes("instalad")).length;
    const warehouseCount = all.filter(b => slug(b.status).includes("almox") || slug(b.status) === "disponivel").length;
    if (mode === "almoxarifado") $("#batteryTermFilter").value = installedCount > 0 ? "instaladas" : "almoxarifado";
    else $("#batteryTermFilter").value = warehouseCount > 0 ? "almoxarifado" : "todas";
  }
}

function openAxiagroBatteryTermDialog() {
  const dialog = $("#axiagroBatteryTermDialog");
  if (!dialog) return printAxiagroBatteriesTerm();
  const list = stored(AXIAGRO_BATTERIES_KEY, []);
  if (!list.length) return toast("Nenhuma bateria estacionária cadastrada para gerar o termo.");
  const empList = $("#termEmployeeOptions");
  if (empList && !empList.children.length) {
    empList.innerHTML = (state.data?.modules?.funcionarios || [])
      .map(f => `<option value="${escapeHtml(f.nome)}">${escapeHtml(`${f.cargo || ""}${f.cadastro ? ` · Mat. ${f.cadastro}` : ""}`)}</option>`)
      .join("");
  }
  const installedCount = list.filter(b => slug(b.status).includes("instalad")).length;
  const warehouseCount = list.filter(b => slug(b.status).includes("almox") || slug(b.status) === "disponivel").length;
  const filterSelect = $("#batteryTermFilter");
  if (filterSelect) {
    filterSelect.innerHTML = `
      <option value="instaladas">Somente frotas/baterias já instaladas (${installedCount})</option>
      <option value="almoxarifado">Somente baterias no Almoxarifado Agrícola (${warehouseCount})</option>
      <option value="todas">Todas as baterias cadastradas (${list.length})</option>
    `;
  }
  if ($("#batteryTermMode")) $("#batteryTermMode").value = "almoxarifado";
  if ($("#batteryTermDate")) $("#batteryTermDate").value = new Date().toISOString().slice(0, 10);
  if ($("#batteryTermSector")) $("#batteryTermSector").value = "Agrícola";
  if ($("#batteryTermDepartment")) $("#batteryTermDepartment").value = "CCT";
  if ($("#batteryTermLocation")) $("#batteryTermLocation").value = "Almoxarifado Agrícola";
  if ($("#batteryTermUpdateStatus")) $("#batteryTermUpdateStatus").checked = false;
  syncBatteryTermModeUi(true);

  const fronts = [...new Set(list.map(batteryFrontKey))].sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));
  const activeFront = state.axiagroBatteryFront && state.axiagroBatteryFront !== "Todas" ? state.axiagroBatteryFront : null;
  const picker = $("#batteryTermVivenciaPicker");
  if (picker) {
    picker.innerHTML = fronts.map(fk => {
      const checked = !activeFront || activeFront === fk;
      return `<label class="plan-report-check"><input type="checkbox" value="${escapeHtml(fk)}" ${checked ? "checked" : ""}><span>${escapeHtml(fk)} <small class="muted" data-bat-front-count="${escapeHtml(fk)}"></small></span></label>`;
    }).join("");
  }
  renderAxiagroBatteryTermPreview();
  dialog.showModal();
}

function renderAxiagroBatteryTermPreview() {
  const opts = readAxiagroBatteryTermOptions();
  const statusOnly = filterAxiagroBatteriesForTerm({ statusFilter: opts.statusFilter, selectedFronts: null });
  $$("#batteryTermVivenciaPicker [data-bat-front-count]").forEach(el => {
    const fk = el.dataset.batFrontCount;
    const cnt = statusOnly.filter(b => batteryFrontKey(b) === fk).length;
    el.textContent = `(${cnt} bat.)`;
  });
  const selected = filterAxiagroBatteriesForTerm(opts);
  const ilumCount = selected.filter(b => slug(b.application).includes("ilumin")).length;
  const axiCount = selected.length - ilumCount;
  const groups = new Map();
  selected.forEach(b => {
    const fk = batteryFrontKey(b);
    if (!groups.has(fk)) groups.set(fk, { fk, ilum: 0, axi: 0, total: 0 });
    const g = groups.get(fk);
    g.total++;
    if (slug(b.application).includes("ilumin")) g.ilum++; else g.axi++;
  });
  const counter = $("#batteryTermCounter");
  if (counter) counter.textContent = `${selected.length} bateria${selected.length === 1 ? "" : "s"} selecionada${selected.length === 1 ? "" : "s"}`;
  const printBtn = $("#printAxiagroBatteryTermButton");
  if (printBtn) printBtn.disabled = selected.length === 0;
  const box = $("#batteryTermPreview");
  if (!box) return;
  box.innerHTML = `
    <div class="trailer-report-kpis">
      <div><span>Vivências no termo</span><strong>${groups.size}</strong></div>
      <div><span>Total de baterias</span><strong>${selected.length}</strong></div>
      <div><span>Iluminação</span><strong>${ilumCount}</strong></div>
      <div><span>AXIAGRO</span><strong>${axiCount}</strong></div>
    </div>
    ${selected.length ? `<div class="table-wrap" style="margin-top:10px"><table><thead><tr><th>Frente / Vivência incluída no termo</th><th>Iluminação</th><th>AXIAGRO</th><th>Total</th></tr></thead><tbody>
      ${[...groups.values()].sort((a, b) => a.fk.localeCompare(b.fk, "pt-BR", { numeric: true })).map(g => `<tr><td><strong>${escapeHtml(g.fk)}</strong></td><td>${g.ilum}</td><td>${g.axi}</td><td><strong>${g.total}</strong></td></tr>`).join("")}
    </tbody></table></div>` : `<div class="empty-state" style="padding:16px"><strong>Nenhuma bateria encontrada neste filtro</strong>${opts.statusFilter === "instaladas" ? 'Nenhuma bateria está marcada como <b>"Instalada na Vivência"</b> ainda. Marque as vivências instaladas na tela anterior ou altere o filtro acima para <b>Almoxarifado Agrícola</b> / <b>Todas</b>.' : "Marque pelo menos uma Frente / Vivência acima ou troque o filtro de situação."}</div>`}
  `;
}

function buildAxiagroBatteriesTermHtml(optionsOrFrontFilter = "Todas") {
  const opts = typeof optionsOrFrontFilter === "string"
    ? {
      mode: "almoxarifado",
      statusFilter: "todas",
      selectedFronts: optionsOrFrontFilter === "Todas" ? null : [optionsOrFrontFilter],
      sector: "Agrícola",
      department: "CCT",
      location: "Almoxarifado Agrícola",
      date: "",
      deliveredBy: "",
      deliveredRole: "",
      receivedBy: "",
      receivedRole: ""
    }
    : optionsOrFrontFilter;
  const list = filterAxiagroBatteriesForTerm(opts);
  const groupMap = new Map();
  list.forEach(b => {
    const key = batteryFrontKey(b);
    if (!groupMap.has(key)) groupMap.set(key, { key, front: b.front || "Sem frente", vivencia: b.vivencia || "", items: [] });
    groupMap.get(key).items.push(b);
  });
  const groups = [...groupMap.values()].sort((a, b) => a.key.localeCompare(b.key, "pt-BR", { numeric: true }));
  const formattedDate = opts.date && /^\d{4}-\d{2}-\d{2}$/.test(opts.date)
    ? opts.date.split("-").reverse().join("/")
    : new Date().toLocaleDateString("pt-BR");
  const ilumTotal = list.filter(b => slug(b.application).includes("ilumin")).length;
  const axiTotal = list.length - ilumTotal;
  const isInstall = opts.mode === "instalacao";
  const docTitle = isInstall
    ? "Termo de Retirada e Entrega das Baterias Estacionárias · Instalação"
    : "Termo de Entrega das Baterias Estacionárias";
  const declarationText = isInstall
    ? "Declaro, para os devidos fins, que as baterias estacionárias descritas neste termo estão sendo retiradas do Almoxarifado Agrícola da Usina Cambuí para instalação nas Áreas de Vivência informadas acima, em perfeito estado de conservação, limpas e em conformidade com as especificações técnicas informadas, sendo conferidas e aceitas conforme as quantidades e descrições acima."
    : "Declaro, para os devidos fins, que as baterias estacionárias descritas neste termo estão sendo entregues ao Almoxarifado Agrícola da Usina Cambuí, em perfeito estado de conservação, limpas e em conformidade com as especificações técnicas informadas, sendo conferidas e aceitas conforme as quantidades e descrições acima.";
  const leftSigLabel = isInstall ? "Retirado / Recebido por (Instalação):" : "Recebido por (Almoxarifado):";
  const rightSigLabel = isInstall ? "Liberado / Entregue por (Almoxarifado):" : "Entregue por:";

  const sectionsHtml = groups.map(group => {
    const ilum = group.items.filter(b => slug(b.application).includes("ilumin")).sort((a, b) => (Number(a.number) || 99) - (Number(b.number) || 99));
    const axi = group.items.filter(b => !slug(b.application).includes("ilumin")).sort((a, b) => (Number(a.number) || 99) - (Number(b.number) || 99));
    const renderBlock = (heading, rows) => rows.length ? `
      <div class="block">
        <div class="block-title">${escapeHtml(heading)}</div>
        <table>
          <thead><tr><th class="num" style="width:32px">Nº</th><th>Marca / Modelo</th><th>Capacidade</th><th class="num" style="width:46px">Tensão</th><th class="num" style="width:66px">CCA / Corr.</th><th class="num" style="width:66px">Reserva / RC</th><th class="num" style="width:76px">Tipo</th><th class="num" style="width:54px">Peso</th></tr></thead>
          <tbody>
            ${rows.map((b, idx) => `<tr>
              <td class="num"><strong>${b.number || (idx + 1)}</strong></td>
              <td><strong>${escapeHtml(b.brand || "—")}</strong></td>
              <td>${escapeHtml(b.capacity || "—")}</td>
              <td class="num">${escapeHtml(b.voltage || "12V")}</td>
              <td class="num">${escapeHtml(b.cca || "-")}</td>
              <td class="num">${escapeHtml(b.reserve || "-")}</td>
              <td class="num">${escapeHtml(b.type || "Estacionária")}</td>
              <td class="num">${escapeHtml(b.weight || "-")}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>` : "";
    return `${renderBlock(`${group.front.toUpperCase()}${group.vivencia ? ` – VIVÊNCIA ${group.vivencia}` : ""} - ILUMINAÇÃO`, ilum)}${renderBlock(`${group.front.toUpperCase()} – AXIAGRO`, axi)}`;
  }).join("");

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${escapeHtml(docTitle)} · Usina Cambuí</title><style>
    @page { size: A4 portrait; margin: 10mm 12mm; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #16231f; font-size: 9.4px; line-height: 1.35; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .head { text-align: center; border-bottom: 2px solid #1e564a; padding-bottom: 6px; margin-bottom: 8px; }
    .head .unit { font-size: 13px; font-weight: 800; letter-spacing: .06em; color: #153c34; }
    .head h1 { margin: 2px 0 0; font-size: 12.2px; color: #16231f; text-transform: uppercase; }
    .meta { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; border: 1px solid #cbd5d1; border-radius: 5px; padding: 6px 8px; background: #f6faf8; margin-bottom: 8px; font-size: 9.2px; }
    .meta div strong { color: #153c34; }
    .block { margin-bottom: 7px; break-inside: avoid; }
    .block-title { background: #1e564a; color: #fff; font-weight: 800; font-size: 9px; padding: 4px 7px; letter-spacing: .03em; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #cbd5d1; padding: 3.5px 5.5px; text-align: left; }
    th { background: #e8f1ee; color: #153c34; font-size: 8.2px; text-transform: uppercase; }
    td.num, th.num { text-align: center; }
    tbody tr:nth-child(even) { background: #f9fbfa; }
    .summary-bar { text-align: right; font-size: 9.2px; font-weight: 700; color: #153c34; margin: 4px 0 8px; }
    .decl { border: 1px solid #cbd5d1; border-radius: 5px; padding: 7px 9px; margin-bottom: 10px; background: #fcfdfd; break-inside: avoid; }
    .decl h2, .obs h2 { margin: 0 0 3px; font-size: 9.2px; text-transform: uppercase; color: #153c34; }
    .decl p, .obs p { margin: 0; text-align: justify; }
    .sigs { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 14px 0 10px; break-inside: avoid; }
    .sig-box { border: 1px solid #cbd5d1; border-radius: 5px; padding: 8px 10px; }
    .sig-field { border-bottom: 1px solid #4d5f59; margin-top: 14px; padding-bottom: 2px; font-size: 8.8px; color: #364741; }
    .obs { border: 1.5px solid #1e564a; border-radius: 5px; padding: 7px 9px; background: #f4f9f7; break-inside: avoid; }
    .obs ul { margin: 4px 0; padding-left: 16px; font-weight: 700; }
  </style></head><body>
    <div class="head">
      <div class="unit">USINA CAMBUÍ</div>
      <h1>${escapeHtml(docTitle)}</h1>
    </div>
    <div class="meta">
      <div><strong>Setor:</strong> ${escapeHtml(opts.sector || "Agrícola")}</div>
      <div><strong>Departamento:</strong> ${escapeHtml(opts.department || "CCT")}</div>
      <div><strong>Local:</strong> ${escapeHtml(opts.location || "Almoxarifado Agrícola")}</div>
      <div><strong>Data:</strong> ${escapeHtml(formattedDate)}</div>
    </div>
    ${sectionsHtml}
    <div class="summary-bar">TOTAL GERAL: ${list.length} bateria(s) estacionária(s) (${ilumTotal} Iluminação · ${axiTotal} AXIAGRO)</div>
    <div class="decl">
      <h2>Declaração</h2>
      <p>${escapeHtml(declarationText)}</p>
    </div>
    <div class="sigs">
      <div class="sig-box">
        <div class="sig-field"><strong>${escapeHtml(leftSigLabel)}</strong> ${escapeHtml(opts.receivedBy || "")}</div>
        <div class="sig-field"><strong>Cargo:</strong> ${escapeHtml(opts.receivedRole || "")}</div>
        <div class="sig-field"><strong>Data:</strong> ${escapeHtml(formattedDate)}</div>
      </div>
      <div class="sig-box">
        <div class="sig-field"><strong>${escapeHtml(rightSigLabel)}</strong> ${escapeHtml(opts.deliveredBy || "")}</div>
        <div class="sig-field"><strong>Cargo:</strong> ${escapeHtml(opts.deliveredRole || "")}</div>
        <div class="sig-field"><strong>Data:</strong> ${escapeHtml(formattedDate)}</div>
      </div>
    </div>
    <div class="obs">
      <h2>Observação</h2>
      <p>As baterias mencionadas neste termo somente poderão ser retiradas do Almoxarifado Agrícola pelas pessoas autorizadas abaixo:</p>
      <ul>
        <li>Gutemberg Gomes Do Nascimento – Matrícula: 622671</li>
        <li>Marcos Vinicius Evaristo Santos – Matrícula: 624025</li>
      </ul>
      <p>Em caso de necessidade de utilização das baterias citadas acima, deverá ser solicitada autorização via e-mail para as pessoas mencionadas, através do endereço: <strong>axiagro.cambui@usinacambui.com.br</strong>, e aguardar a confirmação de autorização por e-mail antes de realizar a retirada.</p>
    </div>
  </body></html>`;
}

function printAxiagroBatteriesTerm(customOptions = null) {
  const opts = customOptions || readAxiagroBatteryTermOptions();
  const selected = filterAxiagroBatteriesForTerm(opts);
  if (!selected.length) return toast("Nenhuma bateria selecionada neste filtro para gerar o termo.");
  const html = buildAxiagroBatteriesTermHtml(opts);
  if (opts.updateStatus) {
    const nextStatus = opts.mode === "instalacao" ? "Instalada na Vivência" : "Almoxarifado Agrícola";
    const selectedIds = new Set(selected.map(b => b.id));
    const list = stored(AXIAGRO_BATTERIES_KEY, []);
    const now = new Date().toISOString();
    let changed = 0;
    list.forEach(b => {
      if (selectedIds.has(b.id) && b.status !== nextStatus) {
        b.status = nextStatus;
        b.updatedAt = now;
        changed++;
      }
    });
    if (changed) {
      save(AXIAGRO_BATTERIES_KEY, list);
      syncAxiagroBatteryStockQuantities();
      audit("Edição", "axiagroEstoque", { id: `axi-bat-term-${Date.now()}`, equipamento: `${changed} bateria(s)` }, `Situação atualizada via Termo de Baterias para "${nextStatus}" (${changed} un.)`);
      toast(`${changed} bateria(s) atualizada(s) para "${nextStatus}".`);
      render();
    }
  }
  let frame = $("#printReportFrame");
  if (!frame) {
    frame = document.createElement("iframe");
    frame.id = "printReportFrame";
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
    document.body.appendChild(frame);
  }
  const doc = frame.contentDocument || frame.contentWindow?.document;
  if (doc && frame.contentWindow) {
    doc.open(); doc.write(html); doc.close();
    setTimeout(() => { try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch { toast("Não foi possível abrir a janela de impressão."); } }, 180);
    return;
  }
  const popup = window.open("", "_blank");
  if (!popup) return toast("Libere pop-ups no navegador para imprimir.");
  popup.document.open(); popup.document.write(html); popup.document.close();
  setTimeout(() => { popup.focus(); popup.print(); }, 200);
}

function savePurchaseOrder(event){
  event.preventDefault();const form=event.currentTarget;const id=form.dataset.orderId||"";const values=Object.fromEntries(new FormData(form).entries());values.quantity=Math.max(1,Math.floor(Number(values.quantity)||1));
  const stockItem=findRecord("axiagroEstoque",values.stockId);if(!stockItem)return toast("Selecione um item cadastrado no estoque AXIAGRO.");
  const orders=stored(AXIAGRO_PURCHASE_ORDERS_KEY,[]);const now=new Date().toISOString();let order;
  if(id){order=orders.find(item=>item.id===id);if(!order||["Recebido","Cancelado"].includes(order.status))return toast("Este pedido já foi encerrado e não pode ser editado.");const changes=Object.entries(values).filter(([field,next])=>String(order[field]??"")!==String(next??"")).map(([field,next])=>({field,before:String(order[field]??""),after:String(next??"")}));Object.assign(order,values,{equipmentName:stockItem.equipamento,model:stockItem.modelo||"",updatedAt:now});audit("Edição","axiagroEstoque",{id:order.id,equipamento:order.equipmentName},`Pedido ${order.requestNumber} atualizado`,changes);}
  else{order={id:`purchase-${crypto.randomUUID()}`,requestNumber:`AX-${now.slice(0,10).replaceAll("-","")}-${Math.random().toString(36).slice(2,6).toUpperCase()}`,...values,equipmentName:stockItem.equipamento,model:stockItem.modelo||"",status:"Solicitado",createdAt:now,updatedAt:now};orders.push(order);audit("Inclusão","axiagroEstoque",{id:order.id,equipamento:order.equipmentName},`Pedido ${order.requestNumber} · ${order.quantity} unidade(s)`,Object.entries(values).map(([field,value])=>({field,before:"",after:String(value)})));}
  save(AXIAGRO_PURCHASE_ORDERS_KEY,orders);$("#purchaseOrderDialog").close();toast(id?"Pedido atualizado.":"Pedido de compra registrado.");render();
}

function updatePurchaseOrderStatus(orderId,nextStatus){
  const orders=stored(AXIAGRO_PURCHASE_ORDERS_KEY,[]);const order=orders.find(item=>item.id===orderId);if(!order)return;
  if(["Recebido","Cancelado"].includes(order.status))return toast("Este pedido já foi encerrado.");
  if(!AXIAGRO_ORDER_STAGES.includes(nextStatus))return;
  if(nextStatus==="Recebido"){
    const stockItem=findRecord("axiagroEstoque",order.stockId);if(!stockItem)return toast("O item original não existe no estoque. Verifique o cadastro antes de receber.");
    changeAxiagroStock(order.stockId,Number(order.quantity)||0);order.stockReceivedAt=new Date().toISOString();
  }
  const previous=order.status;order.status=nextStatus;order.updatedAt=new Date().toISOString();save(AXIAGRO_PURCHASE_ORDERS_KEY,orders);
  audit("Atualização","axiagroEstoque",{id:order.id,equipamento:order.equipmentName},`Pedido ${order.requestNumber}: ${previous} → ${nextStatus}`,[{field:"status",before:previous,after:nextStatus}]);
  toast(nextStatus==="Recebido"?`${order.quantity} unidade(s) recebida(s) e adicionada(s) ao estoque.`:`Andamento atualizado: ${nextStatus}.`);render();
}

function ensureGpsFleetExists(frota, localTrabalho = "") {
  const fleetKey = String(frota || "").trim();
  if (!fleetKey) return null;
  const fleets = stored(GPS_FLEETS_KEY, []);
  let existing = fleets.find(f => String(f.frota || "").trim() === fleetKey);
  if (existing) {
    if (localTrabalho && !existing.localTrabalho) {
      existing.localTrabalho = localTrabalho;
      existing.updatedAt = new Date().toISOString();
      save(GPS_FLEETS_KEY, fleets);
    }
    return existing;
  }
  const info = (state.data?.modules?.frotasBusca || []).find(item => String(item.frota || "").trim() === fleetKey);
  const now = new Date().toISOString();
  existing = {
    id: `gps-fleet-${crypto.randomUUID()}`,
    frota: fleetKey,
    descricao: info?.equipamento || "",
    modelo: info?.modelo || "",
    localTrabalho: localTrabalho || info?.departamento || "",
    observacao: "",
    createdAt: now,
    updatedAt: now
  };
  fleets.push(existing);
  save(GPS_FLEETS_KEY, fleets);
  return existing;
}

function updateGpsEquipmentDialogFields() {
  const status = $("#gpsEquipmentStatus")?.value || "Em estoque";
  const isInstalled = status === "Instalado";
  $("#gpsFleetField")?.classList.toggle("hidden", !isInstalled);
  if ($("#gpsFleet")) $("#gpsFleet").required = isInstalled;
  const locInput = $("#gpsWorkLocation");
  if (locInput && !locInput.value.trim()) {
    if (status === "No Almoxarifado") locInput.value = "Almoxarifado";
    else if (status === "Em estoque") locInput.value = "Estoque / Base";
  }
}

function openGpsDialog(id = null) {
  const records = stored(GPS_EQUIPMENT_KEY, []);
  const record = id ? records.find(item => item.id === id) : null;
  if (id && !record) return;
  const form = $("#gpsEquipmentForm");
  form.reset();
  form.dataset.gpsId = id || "";
  const gpsFleets = stored(GPS_FLEETS_KEY, []);
  const buscaFleets = state.data?.modules?.frotasBusca || [];
  const seen = new Set();
  const options = [];
  gpsFleets.forEach(f => {
    const k = String(f.frota || "").trim();
    if (k && !seen.has(k)) { seen.add(k); options.push(`<option value="${escapeHtml(k)}">${escapeHtml(`Frota GPS · ${f.descricao || ""} ${f.localTrabalho || ""}`)}</option>`); }
  });
  buscaFleets.forEach(item => {
    const k = String(item.frota || "").trim();
    if (k && !seen.has(k)) { seen.add(k); options.push(`<option value="${escapeHtml(k)}">${escapeHtml(`${item.equipamento || "Equipamento"} · ${item.placa || item.chassi || ""}`)}</option>`); }
  });
  if ($("#gpsFleetOptions")) $("#gpsFleetOptions").innerHTML = options.join("");
  $("#gpsEquipmentType").value = record?.tipoEquipamento || "Antena GPS";
  $("#gpsEquipmentIdentifier").value = record?.identificadorGps || "";
  $("#gpsEquipmentModel").value = record?.modelo || "";
  const statusVal = record?.situacaoGps === "Retirado" ? "Em estoque" : (record?.situacaoGps || "Em estoque");
  $("#gpsEquipmentStatus").value = statusVal;
  $("#gpsFleet").value = statusVal === "Instalado" ? (record?.frota || "") : "";
  $("#gpsWorkLocation").value = record?.localTrabalho || (statusVal === "No Almoxarifado" ? "Almoxarifado" : "Estoque / Base");
  $("#gpsInstallDate").value = record?.dataInstalacao ? String(record.dataInstalacao).slice(0, 10) : "";
  $("#gpsEquipmentNotes").value = record?.observacao || "";
  $("#gpsEquipmentDialogTitle").textContent = id ? "Editar equipamento GPS" : "Cadastrar equipamento GPS no estoque";
  $("#deleteGpsEquipmentButton")?.classList.toggle("hidden", !id);
  updateGpsEquipmentDialogFields();
  $("#gpsEquipmentDialog").showModal();
}

function saveGpsEquipment(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.dataset.gpsId || "";
  const values = Object.fromEntries(new FormData(form).entries());
  values.identificadorGps = String(values.identificadorGps || "").trim();
  values.modelo = String(values.modelo || "").trim();
  values.localTrabalho = String(values.localTrabalho || "").trim();
  values.observacao = String(values.observacao || "").trim();
  values.situacaoGps = values.situacaoGps || "Em estoque";
  values.frota = values.situacaoGps === "Instalado" ? String(values.frota || "").trim() : "";
  if (!values.identificadorGps) return toast("Informe a identificação / nº de série do GPS.");
  if (values.situacaoGps === "Instalado" && !values.frota) return toast("Informe a frota quando a situação for Instalado.");
  const records = stored(GPS_EQUIPMENT_KEY, []);
  const duplicate = records.find(item => slug(item.identificadorGps) === slug(values.identificadorGps) && item.id !== id);
  if (duplicate) return toast("Esse identificador GPS já está cadastrado. Confira o número antes de salvar.");
  const now = new Date().toISOString();
  if (values.situacaoGps === "Instalado" && values.frota) ensureGpsFleetExists(values.frota, values.localTrabalho);
  let record;
  if (id) {
    record = records.find(item => item.id === id);
    if (!record) return toast("O cadastro GPS não foi encontrado.");
    const changes = Object.entries(values).filter(([field, next]) => String(record[field] ?? "") !== String(next ?? "")).map(([field, next]) => ({ field, before: String(record[field] ?? ""), after: String(next ?? "") }));
    Object.assign(record, values, { updatedAt: now });
    audit("Edição", "gpsMonitoramento", record, `Equipamento ${record.tipoEquipamento} · ID ${record.identificadorGps} (${record.situacaoGps})`, changes);
  } else {
    record = { id: `gps-${crypto.randomUUID()}`, ...values, createdAt: now, updatedAt: now };
    records.push(record);
    audit("Inclusão", "gpsMonitoramento", record, `Equipamento ${record.tipoEquipamento} · ID ${record.identificadorGps} (${record.situacaoGps})`, Object.entries(values).filter(([, value]) => value).map(([field, value]) => ({ field, before: "", after: String(value) })));
  }
  save(GPS_EQUIPMENT_KEY, records);
  $("#gpsEquipmentDialog").close();
  toast(id ? "Equipamento GPS atualizado." : "Equipamento GPS cadastrado no estoque.");
  render();
}

function deleteGpsEquipment(id) {
  if (!id) return;
  const records = stored(GPS_EQUIPMENT_KEY, []);
  const target = records.find(item => item.id === id);
  if (!target) return;
  if (!confirm(`Excluir o equipamento ${target.tipoEquipamento} · ID ${target.identificadorGps} do controle de GPS?`)) return;
  const deleted = stored(DELETED_GPS_EQUIPMENT_KEY, []);
  if (!deleted.includes(id)) deleted.push(id);
  save(DELETED_GPS_EQUIPMENT_KEY, deleted);
  save(GPS_EQUIPMENT_KEY, records.filter(item => item.id !== id));
  audit("Exclusão", "gpsMonitoramento", target, `${target.tipoEquipamento} · ID ${target.identificadorGps} excluído`);
  if ($("#gpsEquipmentDialog")?.open) $("#gpsEquipmentDialog").close();
  toast(`Equipamento GPS ${target.identificadorGps} excluído.`);
  render();
}

function autofillGpsFleetDetails() {
  const fleetKey = String($("#gpsFleetCode")?.value || "").trim();
  if (!fleetKey) return;
  const info = (state.data?.modules?.frotasBusca || []).find(item => String(item.frota || "").trim() === fleetKey);
  if (!info) return;
  if ($("#gpsFleetDesc") && !$("#gpsFleetDesc").value.trim() && info.equipamento) $("#gpsFleetDesc").value = info.equipamento;
  if ($("#gpsFleetModel") && !$("#gpsFleetModel").value.trim() && info.modelo) $("#gpsFleetModel").value = info.modelo;
  if ($("#gpsFleetLocation") && !$("#gpsFleetLocation").value.trim() && info.departamento) $("#gpsFleetLocation").value = info.departamento;
}

function openGpsFleetDialog(id = null) {
  const fleets = stored(GPS_FLEETS_KEY, []);
  const fleet = id ? fleets.find(f => f.id === id) : null;
  if (id && !fleet) return;
  const form = $("#gpsFleetForm");
  form.reset();
  form.dataset.fleetId = id || "";
  const list = $("#gpsFleetBuscaOptions");
  if (list) {
    list.innerHTML = (state.data?.modules?.frotasBusca || [])
      .map(item => `<option value="${escapeHtml(item.frota)}">${escapeHtml(`${item.equipamento || "Equipamento"} · ${item.modelo || ""} · ${item.placa || item.chassi || ""}`)}</option>`)
      .join("");
  }
  $("#gpsFleetCode").value = fleet?.frota || "";
  $("#gpsFleetDesc").value = fleet?.descricao || "";
  $("#gpsFleetModel").value = fleet?.modelo || "";
  $("#gpsFleetLocation").value = fleet?.localTrabalho || "";
  $("#gpsFleetNotes").value = fleet?.observacao || "";
  $("#gpsFleetDialogTitle").textContent = id ? `Editar frota GPS · ${fleet.frota}` : "Cadastrar frota para GPS";
  $("#deleteGpsFleetButton")?.classList.toggle("hidden", !id);
  $("#gpsFleetDialog").showModal();
}

function saveGpsFleet(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.dataset.fleetId || "";
  const values = Object.fromEntries(new FormData(form).entries());
  const frota = String(values.frota || "").trim();
  if (!frota) return toast("Informe o número da frota.");
  const fleets = stored(GPS_FLEETS_KEY, []);
  const duplicate = fleets.find(f => String(f.frota || "").trim() === frota && f.id !== id);
  if (duplicate) return toast(`A frota ${frota} já está cadastrada nas frotas com GPS.`);
  const now = new Date().toISOString();
  const payload = {
    frota,
    descricao: String(values.descricao || "").trim(),
    modelo: String(values.modelo || "").trim(),
    localTrabalho: String(values.localTrabalho || "").trim(),
    observacao: String(values.observacao || "").trim(),
    updatedAt: now
  };
  if (id) {
    const existing = fleets.find(f => f.id === id);
    if (!existing) return toast("Frota não encontrada.");
    const oldFleet = String(existing.frota || "").trim();
    Object.assign(existing, payload);
    if (oldFleet && oldFleet !== frota) {
      const eq = stored(GPS_EQUIPMENT_KEY, []);
      let changed = false;
      eq.forEach(item => { if (item.situacaoGps === "Instalado" && String(item.frota || "").trim() === oldFleet) { item.frota = frota; item.updatedAt = now; changed = true; } });
      if (changed) save(GPS_EQUIPMENT_KEY, eq);
    }
    audit("Edição", "gpsMonitoramento", { id: existing.id, frota }, `Frota GPS ${frota} atualizada`);
  } else {
    const created = { id: `gps-fleet-${crypto.randomUUID()}`, ...payload, createdAt: now };
    fleets.push(created);
    audit("Inclusão", "gpsMonitoramento", { id: created.id, frota }, `Frota ${frota} cadastrada para GPS`);
  }
  save(GPS_FLEETS_KEY, fleets);
  $("#gpsFleetDialog").close();
  toast(id ? `Frota ${frota} atualizada.` : `Frota ${frota} cadastrada para GPS.`);
  render();
}

function deleteGpsFleet(id) {
  if (!id) return;
  const fleets = stored(GPS_FLEETS_KEY, []);
  const target = fleets.find(f => f.id === id);
  if (!target) return;
  const fleetKey = String(target.frota || "").trim();
  const eq = stored(GPS_EQUIPMENT_KEY, []);
  const installed = eq.filter(item => item.situacaoGps === "Instalado" && String(item.frota || "").trim() === fleetKey);
  const extra = installed.length ? `\n\nOs ${installed.length} equipamento(s) GPS instalado(s) nesta frota voltarão automaticamente para o Estoque de GPS.` : "";
  if (!confirm(`Excluir a frota ${fleetKey} da lista de Frotas com GPS?${extra}`)) return;
  const now = new Date().toISOString();
  if (installed.length) {
    installed.forEach(item => { item.situacaoGps = "Em estoque"; item.frota = ""; item.localTrabalho = "Estoque / Base"; item.updatedAt = now; });
    save(GPS_EQUIPMENT_KEY, eq);
    const installs = stored(GPS_INSTALLATIONS_KEY, []);
    let instChanged = false;
    installs.forEach(entry => {
      if (entry.situacao === "Instalado" && String(entry.frota || "").trim() === fleetKey) {
        entry.situacao = "Retirado"; entry.returnStatus = "Em estoque"; entry.returnNotes = "Frota removida do GPS"; entry.returnedAt = now; entry.updatedAt = now; instChanged = true;
      }
    });
    if (instChanged) save(GPS_INSTALLATIONS_KEY, installs);
  }
  const deleted = stored(DELETED_GPS_FLEETS_KEY, []);
  if (!deleted.includes(id)) deleted.push(id);
  save(DELETED_GPS_FLEETS_KEY, deleted);
  save(GPS_FLEETS_KEY, fleets.filter(f => f.id !== id));
  audit("Exclusão", "gpsMonitoramento", { id, frota: fleetKey }, installed.length ? `Frota ${fleetKey} removida (${installed.length} GPS devolvido(s) ao estoque)` : `Frota ${fleetKey} removida`);
  if ($("#gpsFleetDialog")?.open) $("#gpsFleetDialog").close();
  toast(installed.length ? `Frota ${fleetKey} excluída e ${installed.length} GPS devolvido(s) ao estoque.` : `Frota ${fleetKey} excluída.`);
  render();
}

function autofillGpsInstallFleet() {
  const fleetKey = String($("#gpsInstallFleet")?.value || "").trim();
  if (!fleetKey) return;
  const gpsFleet = stored(GPS_FLEETS_KEY, []).find(f => String(f.frota || "").trim() === fleetKey);
  const locInput = $("#gpsInstallLocation");
  if (locInput && !locInput.value.trim() && gpsFleet?.localTrabalho) locInput.value = gpsFleet.localTrabalho;
}

function openGpsInstallDialog({ equipmentId = "", frota = "" } = {}) {
  const available = stored(GPS_EQUIPMENT_KEY, []).filter(isGpsAvailableInStock);
  if (!available.length) {
    state.gpsTab = "estoque";
    render();
    toast("Não há equipamentos GPS disponíveis no estoque. Cadastre um equipamento no Estoque de GPS primeiro.", 4500);
    return;
  }
  const form = $("#gpsInstallForm");
  form.reset();
  const select = $("#gpsInstallEquipment");
  select.innerHTML = `<option value="">Selecione um equipamento GPS do estoque</option>${available.map(item =>
    `<option value="${escapeHtml(item.id)}">${escapeHtml(`${item.tipoEquipamento}${item.modelo ? ` · ${item.modelo}` : ""} · ID ${item.identificadorGps} (${item.situacaoGps})`)}</option>`
  ).join("")}`;
  select.value = equipmentId && available.some(i => i.id === equipmentId) ? equipmentId : available[0].id;
  const gpsFleets = stored(GPS_FLEETS_KEY, []);
  const buscaFleets = state.data?.modules?.frotasBusca || [];
  const seen = new Set();
  const fleetOptions = [];
  gpsFleets.forEach(f => {
    const k = String(f.frota || "").trim();
    if (k && !seen.has(k)) { seen.add(k); fleetOptions.push(`<option value="${escapeHtml(k)}">${escapeHtml(`Frota GPS · ${f.descricao || ""}${f.localTrabalho ? ` · ${f.localTrabalho}` : ""}`)}</option>`); }
  });
  buscaFleets.forEach(item => {
    const k = String(item.frota || "").trim();
    if (k && !seen.has(k)) { seen.add(k); fleetOptions.push(`<option value="${escapeHtml(k)}">${escapeHtml(`${item.equipamento || "Equipamento"} · ${item.placa || item.chassi || ""}`)}</option>`); }
  });
  if ($("#gpsInstallFleetOptions")) $("#gpsInstallFleetOptions").innerHTML = fleetOptions.join("");
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  $("#gpsInstallFleet").value = frota || "";
  $("#gpsInstallLocation").value = "";
  $("#gpsInstallAt").value = today.toISOString().slice(0, 10);
  if (frota) autofillGpsInstallFleet();
  $("#gpsInstallDialog").showModal();
}

function saveGpsInstall(event) {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  const equipmentId = values.equipmentId;
  const frota = String(values.frota || "").trim();
  const localTrabalho = String(values.localTrabalho || "").trim();
  const dataInstalacao = values.dataInstalacao || new Date().toISOString().slice(0, 10);
  const observacao = String(values.observacao || "").trim();
  if (!equipmentId) return toast("Selecione um equipamento GPS do estoque.");
  if (!frota) return toast("Informe a frota destinada.");
  const records = stored(GPS_EQUIPMENT_KEY, []);
  const eq = records.find(item => item.id === equipmentId);
  if (!eq || !isGpsAvailableInStock(eq)) return toast("Este equipamento GPS não está disponível no estoque.");
  const now = new Date().toISOString();
  eq.situacaoGps = "Instalado";
  eq.frota = frota;
  eq.localTrabalho = localTrabalho || eq.localTrabalho || "Campo";
  eq.dataInstalacao = dataInstalacao;
  if (observacao) eq.observacao = observacao;
  eq.updatedAt = now;
  save(GPS_EQUIPMENT_KEY, records);
  ensureGpsFleetExists(frota, eq.localTrabalho);
  const installs = stored(GPS_INSTALLATIONS_KEY, []);
  installs.unshift({
    id: `gps-inst-${crypto.randomUUID()}`,
    equipmentId: eq.id,
    tipoEquipamento: eq.tipoEquipamento,
    modelo: eq.modelo || "",
    identificadorGps: eq.identificadorGps,
    frota,
    localTrabalho: eq.localTrabalho,
    situacao: "Instalado",
    observacao,
    installedAt: dataInstalacao,
    createdAt: now,
    updatedAt: now
  });
  save(GPS_INSTALLATIONS_KEY, installs);
  audit("Movimentação", "gpsMonitoramento", eq, `${eq.tipoEquipamento} (ID ${eq.identificadorGps}) retirado do estoque e instalado na frota ${frota}`);
  $("#gpsInstallDialog").close();
  toast(`${eq.tipoEquipamento} (ID ${eq.identificadorGps}) instalado na frota ${frota}.`);
  render();
}

function openGpsReturnDialog({ equipmentId = "", installationId = "" } = {}) {
  const records = stored(GPS_EQUIPMENT_KEY, []);
  const installs = stored(GPS_INSTALLATIONS_KEY, []);
  let inst = installationId ? installs.find(e => e.id === installationId) : null;
  let eq = equipmentId ? records.find(i => i.id === equipmentId) : (inst ? records.find(i => i.id === inst.equipmentId) : null);
  if (!inst && eq) inst = installs.find(e => e.equipmentId === eq.id && e.situacao === "Instalado") || null;
  if (!eq && !inst) return toast("Equipamento GPS não encontrado.");
  const form = $("#gpsReturnForm");
  form.reset();
  form.dataset.equipmentId = eq?.id || inst?.equipmentId || "";
  form.dataset.installationId = inst?.id || "";
  const label = `${eq?.tipoEquipamento || inst?.tipoEquipamento || "GPS"} · ID ${eq?.identificadorGps || inst?.identificadorGps || "—"} · Frota ${eq?.frota || inst?.frota || "—"}`;
  if ($("#gpsReturnDescription")) $("#gpsReturnDescription").textContent = label;
  $("#gpsReturnDialog").showModal();
}

function confirmGpsReturn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const equipmentId = form.dataset.equipmentId || "";
  const installationId = form.dataset.installationId || "";
  const values = Object.fromEntries(new FormData(form).entries());
  const nextStatus = values.status || "Em estoque";
  const notes = String(values.notes || "").trim();
  const now = new Date().toISOString();
  const locByStatus = {
    "Em estoque": "Estoque / Base",
    "No Almoxarifado": "Almoxarifado",
    "Em manutenção": "Manutenção",
    "Quebrado / aguardando aprovação": "Aguardando aprovação"
  };
  const records = stored(GPS_EQUIPMENT_KEY, []);
  const eq = records.find(i => i.id === equipmentId);
  const oldFleet = eq?.frota || "";
  if (eq) {
    eq.situacaoGps = nextStatus;
    eq.frota = "";
    eq.localTrabalho = locByStatus[nextStatus] || "Estoque / Base";
    if (notes) eq.observacao = notes;
    eq.updatedAt = now;
    save(GPS_EQUIPMENT_KEY, records);
  }
  const installs = stored(GPS_INSTALLATIONS_KEY, []);
  const inst = installs.find(e => e.id === installationId) || installs.find(e => e.equipmentId === equipmentId && e.situacao === "Instalado");
  if (inst) {
    inst.situacao = "Retirado";
    inst.returnStatus = nextStatus;
    inst.returnNotes = notes;
    inst.returnedAt = now;
    inst.updatedAt = now;
    save(GPS_INSTALLATIONS_KEY, installs);
  }
  audit("Movimentação", "gpsMonitoramento", eq || { id: equipmentId, frota: oldFleet }, `${eq?.tipoEquipamento || "GPS"} (ID ${eq?.identificadorGps || ""}) retirado da frota ${oldFleet || inst?.frota || ""} → ${nextStatus}`);
  $("#gpsReturnDialog").close();
  toast(nextStatus === "No Almoxarifado" ? "Equipamento GPS retirado e movido para o Almoxarifado." : nextStatus === "Em estoque" ? "Equipamento GPS devolvido ao estoque disponível." : `Equipamento GPS movido para: ${nextStatus}.`);
  render();
}

function autofillTacographFleetDetails() {
  const fleetValue = String($("#tacographFleet")?.value || "").trim();
  if (!fleetValue) return;
  const fleetInfo = (state.data.modules.frotasBusca || []).find(item => String(item.frota || "").trim() === fleetValue);
  if (!fleetInfo) return;
  const plateInput = $("#tacographPlate");
  const opInput = $("#tacographOperation");
  if (plateInput && !plateInput.value.trim() && fleetInfo.placa) plateInput.value = fleetInfo.placa;
  if (opInput && !opInput.value.trim() && (fleetInfo.equipamento || fleetInfo.departamento)) opInput.value = fleetInfo.equipamento || fleetInfo.departamento || "";
}

function openTacographDialog(id = null) {
  const record = id ? findRecord("caminhoesInfo", id) : null;
  if (id && !record) return;
  const form = $("#tacographForm");
  form.reset();
  form.dataset.recordId = id || "";
  const fleetList = $("#tacographFleetOptions");
  if (fleetList) {
    fleetList.innerHTML = (state.data.modules.frotasBusca || [])
      .map(item => `<option value="${escapeHtml(item.frota)}">${escapeHtml(`${item.equipamento || "Equipamento"}${item.placa ? ` · ${item.placa}` : ""}`)}</option>`)
      .join("");
  }
  if ($("#tacographDialogTitle")) $("#tacographDialogTitle").textContent = id ? `Editar frota ${record.frota || ""} · Tacógrafo` : "Cadastrar frota no tacógrafo";
  $("#deleteTacographButton")?.classList.toggle("hidden", !id);
  $("#tacographFleet").value = record?.frota || "";
  $("#tacographPlate").value = record?.placa || "";
  $("#tacographOperation").value = record?.operacao || "";
  const status = $("#tacographStatus");
  const storedStatus = String(record?.tacografo || "").trim();
  const current = ["ok", "sim"].includes(slug(storedStatus)) ? "SIM" : (storedStatus || "SIM");
  status.innerHTML = [...new Set([current, "SIM", "Pendente", "Danificado", "Não possui"])].filter(Boolean).map(value => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("");
  status.value = current;
  const toInput = value => { const date = parseDate(value); return date ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}` : ""; };
  $("#tacographDone").value = toInput(record?.dataAfericao);
  $("#tacographDue").value = toInput(record?.vencimento);
  $("#tacographDialog").showModal();
}

function saveTacograph(event) {
  event.preventDefault();
  const id = event.currentTarget.dataset.recordId;
  const frota = String($("#tacographFleet").value || "").trim();
  if (!frota) return toast("Informe o número da frota.");
  const values = {
    frota,
    placa: String($("#tacographPlate").value || "").trim(),
    operacao: String($("#tacographOperation").value || "").trim(),
    tacografo: $("#tacographStatus").value,
    dataAfericao: $("#tacographDone").value,
    vencimento: $("#tacographDue").value
  };
  if (id) {
    const record = findRecord("caminhoesInfo", id);
    if (!record) return;
    const changes = Object.entries(values).filter(([field, next]) => String(record[field] ?? "") !== String(next ?? "")).map(([field, next]) => ({ field, before: String(record[field] ?? ""), after: String(next ?? "") }));
    const patches = stored(PATCH_KEY, {});
    patches[id] = { ...(patches[id] || {}), ...values };
    save(PATCH_KEY, patches);
    const additions = stored(NEW_KEY, {});
    const addedRow = (additions.caminhoesInfo || []).find(item => item.id === id);
    if (addedRow) { Object.assign(addedRow, values, { updatedAt: new Date().toISOString() }); save(NEW_KEY, additions); }
    Object.assign(record, values);
    audit("Edição", "tacografos", record, changes.length ? `Campos alterados: ${changes.map(change => LABELS[change.field] || change.field).join(", ")}` : "Nenhum campo alterado", changes);
    $("#tacographDialog").close();
    toast("Frota e tacógrafo atualizados.");
    render();
    return;
  }
  const additions = stored(NEW_KEY, {});
  const record = { ...values, id: `caminhoesInfo-novo-${Date.now()}`, _sourceRow: "Novo" };
  (additions.caminhoesInfo ||= []).push(record);
  save(NEW_KEY, additions);
  (state.data.modules.caminhoesInfo ||= []).push(record);
  audit("Inclusão", "tacografos", record, `Frota ${frota} cadastrada no controle de tacógrafos`, Object.entries(values).filter(([, value]) => value).map(([field, value]) => ({ field, before: "", after: String(value) })));
  $("#tacographDialog").close();
  toast("Frota cadastrada no controle de tacógrafos.");
  render();
}

function deleteTacograph(id) {
  if (!id) return;
  const record = findRecord("caminhoesInfo", id);
  if (!record) return;
  const label = `Frota ${record.frota || "sem número"}${record.placa ? ` (${record.placa})` : ""}`;
  if (!confirm(`Excluir ${label} do controle de tacógrafos e documentos de caminhões?\n\nEquipamentos inativos removidos deixam de aparecer nos alertas. A linha original continuará preservada na consulta da planilha.`)) return;
  const deleted = stored(DELETE_KEY, []);
  if (!deleted.includes(id)) deleted.push(id);
  save(DELETE_KEY, deleted);
  const additions = stored(NEW_KEY, {});
  if ((additions.caminhoesInfo || []).some(item => item.id === id)) {
    additions.caminhoesInfo = additions.caminhoesInfo.filter(item => item.id !== id);
    save(NEW_KEY, additions);
  }
  state.data.modules.caminhoesInfo = (state.data.modules.caminhoesInfo || []).filter(row => row.id !== id);
  audit("Exclusão", "tacografos", record, `${label} excluída do controle de tacógrafos`);
  if ($("#tacographDialog")?.open) $("#tacographDialog").close();
  toast(`${label} excluída do controle de tacógrafos.`);
  render();
}

function changeAxiagroStock(stockId,delta){
  const item=findRecord("axiagroEstoque",stockId); if(!item)return false; const next=Math.max(0,(Number(item.quantidade)||0)+delta); item.quantidade=next;
  const patches=stored(PATCH_KEY,{}); patches[stockId]={...(patches[stockId]||{}),quantidade:next}; save(PATCH_KEY,patches); return true;
}

function isAxiagroPhone(stock){return /celular|telefone|smartphone/i.test(`${stock?.equipamento||''} ${stock?.modelo||''}`);}
function isAxiagroUsbCable(stock){return /cabo.*(usb|carregador)|(usb.*cabo)/i.test(`${stock?.equipamento||''} ${stock?.modelo||''}`);}

function updateAxiagroIdentificationFields(){
  const stock=findRecord("axiagroEstoque",$("#axiagroItemStock")?.value); const phone=isAxiagroPhone(stock); const cable=isAxiagroUsbCable(stock);
  $("#axiagroMacField")?.classList.toggle("hidden",!phone); $("#axiagroSealField")?.classList.toggle("hidden",!cable);
  if($("#axiagroItemMac")) $("#axiagroItemMac").required=phone; if($("#axiagroItemSeal")) $("#axiagroItemSeal").required=cable;
  if(phone||cable){$("#axiagroItemQuantity").value="1";$("#axiagroItemQuantity").max="1";}else $("#axiagroItemQuantity").removeAttribute("max");
  if(phone && stock){
    const availablePhones=axiagroPhonesForStock(stock.id).filter(p=>p.status==="Disponível");
    const list=$("#axiagroAvailableMacOptions");
    if(list) list.innerHTML=availablePhones.map(p=>`<option value="${escapeHtml(p.mac)}">${escapeHtml([p.patrimonio,p.modelo].filter(Boolean).join(" · ")||"Disponível no estoque")}</option>`).join("");
    if($("#axiagroMacHelp")) $("#axiagroMacHelp").textContent=availablePhones.length?`${availablePhones.length} MAC(s) disponível(is) no estoque para seleção rápida ou digite um novo.`:"Digite o MAC do celular (ele será registrado automaticamente no controle de celulares).";
  }
}

function upsertAxiagroPhoneFromInstall(stockId, mac, fleet, installationId, notes = "") {
  const formattedMac = normalizeMac(mac);
  const key = macKey(formattedMac);
  if (!key) return;
  const phones = stored(AXIAGRO_PHONES_KEY, []);
  const now = new Date().toISOString();
  const existing = phones.find(p => macKey(p.mac) === key);
  if (existing) {
    existing.stockId = existing.stockId || stockId;
    existing.mac = formattedMac;
    existing.status = "Instalado";
    existing.frota = String(fleet || "").trim();
    existing.installationId = installationId || "";
    if (notes && !existing.observacao) existing.observacao = notes;
    existing.updatedAt = now;
  } else {
    const stock = findRecord("axiagroEstoque", stockId);
    phones.push({
      id: `axi-phone-${crypto.randomUUID()}`,
      stockId,
      mac: formattedMac,
      patrimonio: "",
      modelo: stock?.modelo || "Smartphone operacional",
      status: "Instalado",
      frota: String(fleet || "").trim(),
      installationId: installationId || "",
      defeito: "",
      observacao: notes || "",
      createdAt: now,
      updatedAt: now
    });
  }
  save(AXIAGRO_PHONES_KEY, phones);
}

function releaseAxiagroPhoneFromInstall(stockId, mac, returnStatus, returnNotes = "") {
  const key = macKey(mac);
  if (!key) return;
  const phones = stored(AXIAGRO_PHONES_KEY, []);
  const now = new Date().toISOString();
  const isOk = slug(returnStatus) === "ok";
  const nextStatus = isOk ? "Disponível" : "Quebrado";
  const existing = phones.find(p => macKey(p.mac) === key);
  if (existing) {
    existing.status = nextStatus;
    existing.frota = "";
    existing.installationId = "";
    if (!isOk && returnNotes) existing.defeito = returnNotes;
    else if (isOk) existing.defeito = "";
    existing.updatedAt = now;
  } else {
    const stock = findRecord("axiagroEstoque", stockId);
    phones.push({
      id: `axi-phone-${crypto.randomUUID()}`,
      stockId,
      mac: normalizeMac(mac),
      patrimonio: "",
      modelo: stock?.modelo || "Smartphone operacional",
      status: nextStatus,
      frota: "",
      installationId: "",
      defeito: !isOk ? (returnNotes || "Retirado danificado de frota") : "",
      observacao: "",
      createdAt: now,
      updatedAt: now
    });
  }
  save(AXIAGRO_PHONES_KEY, phones);
}

function setAxiagroStockQuantity(stockId, quantity) {
  const item = findRecord("axiagroEstoque", stockId);
  if (!item) return false;
  const next = Math.max(0, Math.floor(Number(quantity) || 0));
  item.quantidade = next;
  const patches = stored(PATCH_KEY, {});
  patches[stockId] = { ...(patches[stockId] || {}), quantidade: next };
  save(PATCH_KEY, patches);
  return true;
}

function updateAxiagroPhoneDialogFields() {
  const status = $("#axiagroPhoneStatus")?.value || "Disponível";
  const isBroken = status === "Quebrado";
  const isNew = !$("#axiagroPhoneForm")?.dataset.phoneId;
  const hasMac = Boolean(String($("#axiagroPhoneMac")?.value || "").trim());
  const macInput = $("#axiagroPhoneMac");
  if (macInput) {
    macInput.required = !isBroken;
    macInput.placeholder = isBroken ? "Opcional (quebrado sem acesso ao MAC)" : "Ex.: 78:37:16:AE:5A:40";
  }
  if ($("#axiagroPhoneMacLabel")) $("#axiagroPhoneMacLabel").textContent = isBroken ? "Endereço MAC (opcional para quebrado)" : "Endereço MAC";
  if ($("#axiagroPhoneMacHelp")) $("#axiagroPhoneMacHelp").textContent = isBroken ? "Aparelhos quebrados não exigem MAC — basta escolher o modelo (A03 Core ou A16)." : "Identificador único do aparelho para controle individual.";
  $("#axiagroPhoneQtyField")?.classList.toggle("hidden", !(isBroken && isNew && !hasMac));
  $("#axiagroPhoneFleetField")?.classList.toggle("hidden", status !== "Instalado");
  $("#axiagroPhoneDefectField")?.classList.toggle("hidden", !["Quebrado", "Em manutenção"].includes(status));
}

function openAxiagroPhoneDialog(phoneId = null, stockId = null, presetStatus = null) {
  const phones = stored(AXIAGRO_PHONES_KEY, []);
  const phone = phoneId ? phones.find(p => p.id === phoneId) : null;
  if (phoneId && !phone) return;
  const targetStockId = phone?.stockId || stockId || state.axiagroPhoneStockId || primaryAxiagroPhoneStock()?.id || "";
  const form = $("#axiagroPhoneForm");
  form.reset();
  form.dataset.phoneId = phoneId || "";
  form.dataset.stockId = targetStockId;
  const fleetList = $("#axiagroPhoneFleetOptions");
  if (fleetList) {
    const instFleets = stored(AXIAGRO_INSTALLATIONS_KEY, []).map(i => `<option value="${escapeHtml(i.fleet)}">${escapeHtml(`AXIAGRO · ${i.description || "Frota"}`)}</option>`);
    const baseFleets = (state.data.modules.frotasBusca || []).slice(0, 400).map(item => `<option value="${escapeHtml(item.frota)}">${escapeHtml(`${item.equipamento || "Equipamento"}${item.placa ? ` · ${item.placa}` : ""}`)}</option>`);
    fleetList.innerHTML = [...instFleets, ...baseFleets].join("");
  }
  const finalStatus = presetStatus || phone?.status || "Disponível";
  const modelSelect = $("#axiagroPhoneModel");
  const existingModel = phone?.modelo && slug(phone.modelo) !== "smartphone operacional" ? phone.modelo : "";
  const modelOptions = [...new Set([...AXIAGRO_PHONE_MODELS, ...(existingModel ? [existingModel] : [])])];
  if (modelSelect) {
    modelSelect.innerHTML = modelOptions.map(m => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join("");
    modelSelect.value = existingModel || (state.axiagroPhoneModelFilter !== "Todos" ? state.axiagroPhoneModelFilter : AXIAGRO_PHONE_MODELS[0]);
  }
  $("#axiagroPhoneMac").value = phone?.mac || "";
  $("#axiagroPhoneTag").value = phone?.patrimonio || "";
  $("#axiagroPhoneStatus").value = finalStatus;
  $("#axiagroPhoneFleet").value = finalStatus === "Instalado" ? (phone?.frota || "") : "";
  $("#axiagroPhoneDefect").value = phone?.defeito || "";
  $("#axiagroPhoneNotes").value = phone?.observacao || "";
  if ($("#axiagroPhoneQty")) $("#axiagroPhoneQty").value = "1";
  $("#axiagroPhoneDialogTitle").textContent = phoneId ? `Editar celular · ${phone.mac || phone.modelo || "Sem MAC"}` : (finalStatus === "Quebrado" ? "Registrar telefone quebrado" : "Cadastrar celular (MAC)");
  $("#saveAxiagroPhoneButton").textContent = phoneId ? "Salvar alterações" : (finalStatus === "Quebrado" ? "Registrar quebrado" : "Cadastrar celular");
  $("#deleteAxiagroPhoneButton")?.classList.toggle("hidden", !phoneId);
  updateAxiagroPhoneDialogFields();
  $("#axiagroPhoneDialog").showModal();
  if (presetStatus === "Quebrado" && phoneId) setTimeout(() => $("#axiagroPhoneDefect")?.focus(), 40);
  else if (presetStatus === "Disponível" && phoneId && !phone?.mac) setTimeout(() => $("#axiagroPhoneMac")?.focus(), 40);
}

function saveAxiagroPhone(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const phoneId = form.dataset.phoneId || "";
  const stockId = form.dataset.stockId || state.axiagroPhoneStockId || primaryAxiagroPhoneStock()?.id || "";
  const raw = Object.fromEntries(new FormData(form).entries());
  const status = raw.status || "Disponível";
  const isBroken = status === "Quebrado";
  const modelo = String(raw.modelo || "").trim();
  if (!modelo) return toast("Selecione o modelo do telefone (A03 Core ou A16).");
  const formattedMac = normalizeMac(raw.mac);
  const key = macKey(formattedMac);
  if (!isBroken && !key) return toast("Informe o endereço MAC do celular.");
  const phones = stored(AXIAGRO_PHONES_KEY, []);
  if (key) {
    const duplicate = phones.find(p => macKey(p.mac) === key && p.id !== phoneId);
    if (duplicate) return toast(`O MAC ${formattedMac} já está cadastrado (${duplicate.status}).`);
  }
  const frota = status === "Instalado" ? String(raw.frota || "").trim() : "";
  const defeito = ["Quebrado", "Em manutenção"].includes(status) ? String(raw.defeito || "").trim() : "";
  const now = new Date().toISOString();
  const stockItem = findRecord("axiagroEstoque", stockId);
  if (phoneId) {
    const existing = phones.find(p => p.id === phoneId);
    if (!existing) return toast("Celular não encontrado.");
    const prevStatus = existing.status;
    const changes = [];
    if (existing.mac !== formattedMac) changes.push({ field: "mac", before: existing.mac || "(sem MAC)", after: formattedMac || "(sem MAC)" });
    if (existing.modelo !== modelo) changes.push({ field: "modelo", before: existing.modelo || "", after: modelo });
    if (prevStatus !== status) changes.push({ field: "status", before: prevStatus, after: status });
    Object.assign(existing, {
      stockId,
      mac: formattedMac,
      patrimonio: String(raw.patrimonio || "").trim(),
      modelo,
      status,
      frota,
      installationId: status === "Instalado" ? (existing.installationId || "") : "",
      defeito,
      observacao: String(raw.observacao || "").trim(),
      updatedAt: now
    });
    if (prevStatus === "Disponível" && status !== "Disponível") changeAxiagroStock(stockId, -1);
    else if (prevStatus !== "Disponível" && status === "Disponível") changeAxiagroStock(stockId, 1);
    save(AXIAGRO_PHONES_KEY, phones);
    const label = formattedMac ? `MAC ${formattedMac}` : `${modelo} (sem MAC)`;
    audit("Edição", "axiagroEstoque", { id: existing.id, equipamento: `Celular ${modelo}` }, `${label} · ${status}${defeito ? ` (${defeito})` : ""}`, changes);
    $("#axiagroPhoneDialog").close();
    toast(`Celular ${modelo}${formattedMac ? ` (${formattedMac})` : ""} atualizado (${status}).`);
    render();
    return;
  }
  const qty = isBroken && !key ? Math.max(1, Math.min(100, Math.floor(Number(raw.quantidade) || 1))) : 1;
  for (let i = 0; i < qty; i++) {
    phones.push({
      id: `axi-phone-${crypto.randomUUID()}`,
      stockId,
      mac: formattedMac,
      patrimonio: String(raw.patrimonio || "").trim(),
      modelo,
      status,
      frota,
      installationId: "",
      defeito,
      observacao: String(raw.observacao || "").trim(),
      createdAt: now,
      updatedAt: now
    });
  }
  save(AXIAGRO_PHONES_KEY, phones);
  if (status === "Disponível" && stockItem) {
    const availCount = phones.filter(p => (p.stockId === stockId || !p.stockId) && p.status === "Disponível").length;
    if (availCount > (Number(stockItem.quantidade) || 0)) setAxiagroStockQuantity(stockId, availCount);
  }
  const summaryLabel = qty > 1 ? `${qty} telefones quebrados (${modelo})` : `${modelo}${formattedMac ? ` · MAC ${formattedMac}` : " (sem MAC)"}`;
  audit("Inclusão", "axiagroEstoque", { id: phones[phones.length - 1].id, equipamento: `Celular ${modelo}` }, `${summaryLabel} (${status})${defeito ? ` · ${defeito}` : ""}`, [{ field: "modelo", before: "", after: modelo }, { field: "status", before: "", after: status }]);
  $("#axiagroPhoneDialog").close();
  toast(isBroken ? `${qty > 1 ? `${qty} telefones quebrados (${modelo}) registrados.` : `Telefone quebrado (${modelo}) registrado.`}` : `Celular ${modelo} (${formattedMac}) cadastrado.`);
  render();
}

function markAxiagroPhoneOk(phoneId) {
  const phones = stored(AXIAGRO_PHONES_KEY, []);
  const phone = phones.find(p => p.id === phoneId);
  if (!phone || phone.status === "Disponível") return;
  if (!macKey(phone.mac)) {
    toast("Informe o endereço MAC do celular para colocá-lo como Disponível (OK).", 4000);
    openAxiagroPhoneDialog(phoneId, phone.stockId, "Disponível");
    return;
  }
  const prevStatus = phone.status;
  phone.status = "Disponível";
  phone.frota = "";
  phone.installationId = "";
  phone.defeito = "";
  phone.updatedAt = new Date().toISOString();
  save(AXIAGRO_PHONES_KEY, phones);
  if (phone.stockId) changeAxiagroStock(phone.stockId, 1);
  audit("Edição", "axiagroEstoque", { id: phone.id, equipamento: `Celular ${phone.modelo || ""} ${phone.mac}` }, `MAC ${phone.mac}: ${prevStatus} → Disponível`, [{ field: "status", before: prevStatus, after: "Disponível" }]);
  toast(`Celular ${phone.modelo || ""} (${phone.mac}) marcado como Disponível (OK) e somado ao estoque.`);
  render();
}

function deleteAxiagroPhone(phoneId) {
  if (!phoneId) return;
  const phones = stored(AXIAGRO_PHONES_KEY, []);
  const target = phones.find(p => p.id === phoneId);
  if (!target) return;
  const label = target.mac ? `MAC ${target.mac} (${target.modelo || "Celular"})` : `${target.modelo || "Celular"} sem MAC`;
  if (!confirm(`Excluir o celular ${label} (${target.status}) do controle individual?`)) return;
  const deleted = stored(DELETED_AXIAGRO_PHONES_KEY, []);
  if (!deleted.includes(phoneId)) deleted.push(phoneId);
  save(DELETED_AXIAGRO_PHONES_KEY, deleted);
  save(AXIAGRO_PHONES_KEY, phones.filter(p => p.id !== phoneId));
  audit("Exclusão", "axiagroEstoque", { id: phoneId, equipamento: `Celular ${target.modelo || ""}` }, `${label} (${target.status}) removido do controle individual`);
  if ($("#axiagroPhoneDialog")?.open) $("#axiagroPhoneDialog").close();
  toast(`Celular ${label} excluído.`);
  render();
}

function openAxiagroPhoneBatchDialog(stockId) {
  const targetStockId = stockId || state.axiagroPhoneStockId || primaryAxiagroPhoneStock()?.id || "";
  const form = $("#axiagroPhoneBatchForm");
  form.reset();
  form.dataset.stockId = targetStockId;
  $("#axiagroPhoneBatchStatus").value = state.axiagroPhoneFilter === "Quebrado" ? "Quebrado" : "Disponível";
  $("#axiagroPhoneBatchModel").value = state.axiagroPhoneModelFilter !== "Todos" ? state.axiagroPhoneModelFilter : AXIAGRO_PHONE_MODELS[0];
  $("#axiagroPhoneBatchDialog").showModal();
}

function saveAxiagroPhoneBatch(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const stockId = form.dataset.stockId || state.axiagroPhoneStockId || primaryAxiagroPhoneStock()?.id || "";
  const raw = Object.fromEntries(new FormData(form).entries());
  const defaultStatus = raw.status || "Disponível";
  const defaultModel = String(raw.modelo || "").trim() || AXIAGRO_PHONE_MODELS[0];
  const defaultDefect = ["Quebrado", "Em manutenção"].includes(defaultStatus) ? String(raw.defeito || "").trim() : "";
  const lines = String(raw.list || "").split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (!lines.length) return toast("Informe pelo menos um MAC na lista.");
  const phones = stored(AXIAGRO_PHONES_KEY, []);
  const existingKeys = new Set(phones.map(p => macKey(p.mac)).filter(Boolean));
  const now = new Date().toISOString();
  let added = 0;
  let skipped = 0;
  lines.forEach(line => {
    const parts = line.split(/[;\t]/).map(s => s.trim());
    const formattedMac = normalizeMac(parts[0] || "");
    const key = macKey(formattedMac);
    if (!key || existingKeys.has(key)) { skipped += 1; return; }
    existingKeys.add(key);
    phones.push({
      id: `axi-phone-${crypto.randomUUID()}`,
      stockId,
      mac: formattedMac,
      patrimonio: parts[1] || "",
      modelo: defaultModel,
      status: defaultStatus,
      frota: "",
      installationId: "",
      defeito: parts[2] || defaultDefect,
      observacao: "",
      createdAt: now,
      updatedAt: now
    });
    added += 1;
  });
  if (!added) return toast("Nenhum MAC novo encontrado (todos já estavam cadastrados ou inválidos).");
  save(AXIAGRO_PHONES_KEY, phones);
  const stockItem = findRecord("axiagroEstoque", stockId);
  if (defaultStatus === "Disponível" && stockItem) {
    const availCount = phones.filter(p => (p.stockId === stockId || !p.stockId) && p.status === "Disponível").length;
    if (availCount > (Number(stockItem.quantidade) || 0)) setAxiagroStockQuantity(stockId, availCount);
  }
  audit("Inclusão", "axiagroEstoque", { id: `axi-phone-batch-${Date.now()}`, equipamento: "Celular AXIAGRO" }, `${added} celular(es) cadastrado(s) em lote (${defaultStatus})${skipped ? ` · ${skipped} duplicado(s) ignorado(s)` : ""}`);
  $("#axiagroPhoneBatchDialog").close();
  toast(`${added} celular(es) cadastrado(s) como ${defaultStatus}${skipped ? ` (${skipped} duplicado(s) ignorado(s))` : ""}.`, 4000);
  render();
}

function syncAxiagroPhoneStockQuantity(stockId) {
  const stats = axiagroPhoneStatsForStock(stockId);
  const stockItem = findRecord("axiagroEstoque", stockId);
  if (!stockItem) return;
  const before = Number(stockItem.quantidade) || 0;
  if (!confirm(`Ajustar o saldo disponível de "${stockItem.equipamento}" no estoque de ${before} para ${stats.avail} unidade(s) (conforme os MACs cadastrados como Disponível)?`)) return;
  setAxiagroStockQuantity(stockId, stats.avail);
  audit("Edição", "axiagroEstoque", stockItem, `Saldo sincronizado com controle de MACs: ${before} → ${stats.avail}`, [{ field: "quantidade", before: String(before), after: String(stats.avail) }]);
  toast(`Saldo de ${stockItem.equipamento} ajustado para ${stats.avail} disponível(is).`);
  render();
}

function installAxiagroItem(installationId){
  const stock=state.data.modules.axiagroEstoque||[]; const select=$("#axiagroItemStock");
  select.innerHTML=`<option value="">Selecione um item do estoque</option>${stock.map(item=>`<option value="${item.id}" ${Number(item.quantidade)<=0?'disabled':''}>${escapeHtml(item.equipamento)} · disponível: ${escapeHtml(item.quantidade)}</option>`).join('')}`;
  $("#axiagroItemForm").reset(); $("#axiagroItemForm").dataset.installationId=installationId; updateAxiagroIdentificationFields(); $("#axiagroItemDialog").showModal();
}

function saveAxiagroItem(event){
  event.preventDefault(); const values=Object.fromEntries(new FormData(event.currentTarget).entries()); const quantity=Number(values.quantity)||0; const stock=findRecord("axiagroEstoque",values.stockId);
  if(!stock||quantity<1||Number(stock.quantidade)<quantity)return toast("Quantidade indisponível no estoque.");
  const isPhone = isAxiagroPhone(stock);
  if(isPhone&&!values.mac?.trim())return toast("Informe o MAC do celular."); if(isAxiagroUsbCable(stock)&&!values.seal?.trim())return toast("Informe o número do lacre do cabo USB.");
  const installations=stored(AXIAGRO_INSTALLATIONS_KEY,[]); const installation=installations.find(item=>item.id===event.currentTarget.dataset.installationId); if(!installation)return;
  const formattedMac = isPhone ? normalizeMac(values.mac) : "";
  const normalizedMac = macKey(formattedMac);
  const duplicate=installations.flatMap(item=>item.items||[]).find(item=>normalizedMac&&macKey(item.mac)===normalizedMac);
  if(duplicate)return toast("Este MAC já está instalado em outra frota.");
  if (isPhone && normalizedMac) {
    const trackedPhone = stored(AXIAGRO_PHONES_KEY, []).find(p => macKey(p.mac) === normalizedMac);
    if (trackedPhone && ["Quebrado", "Em manutenção"].includes(trackedPhone.status)) {
      return toast(`Este celular (${formattedMac}) está marcado como "${trackedPhone.status}" no estoque e não pode ser instalado.`, 4500);
    }
  }
  installation.items||=[]; installation.items.push({entryId:`axi-item-${Date.now()}`,stockId:values.stockId,quantity,status:values.status||"OK",mac:formattedMac,seal:values.seal?.trim()||"",notes:values.notes?.trim()||"",installedAt:new Date().toISOString()});
  changeAxiagroStock(values.stockId,-quantity);
  if (isPhone && formattedMac) upsertAxiagroPhoneFromInstall(values.stockId, formattedMac, installation.fleet, installation.id, values.notes?.trim() || "");
  installation.updatedAt=new Date().toISOString(); save(AXIAGRO_INSTALLATIONS_KEY,installations); audit("Movimentação","axiagroEstoque",stock,`${quantity} instalado na frota ${installation.fleet}${formattedMac?` · MAC ${formattedMac}`:''}${values.seal?` · lacre ${values.seal}`:''}`); $("#axiagroItemDialog").close(); toast("Componente identificado e instalado. Estoque atualizado."); render();
}

function openAxiagroReturnDialog(installationId,entryId){
  const installation=stored(AXIAGRO_INSTALLATIONS_KEY,[]).find(item=>item.id===installationId); const entry=installation?.items?.find(item=>(item.entryId||item.stockId)===entryId); if(!entry)return;
  const stock=findRecord("axiagroEstoque",entry.stockId); $("#axiagroReturnDescription").textContent=`${stock?.equipamento||'Componente'}${entry.mac?` · MAC ${entry.mac}`:''}${entry.seal?` · lacre ${entry.seal}`:''} · Frota ${installation.fleet}`;
  $("#axiagroReturnForm").reset(); $("#axiagroReturnForm").dataset.installationId=installationId; $("#axiagroReturnForm").dataset.entryId=entryId; $("#axiagroReturnDialog").showModal();
}

function removeAxiagroItem(event){
  event.preventDefault(); const installationId=event.currentTarget.dataset.installationId; const entryId=event.currentTarget.dataset.entryId; const values=Object.fromEntries(new FormData(event.currentTarget).entries());
  const installations=stored(AXIAGRO_INSTALLATIONS_KEY,[]); const installation=installations.find(item=>item.id===installationId); const index=installation?.items?.findIndex(item=>(item.entryId||item.stockId)===entryId); if(index===undefined||index<0)return;
  const entry=installation.items[index]; const stock=findRecord("axiagroEstoque",entry.stockId); const returnedOk=slug(values.status)==="ok"; if(returnedOk)changeAxiagroStock(entry.stockId,Number(entry.quantity));
  if (entry.mac || isAxiagroPhone(stock)) releaseAxiagroPhoneFromInstall(entry.stockId, entry.mac, values.status, values.notes?.trim() || "");
  installation.items.splice(index,1); installation.returns||=[]; installation.returns.push({...entry,status:values.status,returnNotes:values.notes?.trim()||"",returnedAt:new Date().toISOString()}); installation.updatedAt=new Date().toISOString(); save(AXIAGRO_INSTALLATIONS_KEY,installations);
  audit("Movimentação","axiagroEstoque",stock||{id:entry.stockId},`${entry.quantity} retirado da frota ${installation.fleet} · ${values.status}`); $("#axiagroReturnDialog").close(); toast(returnedOk?"Item OK devolvido ao estoque disponível.":"Item danificado separado na lista de quebrados."); render();
}

function openRadioStockDialog(stockId = null) {
  const stock = stored(RADIO_STOCK_KEY, []);
  const item = stock.find(entry => entry.id === stockId) || {};
  const form = $("#radioStockForm");
  form.reset();
  form.dataset.stockId = stockId || "";
  $("#radioStockItem").value = item.item || "";
  $("#radioStockType").value = item.tipo || "Veicular";
  $("#radioStockModel").value = item.modelo || "";
  $("#radioStockQuantity").value = item.quantidade ?? 0;
  $("#radioStockMin").value = item.minimo ?? 2;
  $("#radioStockMaintenance").value = item.emManutencao ?? 0;
  $("#radioStockBroken").value = item.quebradoAguardando ?? 0;
  $("#radioStockNotes").value = item.observacao || "";
  $("#radioStockDialogTitle").textContent = stockId ? "Editar item do estoque de rádios" : "Cadastrar item no estoque";
  $("#deleteRadioStockButton").classList.toggle("hidden", !stockId);
  $("#radioStockDialog").showModal();
}

function saveRadioStock(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.dataset.stockId || "";
  const values = Object.fromEntries(new FormData(form).entries());
  const itemName = String(values.item || "").trim();
  if (!itemName) return toast("Informe o nome do item de rádio.");
  const quantidade = Math.max(0, Math.floor(Number(values.quantidade) || 0));
  const minimo = Math.max(0, Math.floor(Number(values.minimo) || 0));
  const emManutencao = Math.max(0, Math.floor(Number(values.emManutencao) || 0));
  const quebradoAguardando = Math.max(0, Math.floor(Number(values.quebradoAguardando) || 0));
  const stock = stored(RADIO_STOCK_KEY, []);
  const now = new Date().toISOString();
  if (id) {
    const existing = stock.find(entry => entry.id === id);
    if (!existing) return toast("Item do estoque não encontrado.");
    const prevQty = Number(existing.quantidade) || 0;
    const prevMaint = Number(existing.emManutencao) || 0;
    const prevBroken = Number(existing.quebradoAguardando) || 0;
    const changes = [];
    if (prevQty !== quantidade) changes.push({ field: "quantidade", before: String(prevQty), after: String(quantidade) });
    if (prevMaint !== emManutencao) changes.push({ field: "emManutencao", before: String(prevMaint), after: String(emManutencao) });
    if (prevBroken !== quebradoAguardando) changes.push({ field: "quebradoAguardando", before: String(prevBroken), after: String(quebradoAguardando) });
    Object.assign(existing, { item: itemName, tipo: values.tipo || "Veicular", modelo: String(values.modelo || "").trim(), quantidade, minimo, emManutencao, quebradoAguardando, observacao: String(values.observacao || "").trim(), updatedAt: now });
    audit("Edição", "radios", { id: existing.id, equipamento: existing.item }, `Estoque: ${quantidade} disp. · ${emManutencao} manutenção · ${quebradoAguardando} quebrados`, changes);
  } else {
    const created = { id: `radio-stock-${crypto.randomUUID()}`, item: itemName, tipo: values.tipo || "Veicular", modelo: String(values.modelo || "").trim(), quantidade, minimo, emManutencao, quebradoAguardando, observacao: String(values.observacao || "").trim(), createdAt: now, updatedAt: now };
    stock.push(created);
    audit("Inclusão", "radios", { id: created.id, equipamento: created.item }, `Item cadastrado no estoque (${quantidade} disp. · ${emManutencao} manutenção · ${quebradoAguardando} quebrados)`, [{ field: "quantidade", before: "0", after: String(quantidade) }]);
  }
  save(RADIO_STOCK_KEY, stock);
  $("#radioStockDialog").close();
  toast(id ? "Item do estoque atualizado." : "Item cadastrado no estoque de rádios.");
  render();
}

function deleteRadioStock() {
  const id = $("#radioStockForm").dataset.stockId || "";
  if (!id) return;
  const stock = stored(RADIO_STOCK_KEY, []);
  const item = stock.find(entry => entry.id === id);
  if (!item) return;
  if (!confirm(`Excluir "${item.item}" do estoque de rádios? O histórico de instalações já registradas será mantido.`)) return;
  const deleted = stored(DELETED_RADIO_STOCK_KEY, []);
  if (!deleted.includes(id)) deleted.push(id);
  save(DELETED_RADIO_STOCK_KEY, deleted);
  save(RADIO_STOCK_KEY, stock.filter(entry => entry.id !== id));
  audit("Exclusão", "radios", { id, equipamento: item.item }, "Item removido do estoque de rádios");
  $("#radioStockDialog").close();
  toast("Item removido do estoque de rádios.");
  render();
}

function adjustRadioStock(stockId, delta, reason = "", field = "quantidade") {
  const stock = stored(RADIO_STOCK_KEY, []);
  const item = stock.find(entry => entry.id === stockId);
  if (!item) return false;
  const prev = Number(item[field]) || 0;
  const next = Math.max(0, prev + delta);
  item[field] = next;
  item.updatedAt = new Date().toISOString();
  save(RADIO_STOCK_KEY, stock);
  if (reason) {
    audit("Movimentação", "radios", { id: item.id, equipamento: item.item }, `${reason}: ${prev} → ${next} unidade(s)`, [{ field, before: String(prev), after: String(next) }]);
    toast(`${item.item}: estoque atualizado para ${next}.`);
    render();
  }
  return true;
}

function seedDefaultRadioStock() {
  const stock = stored(RADIO_STOCK_KEY, []);
  const now = new Date().toISOString();
  const defaults = [
    { item: "Rádio Veicular", tipo: "Veicular", modelo: "", quantidade: 0, minimo: 2, emManutencao: 0, quebradoAguardando: 0, observacao: "Rádio fixo para caminhões e máquinas" },
    { item: "Rádio Portátil", tipo: "Portátil", modelo: "", quantidade: 0, minimo: 2, emManutencao: 0, quebradoAguardando: 0, observacao: "HT portátil operacional" },
    { item: "Antena Veicular", tipo: "Acessório", modelo: "", quantidade: 0, minimo: 2, emManutencao: 0, quebradoAguardando: 0, observacao: "Antena externa para rádio veicular" },
    { item: "Microfone PTT", tipo: "Acessório", modelo: "", quantidade: 0, minimo: 2, emManutencao: 0, quebradoAguardando: 0, observacao: "Microfone de mão (PTT)" },
    { item: "Carregador", tipo: "Acessório", modelo: "", quantidade: 0, minimo: 2, emManutencao: 0, quebradoAguardando: 0, observacao: "Base ou fonte carregadora" },
    { item: "Bateria", tipo: "Acessório", modelo: "", quantidade: 0, minimo: 2, emManutencao: 0, quebradoAguardando: 0, observacao: "Bateria para rádio portátil" }
  ];
  let added = 0;
  defaults.forEach(entry => {
    if (!stock.some(existing => slug(existing.item) === slug(entry.item))) {
      stock.push({ id: `radio-stock-${crypto.randomUUID()}`, ...entry, createdAt: now, updatedAt: now });
      added += 1;
    }
  });
  if (!added) return toast("Os itens padrão já estão cadastrados.");
  save(RADIO_STOCK_KEY, stock);
  audit("Inclusão", "radios", { id: "radio-stock-seed", equipamento: "Catálogo padrão de rádios" }, `${added} itens padrão adicionados ao estoque (edite as quantidades)`);
  toast(`${added} itens padrão adicionados ao estoque. Informe as quantidades disponíveis.`);
  render();
}

function updateRadioInstallStockLimit() {
  const stockId = $("#radioInstallStock")?.value;
  const item = stored(RADIO_STOCK_KEY, []).find(entry => entry.id === stockId);
  const qtyInput = $("#radioInstallQuantity");
  if (!qtyInput) return;
  const available = Number(item?.quantidade) || 0;
  if (available > 0) {
    qtyInput.max = String(available);
    if (Number(qtyInput.value) > available) qtyInput.value = String(available);
  } else {
    qtyInput.removeAttribute("max");
  }
}

function autofillRadioFleetDetails() {
  const fleetValue = String($("#radioInstallFleet")?.value || "").trim();
  if (!fleetValue) return;
  const existing = (state.data.modules.radios || []).find(row => String(row.frota || "").trim() === fleetValue);
  const fleetInfo = (state.data.modules.frotasBusca || []).find(item => String(item.frota || "").trim() === fleetValue);
  const descInput = $("#radioInstallDescription");
  const sectorInput = $("#radioInstallSector");
  if (descInput && !descInput.value.trim()) descInput.value = existing?.descricao || fleetInfo?.equipamento || "";
  if (sectorInput && !sectorInput.value.trim()) sectorInput.value = existing?.setor || fleetInfo?.departamento || "";
}

function openRadioInstallDialog({ stockId = "", frota = "", descricao = "", setor = "" } = {}) {
  const stock = stored(RADIO_STOCK_KEY, []);
  if (!stock.length) {
    state.radioTab = "estoque";
    render();
    toast("Cadastre primeiro os itens no Estoque de rádios antes de instalar.", 4000);
    openRadioStockDialog();
    return;
  }
  const hasAvailable = stock.some(item => (Number(item.quantidade) || 0) > 0);
  if (!hasAvailable) {
    state.radioTab = "estoque";
    render();
    toast("Não há saldo disponível no Estoque de rádios. Adicione quantidade antes de instalar.", 4500);
    return;
  }
  const form = $("#radioInstallForm");
  form.reset();
  const select = $("#radioInstallStock");
  select.innerHTML = `<option value="">Selecione um item do estoque</option>${stock.map(item => {
    const qty = Number(item.quantidade) || 0;
    return `<option value="${escapeHtml(item.id)}" ${qty <= 0 ? "disabled" : ""}>${escapeHtml(item.item)}${item.modelo ? ` · ${escapeHtml(item.modelo)}` : ""} (${escapeHtml(item.tipo || "Item")}) · disponível: ${qty}</option>`;
  }).join("")}`;
  const fleetList = $("#radioFleetOptions");
  const seenFleets = new Set();
  const fleetOptions = [];
  (state.data.modules.radios || []).forEach(row => {
    const f = String(row.frota || "").trim();
    if (f && !seenFleets.has(f)) { seenFleets.add(f); fleetOptions.push(`<option value="${escapeHtml(f)}">${escapeHtml(`${row.descricao || "Equipamento"} · ${row.setor || ""}`)}</option>`); }
  });
  (state.data.modules.frotasBusca || []).forEach(item => {
    const f = String(item.frota || "").trim();
    if (f && !seenFleets.has(f)) { seenFleets.add(f); fleetOptions.push(`<option value="${escapeHtml(f)}">${escapeHtml(`${item.equipamento || "Equipamento"} · ${item.placa || item.chassi || ""}`)}</option>`); }
  });
  fleetList.innerHTML = fleetOptions.join("");
  const sectors = [...new Set((state.data.modules.radios || []).map(row => String(row.setor || "").trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  $("#radioSectorOptions").innerHTML = sectors.map(s => `<option value="${escapeHtml(s)}"></option>`).join("");
  if (stockId) select.value = stockId;
  else {
    const firstAvailable = stock.find(item => (Number(item.quantidade) || 0) > 0);
    if (firstAvailable) select.value = firstAvailable.id;
  }
  $("#radioInstallQuantity").value = "1";
  $("#radioInstallFleet").value = frota || "";
  $("#radioInstallDescription").value = descricao || "";
  $("#radioInstallSector").value = setor || "";
  if (frota) autofillRadioFleetDetails();
  updateRadioInstallStockLimit();
  $("#radioInstallDialog").showModal();
}

function saveRadioInstall(event) {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  const stockList = stored(RADIO_STOCK_KEY, []);
  const stockItem = stockList.find(entry => entry.id === values.stockId);
  const quantity = Math.floor(Number(values.quantidade) || 0);
  const frota = String(values.frota || "").trim();
  if (!stockItem) return toast("Selecione um item do estoque de rádios.");
  if (quantity < 1 || Number(stockItem.quantidade) < quantity) return toast("Quantidade indisponível no estoque de rádios.");
  if (!frota) return toast("Informe a frota ou equipamento.");

  const now = new Date().toISOString();
  const remaining = Number(stockItem.quantidade) - quantity;
  stockItem.quantidade = remaining;
  stockItem.updatedAt = now;
  save(RADIO_STOCK_KEY, stockList);

  const identificador = String(values.identificador || "").trim();
  const descricao = String(values.descricao || "").trim();
  const setor = String(values.setor || "").trim();
  const carregador = values.carregador || "-";
  const observacao = String(values.observacao || "").trim();

  const installations = stored(RADIO_INSTALLATIONS_KEY, []);
  const entry = {
    id: `radio-inst-${crypto.randomUUID()}`,
    frota,
    descricao,
    setor,
    stockId: stockItem.id,
    itemName: stockItem.item,
    tipo: stockItem.tipo || "Veicular",
    modelo: stockItem.modelo || "",
    identificador,
    carregador,
    quantidade: quantity,
    situacao: "Instalado",
    observacao,
    installedAt: now,
    updatedAt: now
  };
  installations.unshift(entry);
  save(RADIO_INSTALLATIONS_KEY, installations);

  if (isRadioMainItem(stockItem)) {
    const fleetRows = state.data.modules.radios || [];
    const existingFleet = fleetRows.find(row => String(row.frota || "").trim() === frota);
    const radioType = slug(stockItem.tipo) === "portatil" ? "Portatil" : (stockItem.tipo || "Veicular");
    if (existingFleet) {
      const patchValues = {
        possuiRadio: "Sim",
        ...(identificador ? { identificador } : {}),
        ...(descricao ? { descricao } : {}),
        ...(setor ? { setor } : {}),
        ...(carregador && carregador !== "-" ? { carregador } : {}),
        tipo: radioType
      };
      const patches = stored(PATCH_KEY, {});
      patches[existingFleet.id] = { ...(patches[existingFleet.id] || {}), ...patchValues };
      save(PATCH_KEY, patches);
      Object.assign(existingFleet, patchValues);
    } else {
      const additions = stored(NEW_KEY, {});
      const record = {
        id: `radios-novo-${Date.now()}`,
        frota,
        identificador: identificador || "-",
        descricao,
        setor,
        possuiRadio: "Sim",
        carregador,
        tipo: radioType,
        _sourceRow: "Estoque"
      };
      (additions.radios ||= []).push(record);
      save(NEW_KEY, additions);
      fleetRows.push(record);
    }
  }

  audit("Movimentação", "radios", { id: entry.id, frota }, `${quantity}x ${stockItem.item} retirado do estoque e instalado na frota ${frota}${identificador ? ` · ID ${identificador}` : ""} (estoque restante: ${remaining})`);
  $("#radioInstallDialog").close();
  toast(`${stockItem.item} instalado na frota ${frota}. Estoque restante: ${remaining}.`, 4000);
  render();
}

function openRadioReturnDialog(installId) {
  const entry = stored(RADIO_INSTALLATIONS_KEY, []).find(item => item.id === installId);
  if (!entry || entry.situacao !== "Instalado") return;
  $("#radioReturnDescription").textContent = `${entry.quantidade || 1}x ${entry.itemName}${entry.identificador ? ` · ID ${entry.identificador}` : ""} · Frota ${entry.frota}`;
  const form = $("#radioReturnForm");
  form.reset();
  form.dataset.installId = installId;
  $("#radioReturnDialog").showModal();
}

function confirmRadioReturn(event) {
  event.preventDefault();
  const installId = event.currentTarget.dataset.installId || "";
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  const installations = stored(RADIO_INSTALLATIONS_KEY, []);
  const entry = installations.find(item => item.id === installId);
  if (!entry || entry.situacao !== "Instalado") return;

  const statusNorm = slug(values.status);
  const returnedOk = statusNorm === "ok";
  const inMaint = statusNorm.includes("manutenc");
  const qty = Number(entry.quantidade) || 1;
  const now = new Date().toISOString();
  entry.situacao = returnedOk ? "Retirado" : inMaint ? "Em manutenção" : "Quebrado / aguardando aprovação";
  entry.returnStatus = values.status || "OK";
  entry.returnNotes = String(values.notes || "").trim();
  entry.returnedAt = now;
  entry.updatedAt = now;
  save(RADIO_INSTALLATIONS_KEY, installations);

  if (returnedOk) adjustRadioStock(entry.stockId, qty, "", "quantidade");
  else if (inMaint) adjustRadioStock(entry.stockId, qty, "", "emManutencao");
  else adjustRadioStock(entry.stockId, qty, "", "quebradoAguardando");

  if (isRadioMainItem(entry)) {
    const stillHasActiveRadio = installations.some(other => other.id !== entry.id && other.situacao === "Instalado" && String(other.frota || "").trim() === String(entry.frota || "").trim() && isRadioMainItem(other));
    if (!stillHasActiveRadio) {
      const fleetRow = (state.data.modules.radios || []).find(row => String(row.frota || "").trim() === String(entry.frota || "").trim());
      if (fleetRow) {
        const patches = stored(PATCH_KEY, {});
        const patchValues = { possuiRadio: "Não", identificador: "Retirado" };
        patches[fleetRow.id] = { ...(patches[fleetRow.id] || {}), ...patchValues };
        save(PATCH_KEY, patches);
        Object.assign(fleetRow, patchValues);
      }
    }
  }

  const destText = returnedOk ? "devolvido ao estoque disponível" : inMaint ? "movido para Em manutenção no estoque" : "movido para Quebrado / aguardando aprovação no estoque";
  audit("Movimentação", "radios", { id: entry.id, frota: entry.frota }, `${qty}x ${entry.itemName} retirado da frota ${entry.frota} · ${entry.returnStatus} (${destText})`);
  $("#radioReturnDialog").close();
  toast(returnedOk ? "Item devolvido ao estoque disponível." : inMaint ? "Item retirado e somado em Em manutenção." : "Item retirado e somado em Quebrado / aguardando aprovação.");
  render();
}

function openTeamDialog(teamId = null) {
  const team = stored(TEAMS_KEY, []).find(item => item.id === teamId) || {};
  state.selectedTeam = teamId || state.selectedTeam;
  $("#teamDialogTitle").textContent = teamId ? "Editar equipe" : "Nova equipe";
  $("#teamName").value = team.name || "";
  $("#teamLocation").value = team.location || "";
  $("#teamLeader").value = team.leader || "";
  $("#teamShift").value = team.shift || "Não informado";
  $("#teamStatus").value = team.status || "Ativa";
  $("#teamCapacity").value = team.capacity || "";
  $("#teamDescription").value = team.description || "";
  $("#teamForm").dataset.teamId = teamId || "";
  $("#teamDialog").showModal();
}

function saveTeam(event) {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  if (values.frota && state.data.modules.frotasBusca?.length && !state.data.modules.frotasBusca.some(item => String(item.frota).trim() === String(values.frota).trim())) return toast("Selecione uma frota existente na base Busca Frota.");
  const id = event.currentTarget.dataset.teamId;
  const teams = stored(TEAMS_KEY, []);
  if (id) {
    const team = teams.find(item => item.id === id);
    if (team) Object.assign(team, values, { updatedAt: new Date().toISOString() });
    audit("Edição", "funcionarios", { id, frota: values.name }, "Equipe personalizada atualizada");
  } else {
    const team = { id: `team-${Date.now()}`, ...values, members: [], createdAt: new Date().toISOString() };
    teams.push(team); state.selectedTeam = team.id;
    audit("Inclusão", "funcionarios", { id: team.id, frota: team.name }, "Nova equipe personalizada");
  }
  save(TEAMS_KEY, teams); $("#teamDialog").close(); toast("Equipe salva com sucesso."); render();
}

function deleteTeam(teamId) {
  const teams = stored(TEAMS_KEY, []); const team = teams.find(item => item.id === teamId); if (!team) return;
  if (!confirm(`Apagar apenas a lista “${team.name}”? Nenhum cadastro de funcionário será excluído.`)) return;
  const deletedTeams=stored(DELETED_TEAMS_KEY,[]); if(!deletedTeams.includes(teamId))deletedTeams.push(teamId); save(DELETED_TEAMS_KEY,deletedTeams); save(TEAMS_KEY, teams.filter(item => item.id !== teamId)); state.selectedTeam = null;
  audit("Exclusão", "funcionarios", { id: teamId, frota: team.name }, "Lista apagada; cadastros preservados"); toast("Lista apagada. Os funcionários continuam cadastrados."); render();
}

function addTeamMember(teamId) {
  const input = $("#teamEmployeeSearch"); const name = input?.value.trim(); if (!name) return toast("Digite o nome ou cadastro do funcionário.");
  const employees = state.data.modules.funcionarios || [];
  const term = slug(name);
  const exact = employees.filter(employee => slug(employee.nome) === term || slug(employee.cadastro) === term);
  const matches = exact.length ? exact : employees.filter(employee => slug(`${employee.nome} ${employee.cadastro}`).includes(term));
  if (!matches.length) return toast("Funcionário não encontrado na base.");
  if (matches.length > 1) return toast(`${matches.length} funcionários encontrados. Digite mais letras ou o cadastro.`);
  const teams = stored(TEAMS_KEY, []); const team = teams.find(item => item.id === teamId); if (!team) return;
  const employee = matches[0]; team.members ||= [];
  if (team.members.includes(employee.id)) return toast("Este funcionário já está nesta equipe.");
  const otherTeams = teams.filter(item => item.id !== teamId && (item.members || []).includes(employee.id));
  team.members.push(employee.id); team.updatedAt = new Date().toISOString(); save(TEAMS_KEY, teams);
  audit("Edição", "funcionarios", employee, `Adicionado à equipe ${team.name}`); toast(otherTeams.length ? `${employee.nome} adicionado. Atenção: já integra ${otherTeams.length} outra equipe.` : `${employee.nome} adicionado à equipe.`); render();
}

function duplicateTeam(teamId) {
  const teams = stored(TEAMS_KEY, []); const original = teams.find(item => item.id === teamId); if (!original) return;
  const copy = { ...original, id: `team-${Date.now()}`, name: `${original.name} · Cópia`, members: [...(original.members || [])], status: "Planejada", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  teams.push(copy); save(TEAMS_KEY, teams); state.selectedTeam = copy.id;
  audit("Inclusão", "funcionarios", { id: copy.id, frota: copy.name }, `Equipe duplicada de ${original.name}`); toast("Equipe duplicada como planejada."); render();
}

function exportTeam(teamId) {
  const team = stored(TEAMS_KEY, []).find(item => item.id === teamId); if (!team) return;
  const employees = new Map((state.data.modules.funcionarios || []).map(item => [item.id,item]));
  const rows = (team.members || []).map(id => employees.get(id)).filter(Boolean);
  const columns = ["cadastro","nome","cargo","local","area","situacao","admissao"];
  const csv = [[`Equipe: ${team.name}`],[`Local: ${team.location || ""}`],[`Responsável: ${team.leader || ""}`],[`Turno: ${team.shift || ""}`],[],columns.map(key=>LABELS[key]),...rows.map(row=>columns.map(key=>row[key]||""))].map(line=>line.map(value=>`"${String(value).replace(/"/g,'""')}"`).join(";")).join("\r\n");
  const blob = new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}); const link=document.createElement("a"); link.href=URL.createObjectURL(blob); link.download=`equipe-${slug(team.name).replace(/\s+/g,"-")}.csv`; link.click(); URL.revokeObjectURL(link.href); toast("Lista da equipe exportada.");
}

function removeTeamMember(teamId, employeeId) {
  const teams = stored(TEAMS_KEY, []); const team = teams.find(item => item.id === teamId); if (!team) return;
  const employee = findRecord("funcionarios", employeeId); team.members = (team.members || []).filter(id => id !== employeeId); team.updatedAt=new Date().toISOString(); save(TEAMS_KEY, teams);
  audit("Edição", "funcionarios", employee || {id:employeeId}, `Removido da equipe ${team.name}; cadastro preservado`); toast("Removido apenas desta lista. O cadastro foi preservado."); render();
}

function findRecord(module, id) { return (state.data.modules[module] || []).find(row => row.id === id); }
function openDetails(module, id) {
  const record = findRecord(module, id); if (!record) return;
  state.selected = { module, id };
  $("#detailTitle").textContent = `${MODULES[module].label} · ${record.frota || record.placa || "Registro"}`;
  $("#detailBody").innerHTML = `<div class="detail-grid">${Object.entries(record).filter(([key]) => !key.startsWith("_") && !["id", "statusNormalizado"].includes(key)).map(([key, value]) => `<div class="detail-item"><span>${LABELS[key] || key}</span><strong>${formatValue(value, key)}</strong></div>`).join("")}</div>`;
  $("#detailDialog").showModal();
}

function inputType(field, value) {
  if (/data|inicio|fim|previsao|vencimento|entrada|saida/i.test(field) && (/^\d{4}-\d{2}-\d{2}/.test(String(value)) || isBlank(value))) return "date";
  if (["ano", "dias", "grupo", "planejado", "realizado", "emManutencao", "diasPlanejados", "diasTrabalhados", "porcasFaltantes", "parafusosFaltantes"].includes(field)) return "number";
  return "text";
}

function openForm(module = state.route, id = null, preset = null) {
  const config = MODULES[module];
  const original = id ? findRecord(module, id) : (preset ? { ...preset } : {});
  if (!config || !config.columns) return;
  state.selected = { module, id };
  const extraMaintenance = MAINTENANCE_MODULES.includes(module) ? ["previsaoEntrega"] : [];
  const fields = [...new Set([...config.columns, ...extraMaintenance, ...Object.keys(original).filter(key => !key.startsWith("_") && !["id", "statusNormalizado", ...(module === "caminhoesInfo" ? ["tacografo", "dataAfericao", "vencimento"] : [])].includes(key))])];
  $("#dialogEyebrow").textContent = config.label;
  $("#dialogTitle").textContent = id ? "Editar registro" : "Novo registro";
  $("#deleteButton").classList.toggle("hidden", !id);
  $("#formFields").innerHTML = `<div class="form-grid">${fields.map(field => {
    const value = original[field] ?? "";
    const isLong = /pendencia|observacao|considera|descricao/i.test(field);
    if (module === "funcionarios" && field === "local") {
      const locations = [...new Set((state.data.modules.funcionarios || []).map(row => row.local).filter(Boolean))].sort();
      return `<div class="form-field"><label for="field-${field}">${LABELS[field]}</label><input id="field-${field}" name="${field}" list="employee-location-options" value="${escapeHtml(value)}" placeholder="Selecione ou digite um novo local"><datalist id="employee-location-options">${locations.map(local=>`<option value="${escapeHtml(local)}"></option>`).join("")}</datalist></div>`;
    }
    if (field === "frota" && state.data.modules.frotasBusca?.length) {
      const fleets = state.data.modules.frotasBusca; return `<div class="form-field"><label for="field-${field}">${LABELS[field]}</label><input id="field-${field}" name="${field}" list="fleet-options" value="${escapeHtml(value)}" required placeholder="Pesquise a frota na Busca Frota"><datalist id="fleet-options">${fleets.map(item=>`<option value="${escapeHtml(item.frota)}">${escapeHtml(`${item.equipamento} · ${item.placa||item.chassi||'sem identificação'}`)}</option>`).join("")}</datalist><small class="field-help">Frota vinculada à base Busca Frota.</small></div>`;
    }
    if (field === "equipamento" && state.data.modules.frotasBusca?.length) {
      const equipment = [...new Map(state.data.modules.frotasBusca.map(item => [`${item.equipamento}|${item.modelo}`, item])).values()]; return `<div class="form-field"><label for="field-${field}">${LABELS[field]}</label><input id="field-${field}" name="${field}" list="equipment-options" value="${escapeHtml(value)}" placeholder="Pesquise o equipamento na Busca Frota"><datalist id="equipment-options">${equipment.map(item=>`<option value="${escapeHtml(item.equipamento)}">${escapeHtml(`${item.modelo||''} · Frota ${item.frota}`)}</option>`).join("")}</datalist><small class="field-help">Equipamento vinculado à base Busca Frota.</small></div>`;
    }
    if (field === "modelo" && state.data.modules.frotasBusca?.length) {
      const models = [...new Set(state.data.modules.frotasBusca.map(item => item.modelo).filter(Boolean))].sort(); return `<div class="form-field"><label for="field-${field}">${LABELS[field]}</label><input id="field-${field}" name="${field}" list="model-options" value="${escapeHtml(value)}" placeholder="Pesquise o modelo na Busca Frota"><datalist id="model-options">${models.map(model=>`<option value="${escapeHtml(model)}"></option>`).join("")}</datalist></div>`;
    }
    if (module === "radios" && field === "possuiRadio") { const current = value || "Não"; return `<div class="form-field"><label for="field-${field}">${LABELS[field]}</label><select id="field-${field}" name="${field}">${["Não", "Sim"].map(v => `<option value="${v}" ${slug(v) === slug(current) ? "selected" : ""}>${v}</option>`).join("")}</select></div>`; }
    if (module === "funcionarios" && field === "situacao") return `<div class="form-field"><label for="field-${field}">${LABELS[field]}</label><select id="field-${field}" name="${field}">${[value,"Ativo","Férias","Afastado","Inativo"].filter((v,i,a)=>v&&a.indexOf(v)===i).map(v=>`<option ${v===value?"selected":""}>${escapeHtml(v)}</option>`).join("")}</select></div>`;
    if (field === "status") return `<div class="form-field"><label for="field-${field}">${LABELS[field]}</label><select id="field-${field}" name="${field}">${[value, "FEITO", "FEITO (C/ Pend)", "EM ANDAMENTO", "PENDENTE", "AG. MANUTENÇÃO"].filter((v, i, a) => v && a.indexOf(v) === i).map(v => `<option ${v === value ? "selected" : ""}>${escapeHtml(v)}</option>`).join("")}</select></div>`;
    const checklistAttr = CHECKLIST_SUGGESTION_FIELDS.has(field) ? ` list="checklist-status-options"` : "";
    return `<div class="form-field ${isLong ? "wide" : ""}"><label for="field-${field}">${LABELS[field] || field}</label>${isLong ? `<textarea id="field-${field}" name="${field}">${escapeHtml(value)}</textarea>` : `<input id="field-${field}" name="${field}" type="${inputType(field, value)}"${checklistAttr} value="${escapeHtml(String(value).slice(0, 10) === String(value) || inputType(field, value) !== "date" ? value : String(value).slice(0, 10))}">`}</div>`;
  }).join("")}</div><datalist id="checklist-status-options"><option value="REALIZADO"></option><option value="OK"></option><option value="SIM"></option><option value="EM ANDAMENTO"></option><option value="PENDENTE"></option><option value="NÃO"></option><option value="DANIFICADO"></option></datalist>`;
  $("#recordDialog").showModal();
}

function persistForm(event) {
  event.preventDefault();
  const { module, id } = state.selected;
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  if ("status" in values) values.statusNormalizado = normalizeStatus(values);
  if (id) {
    const record=findRecord(module,id); const changes=Object.entries(values).filter(([field,next])=>String(record?.[field]??"")!==String(next??"")).map(([field,next])=>({field,before:String(record?.[field]??""),after:String(next??"")}));
    const patches = stored(PATCH_KEY, {}); patches[id] = { ...(patches[id] || {}), ...values }; save(PATCH_KEY, patches);
    const additions = stored(NEW_KEY, {}); const addedRow = (additions[module] || []).find(item => item.id === id);
    if (addedRow) { Object.assign(addedRow, values, { updatedAt: new Date().toISOString() }); save(NEW_KEY, additions); }
    Object.assign(record, values); audit("Edição", module, record, changes.length?`Campos alterados: ${changes.map(change=>LABELS[change.field]||change.field).join(", ")}`:"Nenhum campo alterado", changes); toast("Registro atualizado com sucesso.");
  } else {
    const additions = stored(NEW_KEY, {}); const record = { ...values, id: `${module}-novo-${Date.now()}`, _sourceRow: "Novo" };
    (additions[module] ||= []).push(record); save(NEW_KEY, additions); state.data.modules[module].push(record); audit("Inclusão", module, record, `Cadastro criado com ${Object.keys(values).filter(field=>values[field]).length} campos preenchidos`, Object.entries(values).filter(([,value])=>value).map(([field,value])=>({field,before:"",after:String(value)}))); toast("Novo registro adicionado.");
  }
  $("#recordDialog").close(); render();
}

function deleteSelected() {
  const { module, id } = state.selected;
  if (!id || !confirm("Excluir este registro do sistema? A linha original continuará disponível na consulta da planilha.")) return;
  const removedRecord = findRecord(module, id);
  const deleted = stored(DELETE_KEY, []); if (!deleted.includes(id)) deleted.push(id); save(DELETE_KEY, deleted);
  state.data.modules[module] = state.data.modules[module].filter(row => row.id !== id);
  audit("Exclusão", module, removedRecord || { id }, "Registro removido da visão operacional");
  $("#recordDialog").close(); toast("Registro excluído do sistema."); render();
}

function csvValue(value) { return `"${String(value ?? "").replace(/"/g, '""')}"`; }
function exportCsv(module) {
  if (module === "curvaS") {
    const columns = ["frota", "moduleLabel", "atividade", "status", "previsaoEntrega", "inicio", "fim", "diasPlan", "localizacao", "pendencias"];
    const labels = { frota: "Frota", moduleLabel: "Página de origem", atividade: "Atividade (Power BI)", status: "Situação", previsaoEntrega: "Previsão de entrega", inicio: "Início", fim: "Fim", diasPlan: "Dias planejados", localizacao: "Localização", pendencias: "Pendências" };
    const rows = curvaSRows();
    const csv = "\ufeff" + [columns.map(column => csvValue(labels[column])).join(";"), ...rows.map(row => columns.map(column => csvValue(row[column])).join(";"))].join("\r\n");
    download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `curva-s-previsoes-${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }
  if (module === "radios" && state.radioTab === "estoque") {
    const columns = ["item", "tipo", "modelo", "quantidade", "emManutencao", "quebradoAguardando", "minimo", "observacao"];
    const labels = { item: "Item", tipo: "Tipo", modelo: "Modelo", quantidade: "Disponível", emManutencao: "Em manutenção", quebradoAguardando: "Quebrado / aguardando aprovação", minimo: "Estoque mínimo", observacao: "Observação" };
    const rows = stored(RADIO_STOCK_KEY, []);
    const csv = "\ufeff" + [columns.map(column => csvValue(labels[column])).join(";"), ...rows.map(row => columns.map(column => csvValue(row[column])).join(";"))].join("\r\n");
    download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `estoque-radios-${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }
  if (module === "radios" && state.radioTab === "instalacoes") {
    const columns = ["frota", "descricao", "setor", "itemName", "tipo", "modelo", "identificador", "quantidade", "situacao", "installedAt", "returnedAt", "returnStatus", "observacao"];
    const labels = { frota: "Frota", descricao: "Descrição", setor: "Setor", itemName: "Item", tipo: "Tipo", modelo: "Modelo", identificador: "Identificador", quantidade: "Quantidade", situacao: "Situação", installedAt: "Instalado em", returnedAt: "Retirado em", returnStatus: "Situação devolução", observacao: "Observação" };
    const rows = stored(RADIO_INSTALLATIONS_KEY, []);
    const csv = "\ufeff" + [columns.map(column => csvValue(labels[column])).join(";"), ...rows.map(row => columns.map(column => csvValue(row[column])).join(";"))].join("\r\n");
    download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `instalacoes-radios-${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }
  if (module === "axiagro" && state.axiagroTab === "pedidos") {
    const columns=["requestNumber","equipmentName","model","quantity","requester","requestedAt","supplier","orderNumber","expectedDate","status","notes"];
    const rows=stored(AXIAGRO_PURCHASE_ORDERS_KEY,[]);
    const labels={requestNumber:"Número interno",equipmentName:"Equipamento",model:"Modelo",quantity:"Quantidade",requester:"Solicitante",requestedAt:"Data do pedido",supplier:"Fornecedor",orderNumber:"Número OC",expectedDate:"Previsão de chegada",status:"Andamento",notes:"Observações"};
    const csv="\ufeff"+[columns.map(column=>csvValue(labels[column])).join(";"),...rows.map(row=>columns.map(column=>csvValue(row[column])).join(";"))].join("\r\n");
    download(new Blob([csv],{type:"text/csv;charset=utf-8"}),`pedidos-axiagro-${new Date().toISOString().slice(0,10)}.csv`);return;
  }
  if (module === "axiagro" && state.axiagroTab === "baterias") {
    const columns = ["front", "vivencia", "application", "number", "brand", "capacity", "voltage", "cca", "reserve", "type", "weight", "status", "notes"];
    const labels = { front: "Frente", vivencia: "Vivência", application: "Aplicação", number: "Nº", brand: "Marca / Modelo", capacity: "Capacidade", voltage: "Tensão", cca: "CCA / Corrente", reserve: "Reserva / RC", type: "Tipo", weight: "Peso", status: "Situação", notes: "Observação" };
    const rows = stored(AXIAGRO_BATTERIES_KEY, []);
    const csv = "\ufeff" + [columns.map(c => csvValue(labels[c])).join(";"), ...rows.map(r => columns.map(c => csvValue(r[c])).join(";"))].join("\r\n");
    download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `baterias-vivencias-axiagro-${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }
  if (module === "axiagro" && state.axiagroTab === "planejamento") {
    const demand = computeAxiagroPlanDemand(state.data.modules.axiagroEstoque || [], state.axiagroPlanOp);
    const headers = ["Equipamento", "Modelo", "Plantio", "Soja", "Safra", "Nonino", "Total previsto", "Estoque atual", "Em pedido aberto", "Faltando p/ comprar"];
    const csv = "\ufeff" + [
      headers.map(csvValue).join(";"),
      ...demand.map(r => [r.stock.equipamento, r.stock.modelo || "", r.byOp.Plantio, r.byOp.Soja, r.byOp.Safra, r.byOp.Nonino, r.totalPlanned, r.available, r.inOpenOrders, r.toBuy].map(csvValue).join(";"))
    ].join("\r\n");
    download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `planejamento-axiagro-compras-${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }
  if (module === "axiagro" && state.axiagroTab === "estoque" && state.axiagroPhoneStockId) {
    const rows = axiagroPhonesForStock(state.axiagroPhoneStockId);
    const columns = ["mac", "patrimonio", "modelo", "status", "frota", "defeito", "observacao", "updatedAt"];
    const labels = { mac: "MAC", patrimonio: "Identificação / Patrimônio", modelo: "Modelo", status: "Situação", frota: "Frota", defeito: "Defeito", observacao: "Observação", updatedAt: "Atualizado em" };
    const csv = "\ufeff" + [columns.map(column => csvValue(labels[column])).join(";"), ...rows.map(row => columns.map(column => csvValue(row[column])).join(";"))].join("\r\n");
    download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `celulares-axiagro-macs-${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }
  if (module === "axiagro") module = state.axiagroTab === "controle" ? "axiagroControle" : "axiagroEstoque";
  const config = MODULES[module]; if (!config?.columns) return;
  const rows = module==="gpsMonitoramento" ? stored(GPS_EQUIPMENT_KEY,[]) : filteredRows(module); const columns = config.columns;
  const csv = "\ufeff" + [columns.map(column => csvValue(LABELS[column] || column)).join(";"), ...rows.map(row => columns.map(column => csvValue(row[column])).join(";"))].join("\r\n");
  download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `${module}-${new Date().toISOString().slice(0, 10)}.csv`);
}
function download(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
let pendingBackupImport = null;
function isPlainObject(value) { return Boolean(value) && typeof value === "object" && !Array.isArray(value); }
function normalizeBackupPayload(raw) {
  if (!isPlainObject(raw)) return null;
  const recognized = ["patches", "additions", "deleted", "deletedTeams", "deletedRadioStock", "deletedAxiagroPhones", "deletedAxiagroPlanning", "deletedAxiagroBatteries", "deletedGpsEquipment", "deletedGpsFleets", "teams", "axiagroInstallations", "installations", "axiagroPurchaseOrders", "purchaseOrders", "axiagroPhones", "axiagroPlanning", "axiagroBatteries", "gpsEquipment", "gpsFleets", "gpsInstallations", "radioStock", "radioInstallations", "audit"];
  if (!recognized.some(key => key in raw)) return null;
  const patches = isPlainObject(raw.patches) ? raw.patches : {};
  const additions = {};
  if (isPlainObject(raw.additions)) {
    Object.entries(raw.additions).forEach(([module, items]) => {
      if (Array.isArray(items)) additions[module] = items.filter(item => isPlainObject(item) && item.id);
    });
  }
  const asList = value => Array.isArray(value) ? value : [];
  const asObjects = value => asList(value).filter(item => isPlainObject(item) && item.id);
  const asIds = value => [...new Set(asList(value).filter(id => typeof id === "string" && id.trim()))];
  return {
    version: raw.version || 1,
    generatedAt: raw.generatedAt || "",
    patches,
    additions,
    deleted: asIds(raw.deleted),
    deletedTeams: asIds(raw.deletedTeams),
    deletedRadioStock: asIds(raw.deletedRadioStock),
    deletedAxiagroPhones: asIds(raw.deletedAxiagroPhones),
    deletedAxiagroPlanning: asIds(raw.deletedAxiagroPlanning),
    deletedAxiagroBatteries: asIds(raw.deletedAxiagroBatteries),
    deletedGpsEquipment: asIds(raw.deletedGpsEquipment),
    deletedGpsFleets: asIds(raw.deletedGpsFleets),
    teams: asObjects(raw.teams),
    axiagroInstallations: asObjects(raw.axiagroInstallations ?? raw.installations),
    axiagroPurchaseOrders: asObjects(raw.axiagroPurchaseOrders ?? raw.purchaseOrders),
    axiagroPhones: asObjects(raw.axiagroPhones),
    axiagroPlanning: asObjects(raw.axiagroPlanning),
    axiagroBatteries: asObjects(raw.axiagroBatteries),
    gpsEquipment: asObjects(raw.gpsEquipment),
    gpsFleets: asObjects(raw.gpsFleets),
    gpsInstallations: asObjects(raw.gpsInstallations),
    radioStock: asObjects(raw.radioStock),
    radioInstallations: asObjects(raw.radioInstallations),
    audit: asObjects(raw.audit)
  };
}
function stampImportedPatches(patches, now) {
  const stamped = {};
  Object.entries(patches || {}).forEach(([id, patch]) => {
    if (!isPlainObject(patch)) return;
    const next = { ...patch };
    const times = { ...(isPlainObject(patch._syncFieldAt) ? patch._syncFieldAt : {}) };
    Object.keys(next).filter(field => field !== "_syncFieldAt").forEach(field => { times[field] = now; });
    next._syncFieldAt = times;
    stamped[id] = next;
  });
  return stamped;
}
function mergeBackupById(current = [], incoming = [], deleted = new Set(), stampAt = "") {
  const result = new Map((current || []).filter(item => item?.id && !deleted.has(item.id)).map(item => [item.id, item]));
  (incoming || []).forEach(item => {
    if (!item?.id || deleted.has(item.id)) return;
    const previous = result.get(item.id);
    const stamped = stampAt ? { ...item, updatedAt: stampAt } : item;
    result.set(item.id, previous ? { ...previous, ...stamped } : stamped);
  });
  return [...result.values()];
}
function backup() {
  const payload = { version: 10, generatedAt: new Date().toISOString(), source: state.data.meta, patches: stored(PATCH_KEY, {}), additions: stored(NEW_KEY, {}), deleted: stored(DELETE_KEY, []), deletedTeams: stored(DELETED_TEAMS_KEY, []), deletedRadioStock: stored(DELETED_RADIO_STOCK_KEY, []), deletedAxiagroPhones: stored(DELETED_AXIAGRO_PHONES_KEY, []), deletedAxiagroPlanning: stored(DELETED_AXIAGRO_PLANNING_KEY, []), deletedAxiagroBatteries: stored(DELETED_AXIAGRO_BATTERIES_KEY, []), deletedGpsEquipment: stored(DELETED_GPS_EQUIPMENT_KEY, []), deletedGpsFleets: stored(DELETED_GPS_FLEETS_KEY, []), teams: stored(TEAMS_KEY, []), axiagroInstallations: stored(AXIAGRO_INSTALLATIONS_KEY, []), axiagroPurchaseOrders: stored(AXIAGRO_PURCHASE_ORDERS_KEY, []), axiagroPhones: stored(AXIAGRO_PHONES_KEY, []), axiagroPlanning: stored(AXIAGRO_PLANNING_KEY, []), axiagroBatteries: stored(AXIAGRO_BATTERIES_KEY, []), gpsEquipment: stored(GPS_EQUIPMENT_KEY, []), gpsFleets: stored(GPS_FLEETS_KEY, []), gpsInstallations: stored(GPS_INSTALLATIONS_KEY, []), radioStock: stored(RADIO_STOCK_KEY, []), radioInstallations: stored(RADIO_INSTALLATIONS_KEY, []), audit: stored(AUDIT_KEY, []) };
  download(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), `backup-entressafra-${new Date().toISOString().slice(0, 10)}.json`); toast("Backup dos dados gerado.");
}
function openBackupImport() {
  const input = $("#backupFileInput");
  if (!input) return;
  input.value = "";
  input.click();
}
async function handleBackupFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    const data = normalizeBackupPayload(raw);
    if (!data) { toast("Arquivo inválido. Selecione um backup JSON gerado pelo EntreSafra.", 4500); return; }
    pendingBackupImport = { fileName: file.name, data };
    const additionsCount = Object.values(data.additions).reduce((sum, rows) => sum + rows.length, 0);
    const patchCount = Object.keys(data.patches).length;
    const generated = data.generatedAt && !Number.isNaN(Date.parse(data.generatedAt)) ? new Date(data.generatedAt).toLocaleString("pt-BR") : "data não informada";
    $("#importBackupMeta").textContent = `Arquivo: ${file.name} · Gerado em ${generated}`;
    $("#importBackupSummary").innerHTML = [
      ["Registros editados", patchCount],
      ["Novos cadastros", additionsCount],
      ["Equipes", data.teams.length],
      ["Instalações AXIAGRO", data.axiagroInstallations.length],
      ["Celulares AXIAGRO (MACs)", data.axiagroPhones.length],
      ["Planejamento AXIAGRO", data.axiagroPlanning.length],
      ["Baterias Vivências AXIAGRO", data.axiagroBatteries.length],
      ["Pedidos AXIAGRO", data.axiagroPurchaseOrders.length],
      ["Equipamentos / frotas GPS", `${data.gpsEquipment.length} / ${data.gpsFleets.length}`],
      ["Estoque / inst. rádios", `${data.radioStock.length} / ${data.radioInstallations.length}`],
      ["Exclusões registradas", data.deleted.length + data.deletedTeams.length + data.deletedRadioStock.length + data.deletedAxiagroPhones.length + data.deletedAxiagroPlanning.length + data.deletedAxiagroBatteries.length + data.deletedGpsEquipment.length + data.deletedGpsFleets.length],
      ["Eventos no histórico", data.audit.length]
    ].map(([label, count]) => `<div class="backup-stat"><span>${label}</span><strong>${count}</strong></div>`).join("");
    const mergeRadio = $("#importBackupForm input[name='importMode'][value='merge']");
    if (mergeRadio) mergeRadio.checked = true;
    $("#importBackupError").textContent = "";
    $("#importBackupDialog").showModal();
  } catch {
    toast("Não foi possível ler o arquivo. Verifique se é um JSON de backup válido.", 4500);
  } finally {
    event.target.value = "";
  }
}
async function confirmBackupImport(event) {
  event.preventDefault();
  if (!pendingBackupImport) return;
  const mode = new FormData(event.currentTarget).get("importMode") || "merge";
  const button = $("#confirmImportBackupButton");
  const errorEl = $("#importBackupError");
  errorEl.textContent = "";
  if (button) { button.disabled = true; button.textContent = "Restaurando..."; }
  try {
    const { fileName, data } = pendingBackupImport;
    const now = new Date().toISOString();
    const stampedIncomingPatches = stampImportedPatches(data.patches, now);
    let nextPatches, nextAdditions, nextDeleted, nextDeletedTeams, nextDeletedRadioStock, nextDeletedAxiagroPhones, nextDeletedAxiagroPlanning, nextDeletedAxiagroBatteries, nextDeletedGpsEquipment, nextDeletedGpsFleets, nextTeams, nextInstallations, nextPurchaseOrders, nextAxiagroPhones, nextAxiagroPlanning, nextAxiagroBatteries, nextGps, nextGpsFleets, nextGpsInstallations, nextRadioStock, nextRadioInstallations, nextAudit;
    if (mode === "replace") {
      nextDeleted = [...data.deleted];
      nextDeletedTeams = [...data.deletedTeams];
      nextDeletedRadioStock = [...data.deletedRadioStock];
      nextDeletedAxiagroPhones = [...data.deletedAxiagroPhones];
      nextDeletedAxiagroPlanning = [...data.deletedAxiagroPlanning];
      nextDeletedAxiagroBatteries = [...data.deletedAxiagroBatteries];
      nextDeletedGpsEquipment = [...data.deletedGpsEquipment];
      nextDeletedGpsFleets = [...data.deletedGpsFleets];
      const deletedSet = new Set(nextDeleted);
      const deletedTeamsSet = new Set(nextDeletedTeams);
      const deletedRadioStockSet = new Set(nextDeletedRadioStock);
      const deletedAxiagroPhonesSet = new Set(nextDeletedAxiagroPhones);
      const deletedAxiagroPlanningSet = new Set(nextDeletedAxiagroPlanning);
      const deletedAxiagroBatteriesSet = new Set(nextDeletedAxiagroBatteries);
      const deletedGpsSet = new Set(nextDeletedGpsEquipment);
      const deletedGpsFleetsSet = new Set(nextDeletedGpsFleets);
      nextPatches = stampedIncomingPatches;
      nextAdditions = Object.fromEntries(Object.entries(data.additions).map(([module, rows]) => [module, rows.filter(item => !deletedSet.has(item.id)).map(item => ({ ...item, updatedAt: now }))]));
      nextTeams = data.teams.filter(item => !deletedTeamsSet.has(item.id)).map(item => ({ ...item, updatedAt: now }));
      nextInstallations = data.axiagroInstallations.map(item => ({ ...item, updatedAt: now }));
      nextPurchaseOrders = data.axiagroPurchaseOrders.map(item => ({ ...item, updatedAt: now }));
      nextAxiagroPhones = data.axiagroPhones.filter(item => !deletedAxiagroPhonesSet.has(item.id)).map(item => ({ ...item, updatedAt: now }));
      nextAxiagroPlanning = data.axiagroPlanning.filter(item => !deletedAxiagroPlanningSet.has(item.id)).map(item => ({ ...item, updatedAt: now }));
      nextAxiagroBatteries = data.axiagroBatteries.filter(item => !deletedAxiagroBatteriesSet.has(item.id)).map(item => ({ ...item, updatedAt: now }));
      nextGps = data.gpsEquipment.filter(item => !deletedGpsSet.has(item.id)).map(item => ({ ...item, updatedAt: now }));
      nextGpsFleets = data.gpsFleets.filter(item => !deletedGpsFleetsSet.has(item.id)).map(item => ({ ...item, updatedAt: now }));
      nextGpsInstallations = data.gpsInstallations.map(item => ({ ...item, updatedAt: now }));
      nextRadioStock = data.radioStock.filter(item => !deletedRadioStockSet.has(item.id)).map(item => ({ ...item, updatedAt: now }));
      nextRadioInstallations = data.radioInstallations.map(item => ({ ...item, updatedAt: now }));
      nextAudit = [...data.audit];
    } else {
      nextDeleted = [...new Set([...stored(DELETE_KEY, []), ...data.deleted])];
      nextDeletedTeams = [...new Set([...stored(DELETED_TEAMS_KEY, []), ...data.deletedTeams])];
      nextDeletedRadioStock = [...new Set([...stored(DELETED_RADIO_STOCK_KEY, []), ...data.deletedRadioStock])];
      nextDeletedAxiagroPhones = [...new Set([...stored(DELETED_AXIAGRO_PHONES_KEY, []), ...data.deletedAxiagroPhones])];
      nextDeletedAxiagroPlanning = [...new Set([...stored(DELETED_AXIAGRO_PLANNING_KEY, []), ...data.deletedAxiagroPlanning])];
      nextDeletedAxiagroBatteries = [...new Set([...stored(DELETED_AXIAGRO_BATTERIES_KEY, []), ...data.deletedAxiagroBatteries])];
      nextDeletedGpsEquipment = [...new Set([...stored(DELETED_GPS_EQUIPMENT_KEY, []), ...data.deletedGpsEquipment])];
      nextDeletedGpsFleets = [...new Set([...stored(DELETED_GPS_FLEETS_KEY, []), ...data.deletedGpsFleets])];
      const deletedSet = new Set(nextDeleted);
      const deletedTeamsSet = new Set(nextDeletedTeams);
      const deletedRadioStockSet = new Set(nextDeletedRadioStock);
      const deletedAxiagroPhonesSet = new Set(nextDeletedAxiagroPhones);
      const deletedAxiagroPlanningSet = new Set(nextDeletedAxiagroPlanning);
      const deletedAxiagroBatteriesSet = new Set(nextDeletedAxiagroBatteries);
      const deletedGpsSet = new Set(nextDeletedGpsEquipment);
      const deletedGpsFleetsSet = new Set(nextDeletedGpsFleets);
      const currentPatches = stored(PATCH_KEY, {});
      nextPatches = { ...currentPatches };
      Object.entries(stampedIncomingPatches).forEach(([id, patch]) => {
        const previous = isPlainObject(nextPatches[id]) ? nextPatches[id] : {};
        nextPatches[id] = { ...previous, ...patch, _syncFieldAt: { ...(previous._syncFieldAt || {}), ...(patch._syncFieldAt || {}) } };
      });
      const currentAdditions = stored(NEW_KEY, {});
      const allModules = [...new Set([...Object.keys(currentAdditions), ...Object.keys(data.additions)])];
      nextAdditions = Object.fromEntries(allModules.map(module => [module, mergeBackupById(currentAdditions[module], data.additions[module], deletedSet, now)]));
      nextTeams = mergeBackupById(stored(TEAMS_KEY, []), data.teams, deletedTeamsSet, now);
      nextInstallations = mergeBackupById(stored(AXIAGRO_INSTALLATIONS_KEY, []), data.axiagroInstallations, new Set(), now);
      nextPurchaseOrders = mergeBackupById(stored(AXIAGRO_PURCHASE_ORDERS_KEY, []), data.axiagroPurchaseOrders, new Set(), now);
      nextAxiagroPhones = mergeBackupById(stored(AXIAGRO_PHONES_KEY, []), data.axiagroPhones, deletedAxiagroPhonesSet, now);
      nextAxiagroPlanning = mergeBackupById(stored(AXIAGRO_PLANNING_KEY, []), data.axiagroPlanning, deletedAxiagroPlanningSet, now);
      nextAxiagroBatteries = mergeBackupById(stored(AXIAGRO_BATTERIES_KEY, []), data.axiagroBatteries, deletedAxiagroBatteriesSet, now);
      nextGps = mergeBackupById(stored(GPS_EQUIPMENT_KEY, []), data.gpsEquipment, deletedGpsSet, now);
      nextGpsFleets = mergeBackupById(stored(GPS_FLEETS_KEY, []), data.gpsFleets, deletedGpsFleetsSet, now);
      nextGpsInstallations = mergeBackupById(stored(GPS_INSTALLATIONS_KEY, []), data.gpsInstallations, new Set(), now);
      nextRadioStock = mergeBackupById(stored(RADIO_STOCK_KEY, []), data.radioStock, deletedRadioStockSet, now);
      nextRadioInstallations = mergeBackupById(stored(RADIO_INSTALLATIONS_KEY, []), data.radioInstallations, new Set(), now);
      nextAudit = mergeBackupById(stored(AUDIT_KEY, []), data.audit);
    }
    const user = window.FirebaseSync?.user;
    nextAudit.unshift({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, entityId: "backup-import", action: "Inclusão", module: "activity", record: fileName, details: `Backup importado (${mode === "replace" ? "substituição total" : "mesclagem"})`, changes: [], user: user?.email || "Usuário autenticado", userId: user?.uid || "", at: now });
    nextAudit = nextAudit.sort((a, b) => (Date.parse(b.at || b.createdAt || "") || 0) - (Date.parse(a.at || a.createdAt || "") || 0)).slice(0, 300);

    localStorage.setItem(PATCH_KEY, JSON.stringify(nextPatches));
    localStorage.setItem(NEW_KEY, JSON.stringify(nextAdditions));
    localStorage.setItem(DELETE_KEY, JSON.stringify(nextDeleted));
    localStorage.setItem(DELETED_TEAMS_KEY, JSON.stringify(nextDeletedTeams));
    localStorage.setItem(DELETED_RADIO_STOCK_KEY, JSON.stringify(nextDeletedRadioStock));
    localStorage.setItem(DELETED_AXIAGRO_PHONES_KEY, JSON.stringify(nextDeletedAxiagroPhones));
    localStorage.setItem(DELETED_AXIAGRO_PLANNING_KEY, JSON.stringify(nextDeletedAxiagroPlanning));
    localStorage.setItem(DELETED_AXIAGRO_BATTERIES_KEY, JSON.stringify(nextDeletedAxiagroBatteries));
    localStorage.setItem(DELETED_GPS_EQUIPMENT_KEY, JSON.stringify(nextDeletedGpsEquipment));
    localStorage.setItem(DELETED_GPS_FLEETS_KEY, JSON.stringify(nextDeletedGpsFleets));
    localStorage.setItem(TEAMS_KEY, JSON.stringify(nextTeams));
    localStorage.setItem(AXIAGRO_INSTALLATIONS_KEY, JSON.stringify(nextInstallations));
    localStorage.setItem(AXIAGRO_PURCHASE_ORDERS_KEY, JSON.stringify(nextPurchaseOrders));
    localStorage.setItem(AXIAGRO_PHONES_KEY, JSON.stringify(nextAxiagroPhones));
    localStorage.setItem(AXIAGRO_PLANNING_KEY, JSON.stringify(nextAxiagroPlanning));
    localStorage.setItem(AXIAGRO_BATTERIES_KEY, JSON.stringify(nextAxiagroBatteries));
    localStorage.setItem(GPS_EQUIPMENT_KEY, JSON.stringify(nextGps));
    localStorage.setItem(GPS_FLEETS_KEY, JSON.stringify(nextGpsFleets));
    localStorage.setItem(GPS_INSTALLATIONS_KEY, JSON.stringify(nextGpsInstallations));
    localStorage.setItem(RADIO_STOCK_KEY, JSON.stringify(nextRadioStock));
    localStorage.setItem(RADIO_INSTALLATIONS_KEY, JSON.stringify(nextRadioInstallations));
    localStorage.setItem(AUDIT_KEY, JSON.stringify(nextAudit));

    const synced = await Promise.race([
      window.FirebaseSync?.pushNow?.({ replaceRemote: mode === "replace" }) || Promise.resolve(false),
      new Promise(resolve => setTimeout(() => resolve(false), 6000))
    ]);
    pendingBackupImport = null;
    $("#importBackupDialog").close();
    toast(synced ? "Backup restaurado e sincronizado com o Firebase." : "Backup restaurado localmente. Sincronização pendente com o Firebase.", 4000);
    setTimeout(() => location.reload(), 400);
  } catch (error) {
    errorEl.textContent = `Não foi possível restaurar o backup: ${error.message || "erro inesperado"}`;
  } finally {
    if (button) { button.disabled = false; button.textContent = "Restaurar backup"; }
  }
}
function toast(message, duration = 3000) { const el = document.createElement("div"); el.className = "toast"; el.textContent = message; $("#toastRegion").append(el); setTimeout(() => el.remove(), duration); }

function bindGlobalEvents() {
  $("#mainNav").addEventListener("click", event => { const button = event.target.closest("[data-route]"); if (button) navigate(button.dataset.route); });
  $("#menuButton").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#newRecordButton").addEventListener("click", () => openForm());
  $("#themeButton").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next; localStorage.setItem("entressafra-theme", next); toast(`Tema ${next === "dark" ? "escuro" : "claro"} ativado.`);
  });
  $("#notificationButton").addEventListener("click", () => {
    const popover=$("#notificationPopover"); const opening=popover.classList.contains("hidden"); popover.classList.toggle("hidden",!opening); $("#notificationButton").setAttribute("aria-expanded",String(opening));
    if (opening) renderNotificationCenter();
  });
  $("#notificationPopover").addEventListener("click", event => {
    const deleteBtn = event.target.closest("[data-notification-delete]");
    if (deleteBtn) { event.stopPropagation(); deleteNotificationEntry(deleteBtn.dataset.notificationDelete); return; }
    const tabBtn = event.target.closest("[data-notification-tab]");
    if (tabBtn) { state.notificationTab = tabBtn.dataset.notificationTab; renderNotificationCenter(); return; }
    if (event.target.closest("[data-toggle-desktop-notifications]")) { toggleDesktopNotifications(); return; }
    if (event.target.closest("[data-notifications-read-all]")) { markAllNotificationsRead(); return; }
    if (event.target.closest("[data-notifications-clear-all]")) { clearAllNotifications(); return; }
    if (event.target.closest("[data-notifications-history]")) { $("#notificationPopover").classList.add("hidden"); $("#notificationButton").setAttribute("aria-expanded", "false"); navigate("activity"); return; }
    const itemButton = event.target.closest("[data-notification-id]");
    if (!itemButton) return;
    const item = allNotifications().find(entry => String(entry.id) === itemButton.dataset.notificationId);
    openNotificationTarget(item);
  });
  document.addEventListener("click",event=>{if(!event.target.closest("#notificationWrap")){ $("#notificationPopover").classList.add("hidden");$("#notificationButton").setAttribute("aria-expanded","false"); }});
  window.addEventListener("storage",event=>{if(event.key===AUDIT_KEY||event.key?.includes("notifications-seen"))renderNotificationCenter();});
  $("#recordForm").addEventListener("submit", persistForm);
  $("#teamForm").addEventListener("submit", saveTeam);
  $("#installationForm").addEventListener("submit", saveInstallation);
  $("#deleteInstallationButton")?.addEventListener("click", () => deleteInstallation($("#installationForm").dataset.installationId));
  $("#purchaseOrderForm").addEventListener("submit", savePurchaseOrder);
  $("#gpsEquipmentForm").addEventListener("submit", saveGpsEquipment);
  $("#gpsEquipmentStatus")?.addEventListener("change", updateGpsEquipmentDialogFields);
  $("#deleteGpsEquipmentButton")?.addEventListener("click", () => deleteGpsEquipment($("#gpsEquipmentForm").dataset.gpsId));
  $("#gpsFleetForm")?.addEventListener("submit", saveGpsFleet);
  $("#deleteGpsFleetButton")?.addEventListener("click", () => deleteGpsFleet($("#gpsFleetForm").dataset.fleetId));
  $("#gpsFleetCode")?.addEventListener("change", autofillGpsFleetDetails);
  $("#gpsFleetCode")?.addEventListener("blur", autofillGpsFleetDetails);
  $("#gpsInstallForm")?.addEventListener("submit", saveGpsInstall);
  $("#gpsInstallFleet")?.addEventListener("change", autofillGpsInstallFleet);
  $("#gpsInstallFleet")?.addEventListener("blur", autofillGpsInstallFleet);
  $("#gpsReturnForm")?.addEventListener("submit", confirmGpsReturn);
  $("#tacographForm").addEventListener("submit", saveTacograph);
  $("#deleteTacographButton")?.addEventListener("click", () => deleteTacograph($("#tacographForm").dataset.recordId));
  $("#tacographFleet")?.addEventListener("change", autofillTacographFleetDetails);
  $("#tacographFleet")?.addEventListener("blur", autofillTacographFleetDetails);
  $("#axiagroItemForm").addEventListener("submit", saveAxiagroItem);
  $("#axiagroItemStock").addEventListener("change", updateAxiagroIdentificationFields);
  $("#axiagroReturnForm").addEventListener("submit", removeAxiagroItem);
  $("#axiagroPhoneForm")?.addEventListener("submit", saveAxiagroPhone);
  $("#axiagroPhoneStatus")?.addEventListener("change", updateAxiagroPhoneDialogFields);
  $("#axiagroPhoneMac")?.addEventListener("input", updateAxiagroPhoneDialogFields);
  $("#deleteAxiagroPhoneButton")?.addEventListener("click", () => deleteAxiagroPhone($("#axiagroPhoneForm").dataset.phoneId));
  $("#axiagroPhoneBatchForm")?.addEventListener("submit", saveAxiagroPhoneBatch);
  $("#axiagroPlanForm")?.addEventListener("submit", saveAxiagroPlan);
  $("#deleteAxiagroPlanButton")?.addEventListener("click", () => deleteAxiagroPlan($("#axiagroPlanForm").dataset.planId));
  $("#axiagroPlanFleet")?.addEventListener("input", updateAxiagroPlanSlotsVisibility);
  $("#axiagroPlanFleet")?.addEventListener("change", autofillAxiagroPlanFleet);
  $("#axiagroPlanFleet")?.addEventListener("blur", autofillAxiagroPlanFleet);
  $("#axiagroPlanKitDefaultBtn")?.addEventListener("click", () => applyDefaultAxiagroPlanKit("#axiagroPlanItemsGrid", $("#axiagroPlanType")?.value));
  $("#axiagroPlanClearKitBtn")?.addEventListener("click", () => clearAxiagroPlanKit("#axiagroPlanItemsGrid"));
  $("#axiagroPlanBatchForm")?.addEventListener("submit", saveAxiagroPlanBatch);
  $("#axiagroPlanBatchDefaultBtn")?.addEventListener("click", () => applyDefaultAxiagroPlanKit("#axiagroPlanBatchItemsGrid", $("#axiagroPlanBatchType")?.value));
  $("#axiagroPlanBatchClearBtn")?.addEventListener("click", () => clearAxiagroPlanKit("#axiagroPlanBatchItemsGrid"));
  $("#axiagroPlanReportScope")?.addEventListener("change", () => {
    const op = $("#axiagroPlanReportScope")?.value || "Todas";
    const ref = $("#axiagroPlanReportRef");
    if (ref) ref.value = op === "Plantio" ? "Plantio 2027 — Levantamento AXIAGRO" : op === "Todas" ? "Plantio 2027 / Planejamento Geral AXIAGRO" : `${op} — Levantamento AXIAGRO`;
    renderAxiagroPlanReportPreview();
  });
  ["#axiagroPlanReportShowScope", "#axiagroPlanReportShowBuyList", "#axiagroPlanReportShowFullStock", "#axiagroPlanReportShowSignatures"].forEach(sel => $(sel)?.addEventListener("change", renderAxiagroPlanReportPreview));
  $("#printAxiagroPlanReportButton")?.addEventListener("click", () => printAxiagroPlanReport());
  $("#exportAxiagroPlanReportCsvButton")?.addEventListener("click", () => exportAxiagroPlanReportCsv());
  $("#axiagroBatteryForm")?.addEventListener("submit", saveAxiagroBattery);
  $("#deleteAxiagroBatteryButton")?.addEventListener("click", () => deleteAxiagroBattery($("#axiagroBatteryForm").dataset.batteryId));
  $("#batteryTermMode")?.addEventListener("change", () => { syncBatteryTermModeUi(true); renderAxiagroBatteryTermPreview(); });
  $("#batteryTermFilter")?.addEventListener("change", renderAxiagroBatteryTermPreview);
  $("#batteryTermVivenciaPicker")?.addEventListener("change", renderAxiagroBatteryTermPreview);
  $("#batteryTermCheckAllBtn")?.addEventListener("click", () => { $$("#batteryTermVivenciaPicker input[type='checkbox']").forEach(c => { c.checked = true; }); renderAxiagroBatteryTermPreview(); });
  $("#batteryTermUncheckAllBtn")?.addEventListener("click", () => { $$("#batteryTermVivenciaPicker input[type='checkbox']").forEach(c => { c.checked = false; }); renderAxiagroBatteryTermPreview(); });
  $("#batteryTermDeliveredBy")?.addEventListener("change", () => autofillTermEmployee("#batteryTermDeliveredBy", "#batteryTermDeliveredRole", null));
  $("#batteryTermDeliveredBy")?.addEventListener("blur", () => autofillTermEmployee("#batteryTermDeliveredBy", "#batteryTermDeliveredRole", null));
  $("#batteryTermReceivedBy")?.addEventListener("change", () => autofillTermEmployee("#batteryTermReceivedBy", "#batteryTermReceivedRole", null));
  $("#batteryTermReceivedBy")?.addEventListener("blur", () => autofillTermEmployee("#batteryTermReceivedBy", "#batteryTermReceivedRole", null));
  $("#printAxiagroBatteryTermButton")?.addEventListener("click", () => printAxiagroBatteriesTerm());
  $("#radioStockForm").addEventListener("submit", saveRadioStock);
  $("#deleteRadioStockButton").addEventListener("click", deleteRadioStock);
  $("#radioInstallForm").addEventListener("submit", saveRadioInstall);
  $("#radioInstallStock").addEventListener("change", updateRadioInstallStockLimit);
  $("#radioInstallFleet").addEventListener("change", autofillRadioFleetDetails);
  $("#radioInstallFleet").addEventListener("blur", autofillRadioFleetDetails);
  $("#radioReturnForm").addEventListener("submit", confirmRadioReturn);
  $("#curvaSForm").addEventListener("submit", saveCurvaS);
  $("#trailerReportScope")?.addEventListener("change", renderTrailerReportPreview);
  $("#trailerReportShowCheckboxes")?.addEventListener("change", renderTrailerReportPreview);
  $("#printTrailerReportButton")?.addEventListener("click", printTrailerChecklistReport);
  $("#exportTrailerReportCsvButton")?.addEventListener("click", exportTrailerChecklistCsv);
  $("#handoverTermForm")?.addEventListener("submit", printHandoverTerm);
  $("#addTermItemButton")?.addEventListener("click", () => addTermItemRow(1, ""));
  $("#addTermFromStockButton")?.addEventListener("click", addTermItemFromStock);
  $("#clearTermItemsButton")?.addEventListener("click", () => { const list = $("#termItemsList"); if (list) { list.innerHTML = ""; addTermItemRow(1, ""); } });
  $("#termLoadPhonesTiButton")?.addEventListener("click", () => loadPhonesIntoTerm({ filterStatus: "Todos", forTi: true }));
  $("#termLoadAllPhonesButton")?.addEventListener("click", () => loadPhonesIntoTerm({ filterStatus: "Todos", forTi: false }));
  $("#termLoadAvailPhonesButton")?.addEventListener("click", () => loadPhonesIntoTerm({ filterStatus: "Disponível", forTi: false }));
  $("#termLoadBrokenPhonesButton")?.addEventListener("click", () => loadPhonesIntoTerm({ filterStatus: "Quebrado", forTi: false }));
  $("#termLoadGpsWarehouseButton")?.addEventListener("click", () => loadGpsIntoTerm({ filterMode: "Todos", forWarehouse: true }));
  $("#termLoadAllGpsButton")?.addEventListener("click", () => loadGpsIntoTerm({ filterMode: "Todos", forWarehouse: false }));
  $("#termLoadStockGpsButton")?.addEventListener("click", () => loadGpsIntoTerm({ filterMode: "Estoque", forWarehouse: false }));
  $("#termLoadInstalledGpsButton")?.addEventListener("click", () => loadGpsIntoTerm({ filterMode: "Instalado", forWarehouse: false }));
  $("#termDeliveredBy")?.addEventListener("change", () => autofillTermEmployee("#termDeliveredBy", "#termDeliveredRole", "#termDeliveredBadge"));
  $("#termDeliveredBy")?.addEventListener("blur", () => autofillTermEmployee("#termDeliveredBy", "#termDeliveredRole", "#termDeliveredBadge"));
  $("#termReceivedBy")?.addEventListener("change", () => autofillTermEmployee("#termReceivedBy", "#termReceivedRole", "#termReceivedBadge"));
  $("#termReceivedBy")?.addEventListener("blur", () => autofillTermEmployee("#termReceivedBy", "#termReceivedRole", "#termReceivedBadge"));
  $("#closeChecklistStageTop")?.addEventListener("click", () => $("#checklistStageDialog")?.close());
  $("#closeChecklistStageButton")?.addEventListener("click", () => $("#checklistStageDialog")?.close());
  $("#checklistStageDialog")?.addEventListener("close", () => { state.checklistStage = null; });
  $("#checklistStageSearch")?.addEventListener("input", event => { if (!state.checklistStage) return; state.checklistStage.query = event.target.value; renderChecklistStageModal(); });
  $("#checklistStageDialog")?.addEventListener("click", event => {
    const bucketBtn = event.target.closest("[data-stage-bucket]");
    if (bucketBtn && state.checklistStage) {
      state.checklistStage.bucket = bucketBtn.dataset.stageBucket;
      renderChecklistStageModal();
      return;
    }
    const editBtn = event.target.closest("[data-stage-edit]");
    if (editBtn) {
      const [mod, id] = editBtn.dataset.stageEdit.split("|");
      openForm(mod, id);
    }
  });
  $("#deleteButton").addEventListener("click", deleteSelected);
  $$('[data-close-detail]').forEach(button => button.addEventListener("click", () => $("#detailDialog").close()));
  $("#editFromDetail").addEventListener("click", () => { const selected = { ...state.selected }; $("#detailDialog").close(); openForm(selected.module, selected.id); });
  $("#sidebar").addEventListener("click", event => {
    if (event.target.closest('[data-action="open-backup"]')) backup();
    if (event.target.closest('[data-action="import-backup"]')) openBackupImport();
  });
  $("#backupFileInput")?.addEventListener("change", handleBackupFile);
  $("#importBackupForm")?.addEventListener("submit", confirmBackupImport);
  $("#globalSearch").addEventListener("input", event => { state.query = event.target.value; state.route = state.query.trim() ? "search" : "dashboard"; state.page = 1; nav(); render(); });
  document.addEventListener("keydown", event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#globalSearch").focus(); } });
  window.addEventListener("hashchange", () => { const route = location.hash.slice(1); if (MODULES[route] && route !== state.route) navigate(route); });
  $$("dialog").forEach(dialog => dialog.addEventListener("close", () => setTimeout(flushPendingCloudRender, 30)));
  document.addEventListener("focusout", () => setTimeout(flushPendingCloudRender, 120));
}

async function init() {
  try {
    document.documentElement.dataset.theme = localStorage.getItem("entressafra-theme") || "light";
    const authenticated = await Promise.race([window.firebaseAuthReady || Promise.resolve(false), new Promise(resolve => setTimeout(() => resolve(false), 7000))]);
    if (!authenticated) {
      window.__entressafraAuthLocked = true;
      $("#app").innerHTML = `<div class="auth-required"><div class="auth-required-icon">🔒</div><span class="eyebrow">Acesso restrito</span><h1>Entre para acessar o sistema</h1><p>Os dados e as alterações ficam disponíveis somente para usuários autenticados.</p><button class="primary-button" data-open-auth>Entrar no sistema</button></div>`;
      $("#authDialog")?.showModal();
      $("#app")?.addEventListener("click", event => { if (event.target.closest("[data-open-auth]")) $("#authDialog")?.showModal(); });
      return;
    }
    if (window.__ENTRESSAFRA_DATA__) {
      state.data = window.__ENTRESSAFRA_DATA__;
    } else {
      const response = await fetch("data.json");
      if (!response.ok) throw new Error("Falha ao carregar data.json");
      state.data = await response.json();
    }
    try { const fleetResponse = await fetch("frotas_busca.json"); if (fleetResponse.ok) state.data.modules.frotasBusca = await fleetResponse.json(); } catch { state.data.modules.frotasBusca = []; }
    state.baseModules = Object.fromEntries(
      Object.entries(state.data.modules || {}).map(([mod, rows]) => [mod, Array.isArray(rows) ? rows.map(row => ({ ...row })) : rows])
    );
    try { const pbiResponse = await fetch("previsoes_powerbi.json?v=" + Date.now(), { cache: "no-store" }); if (pbiResponse.ok) state.powerBiForecasts = await pbiResponse.json(); } catch { state.powerBiForecasts = null; }
    await Promise.race([window.firebaseSyncReady || Promise.resolve(false), new Promise(resolve => setTimeout(() => resolve(false), 5000))]);
    applyLocalChanges();
    ensureAxiagroPhoneStock();
    migrateAxiagroControlsToStock();
    seedAxiagroBatteries();
    ensureAxiagroBatteryStock();
    seedPlantio2027Planning();
    state.route = MODULES[location.hash.slice(1)] ? location.hash.slice(1) : "dashboard";
    initializeNotificationCenter(); bindGlobalEvents(); nav(); render(); window.__entressafraAppReady = true;
  } catch (error) {
    $("#app").innerHTML = `<div class="empty-state"><strong>Não foi possível abrir os dados</strong>Inicie o sistema pelo servidor local para carregar a base da planilha.<br><small>${escapeHtml(error.message)}</small></div>`;
  }
}

init();
