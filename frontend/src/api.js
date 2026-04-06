const API_BASE = "/api";

async function request(path, options = {}) {
  const headers = { ...options.headers };
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  const token = localStorage.getItem("bac_token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    const detail = data?.detail ?? data ?? res.statusText;
    throw new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
  }
  return data;
}

export function login(email, password) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function register(payload) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchMe() {
  return request("/auth/me");
}

export function fetchPortal(role) {
  return request(`/portal/${role}`);
}

export function enrollBiometric(templateBase64, notes) {
  return request("/auth/biometric/enroll", {
    method: "POST",
    body: JSON.stringify({ template_base64: templateBase64, notes }),
  });
}

export function biometricStatus() {
  return request("/auth/biometric/status");
}

export function fetchFolders() {
  return request("/folders");
}

export function fetchMyAccess() {
  return request("/access/me");
}

export function grantFolderAccess(granteeEmail, folderId, level) {
  return request("/access/grant", {
    method: "POST",
    body: JSON.stringify({
      grantee_email: granteeEmail,
      folder_id: folderId,
      level,
    }),
  });
}

export function fetchChainBlocks() {
  return request("/chain/blocks");
}

export function verifyChain() {
  return request("/chain/verify");
}
