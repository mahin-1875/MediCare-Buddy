export const DEMO_EMAIL = "demo@medicarebuddy.com";
export const DEMO_PASSWORD = "Demo@1234";

const USERS_KEY = "mcb_users";
const SESSION_KEY = "mcb_session";

export type DemoUser = {
  name: string;
  email: string;
  password: string;
  role: string;
};

export type Session = {
  name: string;
  email: string;
  role: string;
};

type Result = { ok: true } | { ok: false; error: string };

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function getUsers(): DemoUser[] {
  return read<DemoUser[]>(USERS_KEY, []);
}

export function registerUser(user: DemoUser): Result {
  const users = getUsers();
  const email = user.email.trim().toLowerCase();

  if (users.some((u) => u.email === email)) {
    return {
      ok: false,
      error: "An account with this email already exists. Please log in.",
    };
  }

  window.localStorage.setItem(
    USERS_KEY,
    JSON.stringify([...users, { ...user, email }])
  );
  return { ok: true };
}

export function loginUser(email: string, password: string): Result {
  const found = getUsers().find((u) => u.email === email.trim().toLowerCase());

  if (!found) {
    return {
      ok: false,
      error: "No account found for this email. Please register first.",
    };
  }
  if (found.password !== password) {
    return { ok: false, error: "Incorrect password. Please try again." };
  }

  const session: Session = {
    name: found.name,
    email: found.email,
    role: found.role,
  };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true };
}

export function getSession(): Session | null {
  return read<Session | null>(SESSION_KEY, null);
}

export function logout() {
  window.localStorage.removeItem(SESSION_KEY);
}