const API_URL = import.meta.env.VITE_API_URL;

// Works with both error formats: { error: "..." } and { error: { code, message } }
export const errorMessage = (data) => data?.error?.message ?? data?.error;

export async function loginUser(email, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
}

export async function registerUser(firstName, lastName, email, password) {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ first_name: firstName, last_name: lastName, email, password }),
    });

    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
}

export async function getMe(token) {
    const response = await fetch(`${API_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
}

export async function logoutUser(token) {
    const response = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
}

export async function forgotPassword(email) {
    const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
    });

    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
}

export async function resetPassword(token, newPassword) {
    const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ newPassword }),
    });

    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
}