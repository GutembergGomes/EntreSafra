import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore, doc, getDoc, onSnapshot, runTransaction } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDIHq5c1u4NNShF1sj2Fb0TC2uO4X8OWOw",
  authDomain: "entresafra-17974.firebaseapp.com",
  projectId: "entresafra-17974",
  storageBucket: "entresafra-17974.firebasestorage.app",
  messagingSenderId: "995349313182",
  appId: "1:995349313182:web:95bccc71a2abff93fd2d8f",
  measurementId: "G-0JBBR7CC65"
};

const KEYS = {
  patches: "entressafra-v1-patches",
  additions: "entressafra-v1-new",
  deleted: "entressafra-v1-deleted",
  teams: "entressafra-v1-teams",
  installations: "entressafra-v1-axiagro-installations",
  deletedInstallations: "entressafra-v1-deleted-axiagro-installations",
  installationsClearedAt: "entressafra-v1-axiagro-installations-cleared-at",
  purchaseOrders: "entressafra-v1-axiagro-purchase-orders",
  axiagroPhones: "entressafra-v1-axiagro-phones",
  deletedAxiagroPhones: "entressafra-v1-deleted-axiagro-phones",
  axiagroPlanning: "entressafra-v1-axiagro-planning",
  deletedAxiagroPlanning: "entressafra-v1-deleted-axiagro-planning",
  axiagroBatteries: "entressafra-v1-axiagro-batteries",
  deletedAxiagroBatteries: "entressafra-v1-deleted-axiagro-batteries",
  gpsEquipment: "entressafra-v1-gps-equipments",
  deletedGpsEquipment: "entressafra-v1-deleted-gps-equipments",
  gpsFleets: "entressafra-v1-gps-fleets",
  deletedGpsFleets: "entressafra-v1-deleted-gps-fleets",
  gpsInstallations: "entressafra-v1-gps-installations",
  radioStock: "entressafra-v1-radio-stock",
  deletedRadioStock: "entressafra-v1-deleted-radio-stock",
  radioInstallations: "entressafra-v1-radio-installations",
  audit: "entressafra-v1-audit",
  deletedAudit: "entressafra-v1-deleted-audit",
  auditClearedAt: "entressafra-v1-audit-cleared-at",
  deletedTeams: "entressafra-v1-deleted-teams"
};
const CLOUD_REVISION = "entressafra-firebase-revision";
const CLIENT_ID = "entressafra-firebase-client-id";
const PENDING_NOTIFICATIONS = "entressafra-v1-pending-notifications";
const PENDING_REPLACE = "entressafra-firebase-pending-replace";
let timer = null;
let pendingSync = false;
let pendingReplaceRemote = false;
let retryCount = 0;
let applyingRemote = false;
let localCommitInFlight = false;
let workspaceRef = null;
let auth = null;
let unsubscribeSnapshot = null;
let authStateResolved = false;

function clientId() {
  let id = localStorage.getItem(CLIENT_ID);
  if (!id) { id = crypto.randomUUID(); localStorage.setItem(CLIENT_ID, id); }
  return id;
}

function setStatus(text, mode = "online") {
  const label = document.querySelector("#cloudStatusText");
  const dot = document.querySelector("#cloudStatusDot");
  if (label) label.textContent = text;
  if (dot) dot.dataset.mode = mode;
}

function setUser(user) {
  const button = document.querySelector("#authButton");
  if (!button) return;
  button.textContent = user ? user.email : "Entrar";
  button.title = user ? "Sair da conta Firebase" : "Entrar para sincronizar";
  button.dataset.authenticated = user ? "true" : "false";
}

function authMessage(error) {
  const code = error?.code || "";
  if (code.includes("invalid-credential")) return "E-mail ou senha incorretos.";
  if (code.includes("email-already-in-use")) return "Este e-mail já possui cadastro.";
  if (code.includes("weak-password")) return "A senha precisa ter pelo menos 6 caracteres.";
  if (code.includes("operation-not-allowed")) return "Ative o provedor E-mail/Senha no Firebase Authentication.";
  return "Não foi possível autenticar. Verifique os dados e tente novamente.";
}

function readLocal() {
  const payload = {};
  Object.entries(KEYS).forEach(([field,key]) => {
    if (field === "auditClearedAt" || field === "installationsClearedAt") {
      payload[field] = localStorage.getItem(key) || "";
      return;
    }
    try { payload[field] = JSON.parse(localStorage.getItem(key)) ?? (["patches", "additions"].includes(field) ? {} : []); }
    catch { payload[field] = ["patches", "additions"].includes(field) ? {} : []; }
  });
  return payload;
}

function applyRemote(data) {
  applyingRemote = true;
  Object.entries(KEYS).forEach(([field,key]) => {
    if (data[field] === undefined) return;
    if (field === "auditClearedAt" || field === "installationsClearedAt") localStorage.setItem(key, String(data[field] || ""));
    else localStorage.setItem(key, JSON.stringify(data[field]));
  });
  localStorage.setItem(CLOUD_REVISION, String(data.revision || 0));
  applyingRemote = false;
}

function mergeMap(remote = {}, local = {}) {
  const result = { ...remote };
  Object.entries(local).forEach(([id, value]) => {
    const previous = result[id] || {};
    const merged = { ...previous };
    const mergedTimes = { ...(previous._syncFieldAt || {}) };
    Object.entries(value || {}).forEach(([field, next]) => {
      if (field === "_syncFieldAt") return;
      const previousTime = Date.parse(previous._syncFieldAt?.[field] || "") || 0;
      const nextTime = Date.parse(value._syncFieldAt?.[field] || "") || 0;
      if (!(field in previous) || (nextTime > 0 && nextTime >= previousTime)) {
        merged[field] = next;
        if (value._syncFieldAt?.[field]) mergedTimes[field] = value._syncFieldAt[field];
      }
    });
    merged._syncFieldAt = mergedTimes;
    result[id] = merged;
  });
  return result;
}

function mergeById(remote = [], local = [], deleted = new Set()) {
  const result = new Map((remote || []).filter(item => item?.id && !deleted.has(item.id)).map(item => [item.id, item]));
  (local || []).forEach(item => {
    if (!item?.id || deleted.has(item.id)) return;
    const previous = result.get(item.id);
    if (!previous) result.set(item.id, item);
    else {
      const prevTime = Date.parse(previous.updatedAt || previous.createdAt || "") || 0;
      const nextTime = Date.parse(item.updatedAt || item.createdAt || "") || 0;
      result.set(item.id, nextTime >= prevTime ? { ...previous, ...item } : { ...item, ...previous });
    }
  });
  return [...result.values()];
}

function mergeWorkspace(remote = {}, local = {}) {
  const deleted = [...new Set([...(remote.deleted || []), ...(local.deleted || [])])];
  const deletedTeams = [...new Set([...(remote.deletedTeams || []), ...(local.deletedTeams || [])])];
  const deletedRadioStock = [...new Set([...(remote.deletedRadioStock || []), ...(local.deletedRadioStock || [])])];
  const deletedAxiagroPhones = [...new Set([...(remote.deletedAxiagroPhones || []), ...(local.deletedAxiagroPhones || [])])];
  const deletedAxiagroPlanning = [...new Set([...(remote.deletedAxiagroPlanning || []), ...(local.deletedAxiagroPlanning || [])])];
  const deletedAxiagroBatteries = [...new Set([...(remote.deletedAxiagroBatteries || []), ...(local.deletedAxiagroBatteries || [])])];
  const deletedGpsEquipment = [...new Set([...(remote.deletedGpsEquipment || []), ...(local.deletedGpsEquipment || [])])];
  const deletedGpsFleets = [...new Set([...(remote.deletedGpsFleets || []), ...(local.deletedGpsFleets || [])])];
  const remoteInstClearedMs = Date.parse(remote.installationsClearedAt || "") || 0;
  const localInstClearedMs = Date.parse(local.installationsClearedAt || "") || 0;
  const instClearedMs = Math.max(remoteInstClearedMs, localInstClearedMs);
  const installationsClearedAt = instClearedMs ? new Date(instClearedMs).toISOString() : "";
  const instClearedChanged = localInstClearedMs !== remoteInstClearedMs;
  const deletedInstallations = instClearedChanged
    ? (localInstClearedMs >= remoteInstClearedMs ? [...new Set(local.deletedInstallations || [])] : [...new Set(remote.deletedInstallations || [])])
    : [...new Set([...(remote.deletedInstallations || []), ...(local.deletedInstallations || [])])];
  const deletedInstSet = new Set(deletedInstallations);
  const keepInstallation = entry => entry?.id && !deletedInstSet.has(String(entry.id)) && (!instClearedMs || (Date.parse(entry.updatedAt || entry.createdAt || "") || 0) > instClearedMs);
  const remoteClearedMs = Date.parse(remote.auditClearedAt || "") || 0;
  const localClearedMs = Date.parse(local.auditClearedAt || "") || 0;
  const auditClearedMs = Math.max(remoteClearedMs, localClearedMs);
  const auditClearedAt = auditClearedMs ? new Date(auditClearedMs).toISOString() : "";
  const clearedChanged = localClearedMs > remoteClearedMs || remoteClearedMs > localClearedMs;
  const deletedAudit = clearedChanged
    ? (localClearedMs >= remoteClearedMs ? [...new Set(local.deletedAudit || [])] : [...new Set(remote.deletedAudit || [])])
    : [...new Set([...(remote.deletedAudit || []), ...(local.deletedAudit || [])])].slice(-300);
  const deletedAuditSet = new Set(deletedAudit);
  const keepAudit = entry => entry?.id && !deletedAuditSet.has(String(entry.id)) && (!auditClearedMs || (Date.parse(entry.at || entry.createdAt || "") || 0) > auditClearedMs);
  return {
    patches: mergeMap(remote.patches, local.patches),
    additions: Object.fromEntries([...new Set([...Object.keys(remote.additions || {}), ...Object.keys(local.additions || {})])].map(module => [module, mergeById(remote.additions?.[module], local.additions?.[module], new Set(deleted))])),
    deleted,
    deletedTeams,
    deletedRadioStock,
    deletedAxiagroPhones,
    deletedAxiagroPlanning,
    deletedAxiagroBatteries,
    deletedGpsEquipment,
    deletedGpsFleets,
    deletedInstallations,
    installationsClearedAt,
    deletedAudit,
    auditClearedAt,
    teams: mergeById(remote.teams, local.teams, new Set(deletedTeams)),
    installations: mergeById((remote.installations || []).filter(keepInstallation), (local.installations || []).filter(keepInstallation)),
    purchaseOrders: mergeById(remote.purchaseOrders, local.purchaseOrders),
    axiagroPhones: mergeById(remote.axiagroPhones, local.axiagroPhones, new Set(deletedAxiagroPhones)),
    axiagroPlanning: mergeById(remote.axiagroPlanning, local.axiagroPlanning, new Set(deletedAxiagroPlanning)),
    axiagroBatteries: mergeById(remote.axiagroBatteries, local.axiagroBatteries, new Set(deletedAxiagroBatteries)),
    gpsEquipment: mergeById(remote.gpsEquipment, local.gpsEquipment, new Set(deletedGpsEquipment)),
    gpsFleets: mergeById(remote.gpsFleets, local.gpsFleets, new Set(deletedGpsFleets)),
    gpsInstallations: mergeById(remote.gpsInstallations, local.gpsInstallations),
    radioStock: mergeById(remote.radioStock, local.radioStock, new Set(deletedRadioStock)),
    radioInstallations: mergeById(remote.radioInstallations, local.radioInstallations),
    audit: mergeById((remote.audit || []).filter(keepAudit), (local.audit || []).filter(keepAudit)).sort((a,b) => (Date.parse(b.at || b.createdAt || "") || 0) - (Date.parse(a.at || a.createdAt || "") || 0)).slice(0,300)
  };
}

function hasLocalData(local) {
  return Boolean(
    Object.keys(local.patches || {}).length ||
    Object.values(local.additions || {}).some(rows => Array.isArray(rows) && rows.length) ||
    (local.deleted || []).length ||
    (local.deletedTeams || []).length ||
    (local.deletedRadioStock || []).length ||
    (local.deletedAxiagroPhones || []).length ||
    (local.deletedAxiagroPlanning || []).length ||
    (local.deletedAxiagroBatteries || []).length ||
    (local.deletedGpsEquipment || []).length ||
    (local.deletedGpsFleets || []).length ||
    (local.teams || []).length ||
    (local.installations || []).length ||
    (local.purchaseOrders || []).length ||
    (local.axiagroPhones || []).length ||
    (local.axiagroPlanning || []).length ||
    (local.axiagroBatteries || []).length ||
    (local.gpsEquipment || []).length ||
    (local.gpsFleets || []).length ||
    (local.gpsInstallations || []).length ||
    (local.radioStock || []).length ||
    (local.radioInstallations || []).length ||
    (local.audit || []).length
  );
}

function syncErrorStatus(error, fallback) {
  const code = error?.code || "";
  if (code.includes("permission-denied")) return "Sem permissão no Firestore · verifique as regras";
  if (code.includes("resource-exhausted")) return "Limite do Firebase atingido";
  if (code.includes("invalid-argument")) return "Dados excedem o limite do Firestore";
  return fallback;
}

async function pushNow(options = {}) {
  const replaceRemote = Boolean(options?.replaceRemote || pendingReplaceRemote || localStorage.getItem(PENDING_REPLACE) === "1");
  if (replaceRemote) { pendingReplaceRemote = true; localStorage.setItem(PENDING_REPLACE, "1"); }
  if (applyingRemote) return false;
  if (!workspaceRef) { pendingSync = true; return false; }
  setStatus("Sincronizando com Firebase...", "syncing");
  localCommitInFlight = true;
  try {
    const local = readLocal();
    let committed;
    await runTransaction(workspaceRef.firestore, async transaction => {
      const snapshot = await transaction.get(workspaceRef);
      const remote = snapshot.exists() ? snapshot.data() : {};
      const nextState = replaceRemote ? local : mergeWorkspace(remote, local);
      committed = { ...nextState, revision: (Number(remote.revision) || 0) + 1, updatedAt: new Date().toISOString(), updatedBy: window.FirebaseSync?.user?.uid || clientId(), updatedByClient: clientId(), schemaVersion: 3 };
      transaction.set(workspaceRef, committed);
    });
    pendingSync = false;
    pendingReplaceRemote = false;
    localStorage.removeItem(PENDING_REPLACE);
    retryCount = 0;
    localStorage.setItem(CLOUD_REVISION, String(committed.revision));
    setStatus("Firebase sincronizado", "online");
    return true;
  } catch (error) {
    console.warn("Firebase: não foi possível salvar.", error.code || error.message);
    setStatus(syncErrorStatus(error, "Falha ao sincronizar · tentando novamente"), "offline");
    retryCount += 1;
    clearTimeout(timer); timer = setTimeout(() => pushNow(), Math.min(60000, 1500 * (2 ** Math.min(retryCount, 6))));
    return false;
  } finally {
    localCommitInFlight = false;
  }
}

function queue() {
  if (applyingRemote) return;
  pendingSync = true;
  clearTimeout(timer);
  timer = setTimeout(() => pushNow(), 700);
}

function recordIncomingNotifications(remoteAudit = []) {
  const knownIds = new Set((readLocal().audit || []).map(entry => String(entry.id)));
  const currentUserId = window.FirebaseSync?.user?.uid || "";
  const currentClientId = clientId();
  const incoming = (remoteAudit || []).filter(entry =>
    entry?.id &&
    !knownIds.has(String(entry.id)) &&
    ((entry.userId && currentUserId && entry.userId !== currentUserId) || (entry.clientId && entry.clientId !== currentClientId))
  );
  if (!incoming.length) return [];
  let pending = [];
  try { pending = JSON.parse(localStorage.getItem(PENDING_NOTIFICATIONS) || "[]"); } catch {}
  const ids = new Set(pending.map(entry => String(entry.id)));
  localStorage.setItem(PENDING_NOTIFICATIONS, JSON.stringify([...incoming.filter(entry => !ids.has(String(entry.id))), ...pending].slice(0, 20)));
  return incoming;
}

async function startFirestore(app, user) {
  try {
    const db = getFirestore(app);
    workspaceRef = doc(db, "entressafra", "workspace");
    const snapshot = await Promise.race([getDoc(workspaceRef), new Promise((_,reject)=>setTimeout(()=>reject(new Error("Tempo limite de conexão")),8000))]);
    if (localStorage.getItem(PENDING_REPLACE) === "1") {
      await pushNow({ replaceRemote: true });
    } else if (snapshot.exists()) {
      const remote = snapshot.data();
      const localRevision = Number(localStorage.getItem(CLOUD_REVISION) ?? -1);
      const local = readLocal();
      if ((remote.revision || 0) > localRevision) {
        if (localRevision >= 0) recordIncomingNotifications(remote.audit);
        if (hasLocalData(local)) {
          applyRemote({ ...mergeWorkspace(remote, local), revision: remote.revision || 0 });
          pendingSync = true;
        } else {
          applyRemote(remote);
        }
      } else if (localRevision < 0 && hasLocalData(local)) {
        pendingSync = true;
      }
    } else {
      await pushNow();
    }
    setStatus("Firebase conectado", "online");
    unsubscribeSnapshot?.();
    unsubscribeSnapshot = onSnapshot(workspaceRef, snap => {
      if (!snap.exists() || localCommitInFlight) return;
      const remote = snap.data();
      const localRevision = Number(localStorage.getItem(CLOUD_REVISION) ?? -1);
      if ((remote.revision || 0) > localRevision) {
        if (remote.updatedByClient && remote.updatedByClient === clientId()) {
          localStorage.setItem(CLOUD_REVISION, String(remote.revision || 0));
          return;
        }
        const incoming = recordIncomingNotifications(remote.audit);
        if (pendingSync) {
          applyRemote({ ...mergeWorkspace(remote, readLocal()), revision: remote.revision || 0 });
          queue();
        } else {
          applyRemote(remote);
        }
        setStatus("Dados atualizados pela nuvem", "online");
        if (typeof window.onCloudSyncUpdate === "function") {
          window.onCloudSyncUpdate(incoming);
        }
      }
    }, error => {
      console.warn("Firebase: sincronização em tempo real indisponível.", error.code || error.message);
      setStatus(syncErrorStatus(error, "Offline · dados locais ativos"), "offline");
    });
    window.FirebaseSync.connected = true;
    window.__resolveFirebaseSync?.(true);
    if (pendingSync) queue();
  } catch (error) {
    console.warn("Firebase: conexão indisponível.", error.code || error.message);
    setStatus(syncErrorStatus(error, "Offline · dados locais ativos"), "offline");
    window.FirebaseSync.connected = false;
    window.__resolveFirebaseSync?.(false);
  }
}

async function start() {
  clientId();
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  import("https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js")
    .then(async ({ getAnalytics, isSupported }) => { if (await isSupported()) getAnalytics(app); })
    .catch(() => {});
  window.FirebaseSync = { queue, pushNow, connected: false, user: null };
  document.querySelector("#authButton")?.addEventListener("click", async () => {
    if (auth.currentUser) {
      await signOut(auth); setStatus("Sessão encerrada · dados locais ativos", "offline");
    } else document.querySelector("#authDialog")?.showModal();
  });
  document.querySelector("#authForm")?.addEventListener("submit", async event => {
    event.preventDefault(); const form = new FormData(event.currentTarget); const error = document.querySelector("#authError"); error.textContent = "";
    try { await signInWithEmailAndPassword(auth, form.get("email"), form.get("password")); document.querySelector("#authDialog")?.close(); }
    catch (reason) { error.textContent = authMessage(reason); }
  });
  document.querySelector("#registerButton")?.addEventListener("click", async () => {
    const form = new FormData(document.querySelector("#authForm")); const error = document.querySelector("#authError"); error.textContent = "";
    if (!form.get("email") || !form.get("password")) { error.textContent = "Informe o e-mail e a senha do primeiro usuário."; return; }
    try { await createUserWithEmailAndPassword(auth, form.get("email"), form.get("password")); document.querySelector("#authDialog")?.close(); }
    catch (reason) { error.textContent = authMessage(reason); }
  });
  onAuthStateChanged(auth, user => {
    window.FirebaseSync.user = user || null; setUser(user);
    if (!authStateResolved) { authStateResolved = true; window.__resolveFirebaseAuth?.(!!user); }
    if (user) { setStatus("Autenticado · conectando...", "syncing"); startFirestore(app,user); if (window.__entressafraAuthLocked) location.reload(); }
    else { unsubscribeSnapshot?.(); unsubscribeSnapshot=null; workspaceRef=null; window.FirebaseSync.connected=false; setStatus("Login necessário para sincronizar", "offline"); window.__resolveFirebaseSync?.(false); if (window.__entressafraAppReady) location.reload(); }
  });
}

start().catch(error => { console.warn("Firebase Auth indisponível.",error.code||error.message); setStatus("Offline · dados locais ativos","offline"); window.__resolveFirebaseSync?.(false); });
