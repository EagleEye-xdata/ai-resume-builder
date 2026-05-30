import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { UserModel } from "@/server/models/user.model";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
};

const accessCookie = "arb_access";
const refreshCookie = "arb_refresh";

function requireSecret(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not configured.`);
  }
  return value;
}

function signAccessToken(user: AuthUser) {
  return jwt.sign(user, requireSecret("JWT_ACCESS_SECRET"), { expiresIn: "20m" });
}

function signRefreshToken(user: AuthUser) {
  return jwt.sign({ id: user.id }, requireSecret("JWT_REFRESH_SECRET"), {
    expiresIn: "30d",
  });
}

export async function setSession(user: AuthUser) {
  const cookieStore = await cookies();
  cookieStore.set(accessCookie, signAccessToken(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 20,
  });
  cookieStore.set(refreshCookie, signRefreshToken(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(accessCookie);
  cookieStore.delete(refreshCookie);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(accessCookie)?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, requireSecret("JWT_ACCESS_SECRET")) as AuthUser;
  } catch {
    return null;
  }
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function signup(input: {
  name: string;
  email: string;
  password: string;
}) {
  const existing = await UserModel.findOne({ email: input.email.toLowerCase() });
  if (existing) {
    throw new Error("An account with this email already exists.");
  }

  const passwordHash = await bcrypt.hash(input.password, 10);
  const user = await UserModel.create({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash,
  });

  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
  };
}

export async function login(input: { email: string; password: string }) {
  const user = await UserModel.findOne({ email: input.email.toLowerCase() });
  if (!user) {
    throw new Error("Invalid email or password.");
  }
  const valid = await bcrypt.compare(input.password, user.passwordHash);
  if (!valid) {
    throw new Error("Invalid email or password.");
  }
  user.lastLoginAt = new Date();
  await user.save();
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
  };
}
