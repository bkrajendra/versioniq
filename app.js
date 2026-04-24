const STORAGE_KEY = "versioniq.instances.v1";
const SELECTED_INSTANCE_KEY = "versioniq.selectedInstanceId.v1";

function uid() {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

function normalizeUrl(url) {
  const trimmed = (url || "").trim();
  return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
}

function normalizePath(path) {
  const p = (path || "").trim();
  if (!p) return "";
  if (!p.startsWith("/")) return `/${p}`;
  return p;
}

function joinUrl(baseUrl, contextPath, actuatorPath) {
  const base = normalizeUrl(baseUrl);
  const ctx = normalizePath(contextPath);
  const act = normalizePath(actuatorPath || "/actuator/info");
  return `${base}${ctx}${act}`;
}

function formatTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString();
}

function safeJsonStringify(value) {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

function toast(message, variant = "info") {
  const host = document.getElementById("toastHost");
  const el = document.createElement("div");
  const alertClass =
    variant === "success"
      ? "alert-success"
      : variant === "error"
        ? "alert-error"
        : variant === "warning"
          ? "alert-warning"
          : "alert-info";

  el.className = `alert ${alertClass} shadow`;
  el.innerHTML = `<span class="text-sm">${escapeHtml(message)}</span>`;
  host.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function loadInstances() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveInstances(instances) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(instances));
}

function getSelectedInstanceId() {
  return localStorage.getItem(SELECTED_INSTANCE_KEY) || "";
}

function setSelectedInstanceId(id) {
  localStorage.setItem(SELECTED_INSTANCE_KEY, id);
}

function ensureSeedData(instances) {
  if (instances.length > 0) return instances;

  const seeded = [
    {
      "id": "mocojjhu_ptsgnhl",
      "name": "app-cloud-1",
      "baseUrl": "https://app-cloud-1.confluxsys.uk",
      "username": "PBULE",
      "password": "xxx",
      "services": [
        {
          "id": "mocojjhu_gsvqdq1",
          "name": "base-service",
          "contextPath": "/iamselfservice",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocojjhu_jijbcx8",
          "name": "iam-rolestudio",
          "contextPath": "/iamws/rolelcm",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocojt64_kk8ycb0",
          "name": "iap-datacollection",
          "contextPath": "/iamws/adc",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocolc1i_dmchta3",
          "name": "base-ui",
          "contextPath": "/iamselfservice",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocolk3b_d13a6r1",
          "name": "dsp-ui",
          "contextPath": "/iamselfservice-dsp",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpekw0_1ejp8ch",
          "name": "ia-ui",
          "contextPath": "/iamselfservice-ia",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpf3mz_julm6xc",
          "name": "studios-ui",
          "contextPath": "/iamselfservice-studios",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpfbhu_h8wz7um",
          "name": "dsp-service",
          "contextPath": "/iamws/accessrevalidation",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpghr4_2rr5dmi",
          "name": "dsp-batch",
          "contextPath": "/iamws/accessrevalidation/administration",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocphatv_gsrvlbb",
          "name": "iam-entstudio",
          "contextPath": "/iamws/pset",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpibez_jwt2jmi",
          "name": "iap-dat",
          "contextPath": "/iamws/data/acquisition",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpiwzu_udu8qy3",
          "name": "iap-datapublishing",
          "contextPath": "/iamws/data/publishing",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpjdnu_zzjb9ng",
          "name": "iap-dataservices",
          "contextPath": "/iamws/adc/ds",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpjucr_2ul1rlb",
          "name": "iap-governance",
          "contextPath": "/iamws/governance",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpk8eb_4xbmemn",
          "name": "studios-processing",
          "contextPath": "/iamws/adc/processing/studios",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpko4y_akv3dga",
          "name": "ia-processing",
          "contextPath": "/iamws/adc/processing/ia",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpl2qf_du2fhg5",
          "name": "cag-action",
          "contextPath": "/iamws/cag/action",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocplopm_auhdfuu",
          "name": "cag-event",
          "contextPath": "/iamws/cag/event",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpm27q_jv448b0",
          "name": "cag-task",
          "contextPath": "/iamws/cag/task",
          "actuatorPath": "/actuator/info"
        },
        {
          "id": "mocpmdrx_vxf2nxv",
          "name": "cag-common",
          "contextPath": "/iamws/cag",
          "actuatorPath": "/actuator/info"
        }
      ]
    },
  ];

  saveInstances(seeded);
  setSelectedInstanceId(seeded[0].id);
  return seeded;
}

async function fetchActuatorInfo({ url, username, password, signal }) {
  const res = await fetch("/api/proxy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, username, password }),
    signal,
  });

  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }

  if (!res.ok) {
    const details = (json && (json.details || json.error)) || text || `${res.status} ${res.statusText}`;
    const err = new Error(details);
    err.status = res.status;
    err.statusText = res.statusText;
    err.body = json ?? text;
    throw err;
  }

  return json;
}

function pickBuildInfo(actuatorJson) {
  const build = actuatorJson?.build ?? {};
  return {
    version: build.version ?? "",
    buildNumber: build.buildNumber ?? "",
    artifact: build.artifact ?? "",
    name: build.name ?? "",
    time: build.time ?? "",
    group: build.group ?? "",
  };
}

const els = {
  instanceSelect: document.getElementById("instanceSelect"),
  refreshBtn: document.getElementById("refreshBtn"),
  settingsBtn: document.getElementById("settingsBtn"),
  serviceSearch: document.getElementById("serviceSearch"),
  emptyState: document.getElementById("emptyState"),
  emptyStateAddBtn: document.getElementById("emptyStateAddBtn"),
  dashboard: document.getElementById("dashboard"),
  serviceGrid: document.getElementById("serviceGrid"),
  instanceMeta: document.getElementById("instanceMeta"),
  lastUpdated: document.getElementById("lastUpdated"),
  copyInstanceBtn: document.getElementById("copyInstanceBtn"),

  settingsModal: document.getElementById("settingsModal"),
  instanceList: document.getElementById("instanceList"),
  addInstanceBtn: document.getElementById("addInstanceBtn"),
  deleteInstanceBtn: document.getElementById("deleteInstanceBtn"),
  saveInstanceBtn: document.getElementById("saveInstanceBtn"),
  selectedInstanceHint: document.getElementById("selectedInstanceHint"),
  instanceName: document.getElementById("instanceName"),
  instanceBaseUrl: document.getElementById("instanceBaseUrl"),
  instanceUser: document.getElementById("instanceUser"),
  instancePass: document.getElementById("instancePass"),
  addServiceBtn: document.getElementById("addServiceBtn"),
  servicesTableBody: document.getElementById("servicesTableBody"),
  exportBtn: document.getElementById("exportBtn"),
  importInput: document.getElementById("importInput"),

  detailsModal: document.getElementById("detailsModal"),
  detailsTitle: document.getElementById("detailsTitle"),
  detailsSubtitle: document.getElementById("detailsSubtitle"),
  detailsUrl: document.getElementById("detailsUrl"),
  detailsJson: document.getElementById("detailsJson"),
  copyCurlBtn: document.getElementById("copyCurlBtn"),
  copyJsonBtn: document.getElementById("copyJsonBtn"),
};

let state = {
  instances: ensureSeedData(loadInstances()),
  selectedInstanceId: "",
  settingsSelectedInstanceId: "",
  lastFetch: new Map(),
  abortController: null,
  serviceSearchQuery: "",
  details: {
    url: "",
    json: null,
    curl: "",
  },
};

function matchesServiceQuery(service, query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return true;
  const hay = `${service?.name || ""} ${service?.contextPath || ""} ${service?.actuatorPath || ""}`.toLowerCase();
  return hay.includes(q);
}

function filteredServices(inst) {
  const svcs = inst?.services || [];
  return svcs.filter((s) => matchesServiceQuery(s, state.serviceSearchQuery));
}

function initState() {
  const selected = getSelectedInstanceId();
  const exists = state.instances.some((i) => i.id === selected);
  state.selectedInstanceId = exists ? selected : (state.instances[0]?.id ?? "");
  setSelectedInstanceId(state.selectedInstanceId);
}

function currentInstance() {
  return state.instances.find((i) => i.id === state.selectedInstanceId) || null;
}

function instanceForSettings() {
  return state.instances.find((i) => i.id === state.settingsSelectedInstanceId) || null;
}

function persist() {
  saveInstances(state.instances);
}

function renderInstanceSelect() {
  els.instanceSelect.innerHTML = "";
  for (const inst of state.instances) {
    const opt = document.createElement("option");
    opt.value = inst.id;
    opt.textContent = inst.name || "(unnamed instance)";
    els.instanceSelect.appendChild(opt);
  }
  els.instanceSelect.value = state.selectedInstanceId || "";
}

function setDashboardVisibility() {
  const hasInstances = state.instances.length > 0;
  els.emptyState.classList.toggle("hidden", hasInstances);
  els.dashboard.classList.toggle("hidden", !hasInstances);
}

function renderInstanceMeta() {
  const inst = currentInstance();
  if (!inst) {
    els.instanceMeta.textContent = "";
    return;
  }
  const svcCount = inst.services?.length ?? 0;
  els.instanceMeta.textContent = `${inst.name} • ${normalizeUrl(inst.baseUrl)} • ${svcCount} service${svcCount === 1 ? "" : "s"}`;
}

function serviceCardSkeleton(service) {
  const wrap = document.createElement("div");
  wrap.className = "card bg-base-100 border border-base-300 rounded-2xl";
  wrap.innerHTML = `
    <div class="card-body gap-3">
      <div class="flex items-start justify-between gap-3">
        <div class="space-y-1 min-w-0">
          <div class="text-sm font-semibold truncate">${escapeHtml(service.name || "(unnamed service)")}</div>
          <div class="text-xs text-base-content/60 font-mono truncate">${escapeHtml(service.contextPath || "/")}</div>
        </div>
        <div class="badge badge-outline text-xs">Loading</div>
      </div>
      <div class="space-y-2">
        <div class="skeleton h-4 w-2/3"></div>
        <div class="skeleton h-3 w-1/2"></div>
        <div class="skeleton h-3 w-3/4"></div>
      </div>
      <div class="card-actions justify-between items-center pt-2">
        <button class="btn btn-ghost btn-xs" data-action="details">Details</button>
        <button class="btn btn-outline btn-xs" data-action="copy">Copy URL</button>
      </div>
    </div>
  `;
  return wrap;
}

function serviceCardError(service, url, error) {
  const wrap = document.createElement("div");
  wrap.className = "card bg-base-100 border border-error/30 rounded-2xl";
  const statusLine =
    error?.status ? `HTTP ${error.status}${error.statusText ? ` ${error.statusText}` : ""}` : "Request failed";

  wrap.innerHTML = `
    <div class="card-body gap-3">
      <div class="flex items-start justify-between gap-3">
        <div class="space-y-1 min-w-0">
          <div class="text-sm font-semibold truncate">${escapeHtml(service.name || "(unnamed service)")}</div>
          <div class="text-xs text-base-content/60 font-mono truncate">${escapeHtml(service.contextPath || "/")}</div>
        </div>
        <div class="badge badge-error badge-outline text-xs">Error</div>
      </div>

      <div class="rounded-xl bg-error/5 border border-error/15 p-3">
        <div class="text-xs font-medium text-error">${escapeHtml(statusLine)}</div>
        <div class="mt-1 text-xs text-base-content/70 break-words">${escapeHtml(error?.message || "")}</div>
      </div>

      <div class="card-actions justify-between items-center pt-2">
        <button class="btn btn-ghost btn-xs" data-action="details">Details</button>
        <button class="btn btn-outline btn-xs" data-action="copy">Copy URL</button>
      </div>
    </div>
  `;

  wireCardActions({ wrap, service, url, responseJson: error?.body ?? null, error });
  return wrap;
}

function serviceCardSuccess(service, url, actuatorJson) {
  const build = pickBuildInfo(actuatorJson);
  const version = build.version || "(unknown)";

  const wrap = document.createElement("div");
  wrap.className = "card bg-base-100 border border-base-300 rounded-2xl";
  wrap.innerHTML = `
    <div class="card-body gap-3">
      <div class="flex items-start justify-between gap-3">
        <div class="space-y-1 min-w-0">
          <div class="text-sm font-semibold truncate">${escapeHtml(service.name || "(unnamed service)")}</div>
          <div class="text-xs text-base-content/60 font-mono truncate">${escapeHtml(service.contextPath || "/")}</div>
        </div>
        <div class="badge badge-success badge-outline text-xs">OK</div>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div class="text-xs text-base-content/60">Version</div>
          <div class="text-sm font-semibold">${escapeHtml(version)}</div>
        </div>
        <div class="flex items-center justify-between gap-2">
          <div class="text-xs text-base-content/60">Build</div>
          <div class="text-xs font-mono">${escapeHtml(build.buildNumber || "-")}</div>
        </div>
        <div class="flex items-center justify-between gap-2">
          <div class="text-xs text-base-content/60">Built</div>
          <div class="text-xs">${escapeHtml(build.time ? formatTime(build.time) : "-")}</div>
        </div>
      </div>

      <div class="card-actions justify-between items-center pt-2">
        <button class="btn btn-ghost btn-xs" data-action="details">Details</button>
        <button class="btn btn-outline btn-xs" data-action="copy">Copy URL</button>
      </div>
    </div>
  `;

  wireCardActions({ wrap, service, url, responseJson: actuatorJson, error: null });
  return wrap;
}

function wireCardActions({ wrap, service, url, responseJson, error }) {
  const detailsBtn = wrap.querySelector('[data-action="details"]');
  const copyBtn = wrap.querySelector('[data-action="copy"]');
  detailsBtn?.addEventListener("click", () => openDetails({ service, url, responseJson, error }));
  copyBtn?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(url);
    toast("Copied URL", "success");
  });
}

function openDetails({ service, url, responseJson, error }) {
  const inst = currentInstance();
  if (!inst) return;

  const username = inst.username || "";
  const password = inst.password || "";
  const curl = `curl -X GET '${url}' -u ${username}:${password}`;

  state.details = { url, json: responseJson, curl };

  els.detailsTitle.textContent = service.name || "Service details";
  els.detailsSubtitle.textContent = `${inst.name} • ${service.contextPath || "/"}`;
  els.detailsUrl.textContent = url;
  els.detailsJson.textContent = safeJsonStringify(
    error ? { error: error.message, status: error.status, body: responseJson } : responseJson,
  );

  els.detailsModal.showModal();
}

function renderServiceGridSkeleton(inst) {
  els.serviceGrid.innerHTML = "";
  const svcs = filteredServices(inst);
  if (svcs.length === 0) {
    els.serviceGrid.innerHTML = `
      <div class="rounded-2xl border border-base-300 bg-base-100 p-6 sm:col-span-2 lg:col-span-3">
        <div class="text-sm font-semibold">No matches</div>
        <div class="mt-1 text-sm text-base-content/70">Try a different search.</div>
      </div>
    `;
    return;
  }

  for (const svc of svcs) {
    const url = joinUrl(inst.baseUrl, svc.contextPath, svc.actuatorPath);
    const card = serviceCardSkeleton(svc);
    wireCardActions({ wrap: card, service: svc, url, responseJson: null, error: null });
    els.serviceGrid.appendChild(card);
  }
}

async function refreshDashboard() {
  const inst = currentInstance();
  setDashboardVisibility();
  renderInstanceMeta();
  renderInstanceSelect();

  if (!inst) return;

  if (!inst.baseUrl || !inst.username) {
    toast("Fill in base URL + credentials in Settings.", "warning");
  }

  if (!inst.services || inst.services.length === 0) {
    els.serviceGrid.innerHTML = `
      <div class="rounded-2xl border border-base-300 bg-base-100 p-6 sm:col-span-2 lg:col-span-3">
        <div class="text-sm font-semibold">No services</div>
        <div class="mt-1 text-sm text-base-content/70">Add services for this instance in Settings.</div>
      </div>
    `;
    return;
  }

  state.abortController?.abort();
  state.abortController = new AbortController();
  const { signal } = state.abortController;

  renderServiceGridSkeleton(inst);

  const updates = [];
  // Fetch all services (even if currently filtered out), so clearing search is instant.
  for (const svc of inst.services || []) {
    const url = joinUrl(inst.baseUrl, svc.contextPath, svc.actuatorPath);
    updates.push(
      (async () => {
        try {
          const json = await fetchActuatorInfo({
            url,
            username: inst.username,
            password: inst.password,
            signal,
          });
          state.lastFetch.set(svc.id, { ok: true, url, json, at: Date.now() });
        } catch (err) {
          if (err?.name === "AbortError") return;
          state.lastFetch.set(svc.id, { ok: false, url, error: err, at: Date.now() });
        }
      })(),
    );
  }

  await Promise.allSettled(updates);

  els.serviceGrid.innerHTML = "";
  const svcs = filteredServices(inst);
  if (svcs.length === 0) {
    els.serviceGrid.innerHTML = `
      <div class="rounded-2xl border border-base-300 bg-base-100 p-6 sm:col-span-2 lg:col-span-3">
        <div class="text-sm font-semibold">No matches</div>
        <div class="mt-1 text-sm text-base-content/70">Try a different search.</div>
      </div>
    `;
    els.lastUpdated.textContent = `Updated ${new Date().toLocaleTimeString()}`;
    return;
  }

  for (const svc of svcs) {
    const rec = state.lastFetch.get(svc.id);
    const url = joinUrl(inst.baseUrl, svc.contextPath, svc.actuatorPath);
    if (!rec) {
      els.serviceGrid.appendChild(serviceCardError(svc, url, new Error("No response")));
      continue;
    }
    if (rec.ok) {
      els.serviceGrid.appendChild(serviceCardSuccess(svc, rec.url, rec.json));
    } else {
      els.serviceGrid.appendChild(serviceCardError(svc, rec.url, rec.error));
    }
  }

  els.lastUpdated.textContent = `Updated ${new Date().toLocaleTimeString()}`;
}

function renderSettingsInstanceList() {
  els.instanceList.innerHTML = "";

  for (const inst of state.instances) {
    const btn = document.createElement("button");
    const selected = inst.id === state.settingsSelectedInstanceId;
    btn.className = `btn btn-sm w-full justify-between ${selected ? "btn-primary" : "btn-ghost"} `;
    btn.innerHTML = `
      <span class="truncate text-left">${escapeHtml(inst.name || "(unnamed)")}</span>
      <span class="text-xs opacity-70">${(inst.services?.length ?? 0).toString()}</span>
    `;
    btn.addEventListener("click", () => {
      state.settingsSelectedInstanceId = inst.id;
      renderSettings();
    });
    els.instanceList.appendChild(btn);
  }
}

function renderSettingsForm() {
  const inst = instanceForSettings();
  const disabled = !inst;

  els.deleteInstanceBtn.disabled = disabled;
  els.saveInstanceBtn.disabled = disabled;
  els.addServiceBtn.disabled = disabled;
  els.instanceName.disabled = disabled;
  els.instanceBaseUrl.disabled = disabled;
  els.instanceUser.disabled = disabled;
  els.instancePass.disabled = disabled;

  if (!inst) {
    els.selectedInstanceHint.textContent = "Select an instance on the left to edit.";
    els.instanceName.value = "";
    els.instanceBaseUrl.value = "";
    els.instanceUser.value = "";
    els.instancePass.value = "";
    els.servicesTableBody.innerHTML = "";
    return;
  }

  els.selectedInstanceHint.textContent = inst.id === state.selectedInstanceId ? "This is the active dashboard instance." : "";
  els.instanceName.value = inst.name || "";
  els.instanceBaseUrl.value = inst.baseUrl || "";
  els.instanceUser.value = inst.username || "";
  els.instancePass.value = inst.password || "";

  els.servicesTableBody.innerHTML = "";
  for (const svc of inst.services || []) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input class="input input-bordered input-sm w-full bg-base-100" data-field="name" value="${escapeHtml(svc.name || "")}"/></td>
      <td><input class="input input-bordered input-sm w-full bg-base-100 font-mono" data-field="contextPath" value="${escapeHtml(svc.contextPath || "")}"/></td>
      <td><input class="input input-bordered input-sm w-full bg-base-100 font-mono" data-field="actuatorPath" value="${escapeHtml(svc.actuatorPath || "/actuator/info")}"/></td>
      <td class="text-right">
        <button class="btn btn-ghost btn-xs text-error" data-action="delete">Remove</button>
      </td>
    `;

    tr.querySelector('[data-action="delete"]')?.addEventListener("click", () => {
      inst.services = (inst.services || []).filter((s) => s.id !== svc.id);
      persist();
      renderSettings();
      toast("Service removed", "success");
    });

    for (const input of tr.querySelectorAll("input[data-field]")) {
      input.addEventListener("input", (e) => {
        const field = e.target.getAttribute("data-field");
        svc[field] = e.target.value;
        persist();
      });
    }

    els.servicesTableBody.appendChild(tr);
  }
}

function renderSettings() {
  renderSettingsInstanceList();
  renderSettingsForm();
}

function openSettings({ focusInstanceId } = {}) {
  if (state.instances.length === 0) {
    state.settingsSelectedInstanceId = "";
  } else {
    state.settingsSelectedInstanceId = focusInstanceId || state.selectedInstanceId || state.instances[0].id;
  }
  renderSettings();
  els.settingsModal.showModal();
}

function addInstance() {
  const inst = {
    id: uid(),
    name: `app-${state.instances.length + 1}`,
    baseUrl: "",
    username: "",
    password: "",
    services: [],
  };
  state.instances.unshift(inst);
  persist();
  state.settingsSelectedInstanceId = inst.id;
  if (!state.selectedInstanceId) {
    state.selectedInstanceId = inst.id;
    setSelectedInstanceId(inst.id);
  }
  renderInstanceSelect();
  setDashboardVisibility();
  renderSettings();
  toast("Instance added", "success");
}

function saveInstanceEdits() {
  const inst = instanceForSettings();
  if (!inst) return;
  inst.name = (els.instanceName.value || "").trim();
  inst.baseUrl = normalizeUrl(els.instanceBaseUrl.value);
  inst.username = (els.instanceUser.value || "").trim();
  inst.password = els.instancePass.value || "";

  persist();
  renderInstanceSelect();
  renderInstanceMeta();
  toast("Saved", "success");
}

function deleteSelectedInstance() {
  const inst = instanceForSettings();
  if (!inst) return;

  const idx = state.instances.findIndex((i) => i.id === inst.id);
  if (idx >= 0) state.instances.splice(idx, 1);
  persist();

  if (state.selectedInstanceId === inst.id) {
    state.selectedInstanceId = state.instances[0]?.id ?? "";
    setSelectedInstanceId(state.selectedInstanceId);
  }

  state.settingsSelectedInstanceId = state.instances[0]?.id ?? "";
  renderInstanceSelect();
  setDashboardVisibility();
  renderSettings();
  toast("Instance deleted", "success");
}

function addServiceToSelectedInstance() {
  const inst = instanceForSettings();
  if (!inst) return;
  inst.services = inst.services || [];
  inst.services.push({
    id: uid(),
    name: `service-${(inst.services.length + 1).toString().padStart(2, "0")}`,
    contextPath: "",
    actuatorPath: "/actuator/info",
  });
  persist();
  renderSettings();
  toast("Service added", "success");
}

async function exportJson() {
  const blob = new Blob([JSON.stringify(state.instances, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "versioniq-instances.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast("Exported JSON", "success");
}

async function importJsonFile(file) {
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (!Array.isArray(parsed)) throw new Error("JSON must be an array of instances.");

  const normalized = parsed.map((inst) => ({
    id: inst.id || uid(),
    name: inst.name || "",
    baseUrl: normalizeUrl(inst.baseUrl || ""),
    username: inst.username || "",
    password: inst.password || "",
    services: Array.isArray(inst.services)
      ? inst.services.map((s) => ({
        id: s.id || uid(),
        name: s.name || "",
        contextPath: s.contextPath || "",
        actuatorPath: s.actuatorPath || "/actuator/info",
      }))
      : [],
  }));

  state.instances = normalized;
  persist();
  state.selectedInstanceId = state.instances[0]?.id ?? "";
  setSelectedInstanceId(state.selectedInstanceId);
  renderInstanceSelect();
  setDashboardVisibility();
  renderInstanceMeta();
  toast("Imported", "success");
}

async function copyInstanceUrls() {
  const inst = currentInstance();
  if (!inst) return;
  const lines = (inst.services || []).map((svc) => {
    const url = joinUrl(inst.baseUrl, svc.contextPath, svc.actuatorPath);
    return `${svc.name || ""}\t${url}`;
  });
  await navigator.clipboard.writeText(lines.join("\n"));
  toast("Copied URLs list", "success");
}

function wireEvents() {
  els.instanceSelect.addEventListener("change", () => {
    state.selectedInstanceId = els.instanceSelect.value;
    setSelectedInstanceId(state.selectedInstanceId);
    refreshDashboard();
  });

  els.refreshBtn.addEventListener("click", () => refreshDashboard());
  els.settingsBtn.addEventListener("click", () => openSettings({ focusInstanceId: state.selectedInstanceId }));
  els.emptyStateAddBtn.addEventListener("click", () => openSettings({ focusInstanceId: state.selectedInstanceId }));
  els.copyInstanceBtn.addEventListener("click", () => copyInstanceUrls());
  els.serviceSearch?.addEventListener("input", () => {
    state.serviceSearchQuery = els.serviceSearch.value || "";
    refreshDashboard();
  });

  els.addInstanceBtn.addEventListener("click", () => addInstance());
  els.saveInstanceBtn.addEventListener("click", () => saveInstanceEdits());
  els.deleteInstanceBtn.addEventListener("click", () => deleteSelectedInstance());
  els.addServiceBtn.addEventListener("click", () => addServiceToSelectedInstance());

  els.exportBtn.addEventListener("click", (e) => {
    e.preventDefault();
    exportJson();
  });

  els.importInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      await importJsonFile(file);
      openSettings({ focusInstanceId: state.selectedInstanceId });
    } catch (err) {
      toast(err?.message || "Import failed", "error");
    }
  });

  els.copyCurlBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(state.details.curl || "");
    toast("Copied curl", "success");
  });
  els.copyJsonBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(safeJsonStringify(state.details.json));
    toast("Copied JSON", "success");
  });
}

function main() {
  initState();
  renderInstanceSelect();
  setDashboardVisibility();
  renderInstanceMeta();
  wireEvents();
  refreshDashboard();
}

main();

