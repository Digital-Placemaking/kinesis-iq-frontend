/**
 * Server-only client for Hansen's FastAPI councillor gateway.
 *
 * All calls run server-side (server components / server actions) so the bearer
 * token stays in an httpOnly cookie and never reaches the browser.
 */
import { cache } from "react";
import { cookies } from "next/headers";
import {
  COUNCILLOR_API_URL,
  TOKEN_COOKIE,
} from "./config";
import type { CouncillorSession, LoginResult } from "./types";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

export async function authedFetch<T>(path: string, token: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${COUNCILLOR_API_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(60_000),
    });
  } catch {
    throw new ApiError(503, `Cannot reach the councillor API at ${COUNCILLOR_API_URL}`);
  }
  if (!res.ok) {
    throw new ApiError(res.status, `${path} → ${res.status}`);
  }
  return (await res.json()) as T;
}

/** POST /login — used by the login action; does not require an existing token. */
export async function loginRequest(
  email: string,
  password: string
): Promise<LoginResult> {
  let res: Response;
  try {
    res = await fetch(`${COUNCILLOR_API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
  } catch {
    throw new ApiError(503, `Cannot reach the councillor API at ${COUNCILLOR_API_URL}`);
  }
  if (!res.ok) {
    throw new ApiError(res.status, res.status === 401 ? "Invalid credentials" : "Login failed");
  }
  return (await res.json()) as LoginResult;
}

/** Recheck assignments on each server render, including before any snapshot cache hit. */
export const getSession = cache(async (): Promise<CouncillorSession | null> => {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  if (!token) return null;
  try {
    return await authedFetch<CouncillorSession>("/profile", token);
  } catch (error) {
    if (error instanceof ApiError && [401, 403].includes(error.status)) return null;
    throw error;
  }
});
