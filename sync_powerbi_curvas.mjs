import fs from "node:fs";

const EMBED_URL = "https://app.powerbi.com/view?r=eyJrIjoiNzUwNWYwNDYtNDczMi00MzgzLWFhY2ItYTE2MjljYTczNjRiIiwidCI6ImNmZTkyYjYxLTU1ZGEtNGMwYy04ODRmLWU4YWM2M2M4YTdiMiJ9";
const RESOURCE_KEY = "7505f046-4732-4383-aacb-a1629ca7364b";
const UNIT_FILTER = "CAMBUI";

function pbiHeaders() {
  return {
    "Accept": "application/json, text/plain, */*",
    "Content-Type": "application/json;charset=UTF-8",
    "X-PowerBI-ResourceKey": RESOURCE_KEY,
    "Origin": "https://app.powerbi.com",
    "Referer": "https://app.powerbi.com/",
    "User-Agent": "Mozilla/5.0"
  };
}

function toIsoDate(value) {
  if (value === null || value === undefined || value === "") return "";
  if (typeof value === "number" && Number.isFinite(value)) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  }
  const str = String(value).trim();
  const iso = str.match(/^(\d{4}-\d{2}-\d{2})/);
  if (iso) return iso[1];
  const br = str.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (br) return `${br[3]}-${br[2]}-${br[1]}`;
  return "";
}

function extractFleetNumber(desc) {
  const text = String(desc || "").trim();
  const parts = text.split(/\s*-\s*/).filter(Boolean);
  const last = parts[parts.length - 1] || "";
  if (/^\d{2,7}$/.test(last)) return last;
  const match = text.match(/\b(\d{3,6})\b(?!.*\b\d{3,6}\b)/);
  return match ? match[1] : "";
}

function normalizeActivity(value) {
  const s = String(value || "").trim().toUpperCase();
  if (s.includes("SOJA")) return "1. SOJA";
  if (s.includes("PLANTIO")) return "2. PLANTIO";
  if (s.includes("SAFRA")) return "SAFRA";
  return String(value || "").trim() || "SEM ATIVIDADE";
}

function decodeDsrRows(dsr) {
  const ds = dsr?.DS?.[0];
  const ph = ds?.PH?.[0];
  const dm = ph?.DM0 || [];
  if (!dm.length) return [];
  const dicts = ds?.ValueDicts || {};
  const schema = dm[0]?.S || [];
  const rows = [];
  let prev = new Array(schema.length).fill(null);

  for (const item of dm) {
    const c = item.C || [];
    const repeatMask = item.R || 0;
    const nullMask = item["Ø"] || 0;
    const values = new Array(schema.length).fill(null);
    let cIdx = 0;

    for (let i = 0; i < schema.length; i++) {
      const bit = 1 << i;
      if (nullMask & bit) {
        values[i] = null;
      } else if (repeatMask & bit) {
        values[i] = prev[i];
      } else {
        let raw = c[cIdx++];
        const dn = schema[i]?.DN;
        if (dn && dicts[dn] && typeof raw === "number") raw = dicts[dn][raw];
        values[i] = raw;
      }
    }
    prev = values;
    const obj = {};
    schema.forEach((col, i) => { obj[col.N] = values[i]; });
    rows.push(obj);
  }
  return rows;
}

async function run() {
  const htmlRes = await fetch(EMBED_URL, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!htmlRes.ok) throw new Error(`Falha ao abrir Power BI (${htmlRes.status})`);
  const html = await htmlRes.text();
  const resolvedMatch = html.match(/resolvedClusterUri\s*=\s*['"]([^'"]+)['"]/i) || html.match(/https:\/\/wabi-[a-z0-9-]+\.analysis\.windows\.net/i);
  if (!resolvedMatch) throw new Error("Cluster do Power BI não encontrado.");
  const cluster = (resolvedMatch[1] || resolvedMatch[0]).replace(/\/+$/, "").replace("-redirect.", "-api.");

  const modelRes = await fetch(`${cluster}/public/reports/${RESOURCE_KEY}/modelsAndExploration?preferReadOnlySession=true`, { headers: pbiHeaders() });
  if (!modelRes.ok) throw new Error(`Falha ao ler modelo Power BI (${modelRes.status})`);
  const modelJson = await modelRes.json();
  const modelId = modelJson?.models?.[0]?.id;
  const datasetId = modelJson?.models?.[0]?.dbName;
  if (!modelId || !datasetId) throw new Error("ID do modelo Power BI não encontrado.");

  const queryBody = {
    version: "1.0.0",
    queries: [{
      Query: {
        Commands: [{
          SemanticQueryDataShapeCommand: {
            Query: {
              Version: 2,
              From: [
                { Name: "f", Entity: "tblBaseFrotas", Type: 0 },
                { Name: "e", Entity: "EQUIPAMENTOS_PROGRAMADOS", Type: 0 },
                { Name: "m", Entity: "Medidas", Type: 0 }
              ],
              Select: [
                { Column: { Expression: { SourceRef: { Source: "f" } }, Property: "DESCCOMPLETA" }, Name: "descCompleta" },
                { Column: { Expression: { SourceRef: { Source: "f" } }, Property: "GRUPO OPERATIVO DIRETORIA" }, Name: "grupo" },
                { Column: { Expression: { SourceRef: { Source: "f" } }, Property: "OPERACAO" }, Name: "operacao" },
                { Column: { Expression: { SourceRef: { Source: "e" } }, Property: "ATIVIDADE" }, Name: "atividade" },
                { Column: { Expression: { SourceRef: { Source: "e" } }, Property: "STATUS EQUIPAMENTO" }, Name: "statusEquipamento" },
                { Measure: { Expression: { SourceRef: { Source: "m" } }, Property: "DT.INCIO_PLAN" }, Name: "inicioPlan" },
                { Measure: { Expression: { SourceRef: { Source: "m" } }, Property: "DT.FIM_PLAN" }, Name: "fimPlan" },
                { Measure: { Expression: { SourceRef: { Source: "m" } }, Property: "DIAS PLAN" }, Name: "diasPlan" },
                { Measure: { Expression: { SourceRef: { Source: "m" } }, Property: "DT.CONCLUSÃO" }, Name: "conclusao" },
                { Measure: { Expression: { SourceRef: { Source: "m" } }, Property: "Consideracoes" }, Name: "consideracoes" },
                { Measure: { Expression: { SourceRef: { Source: "m" } }, Property: "Realizado" }, Name: "realizado" },
                { Measure: { Expression: { SourceRef: { Source: "m" } }, Property: "EmAndamento" }, Name: "emAndamento" },
                { Measure: { Expression: { SourceRef: { Source: "m" } }, Property: "AgManutencao" }, Name: "agManutencao" }
              ],
              Where: [{
                Condition: {
                  In: {
                    Expressions: [{ Column: { Expression: { SourceRef: { Source: "f" } }, Property: "UNIDADE" } }],
                    Values: [[{ Literal: { Value: `'${UNIT_FILTER}'` } }]]
                  }
                }
              }],
              OrderBy: [{ Direction: 1, Expression: { Column: { Expression: { SourceRef: { Source: "f" } }, Property: "DESCCOMPLETA" } } }]
            },
            Binding: {
              Primary: { Groupings: [{ Projections: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }] },
              DataReduction: { DataVolume: 6, Primary: { Window: { Count: 10000 } } },
              Version: 1
            },
            ExecutionMetricsKind: 1
          }
        }]
      },
      QueryId: "",
      ApplicationContext: { DatasetId: datasetId, Sources: [{ ReportId: modelJson?.exploration?.reportId || "", VisualId: "" }] }
    }],
    cancelQueries: [],
    modelId
  };

  const qRes = await fetch(`${cluster}/public/reports/querydata?synchronous=true`, {
    method: "POST",
    headers: pbiHeaders(),
    body: JSON.stringify(queryBody)
  });
  if (!qRes.ok) {
    const errText = await qRes.text();
    throw new Error(`Falha ao consultar querydata (${qRes.status}): ${errText.slice(0, 400)}`);
  }
  const qJson = await qRes.json();
  const dsr = qJson?.results?.[0]?.result?.data?.dsr;
  const rawRows = decodeDsrRows(dsr);
  console.log(`Decoded ${rawRows.length} rows for ${UNIT_FILTER}`);

  const items = [];
  const seen = new Set();
  for (const r of rawRows) {
    const frota = extractFleetNumber(r.G0 ?? r.descCompleta);
    const descCompleta = String(r.G0 ?? r.descCompleta ?? "").trim();
    const grupo = String(r.G1 ?? r.grupo ?? "").trim();
    const operacao = String(r.G2 ?? r.operacao ?? "").trim();
    const atividade = normalizeActivity(r.G3 ?? r.atividade);
    const statusEquipamento = String(r.G4 ?? r.statusEquipamento ?? "").trim();
    const inicioPlan = toIsoDate(r.M0 ?? r.inicioPlan);
    const fimPlan = toIsoDate(r.M1 ?? r.fimPlan);
    const diasPlan = Number.isFinite(Number(r.M2 ?? r.diasPlan)) ? Math.round(Number(r.M2 ?? r.diasPlan)) : "";
    const conclusao = toIsoDate(r.M3 ?? r.conclusao);
    const consideracoes = String(r.M4 ?? r.consideracoes ?? "").trim();
    const realizado = Number(r.M5 ?? r.realizado) || 0;
    const emAndamento = Number(r.M6 ?? r.emAndamento) || 0;
    const agManutencao = Number(r.M7 ?? r.agManutencao) || 0;
    if (!frota || (!inicioPlan && !fimPlan && !consideracoes && !statusEquipamento)) continue;
    const dedupeKey = `${frota}|${atividade}|${inicioPlan}|${fimPlan}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    items.push({
      frota,
      unidade: UNIT_FILTER,
      atividade,
      grupo,
      operacao,
      descCompleta,
      statusEquipamento,
      inicioPlan,
      fimPlan,
      previsaoEntrega: fimPlan,
      diasPlan,
      conclusao,
      consideracoes,
      realizado,
      emAndamento,
      agManutencao
    });
  }

  const byFleet = {};
  for (const item of items) {
    const slot = (byFleet[item.frota] ||= { frota: item.frota, unidade: UNIT_FILTER, atividades: {}, lista: [] });
    slot.lista.push(item);
    slot.atividades[item.atividade] = item;
  }

  // Match summary against local data.json fleets
  let matchedInSystem = 0;
  if (fs.existsSync("data.json")) {
    const data = JSON.parse(fs.readFileSync("data.json", "utf8"));
    const maint = ["plantio", "caminhoesReforma", "carretasReforma", "colhedoras", "tratores", "transbordos", "vivencias", "cci"];
    const sysFleets = new Set();
    for (const m of maint) for (const r of data.modules[m] || []) if (r.frota) sysFleets.add(String(r.frota).trim());
    matchedInSystem = Object.keys(byFleet).filter(f => sysFleets.has(f)).length;
  }

  const activityCounts = {};
  for (const item of items) activityCounts[item.atividade] = (activityCounts[item.atividade] || 0) + 1;

  const output = {
    source: "Power BI · Vale do Verdão Entressafra 2026/2027",
    embedUrl: EMBED_URL,
    unidade: UNIT_FILTER,
    syncedAt: new Date().toISOString(),
    totalRows: items.length,
    uniqueFleets: Object.keys(byFleet).length,
    matchedInSystem,
    activityCounts,
    items,
    byFleet
  };

  fs.writeFileSync("previsoes_powerbi.json", JSON.stringify(output, null, 2), "utf8");
  console.log("Saved previsoes_powerbi.json:", {
    totalRows: output.totalRows,
    uniqueFleets: output.uniqueFleets,
    matchedInSystem: output.matchedInSystem,
    activityCounts: output.activityCounts
  });
}

run().catch(err => {
  console.error("Erro na sincronização Power BI:", err.message);
  process.exit(1);
});
