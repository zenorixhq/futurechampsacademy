"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { createSession, getSession } from "@/lib/session";

export type SettingsState = { error?: string; success?: string } | undefined;

export async function updateAdminCredentials(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newEmail = String(formData.get("newEmail") ?? "").trim().toLowerCase();
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!currentPassword) {
    return { error: "Current password is required to make changes." };
  }

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || !(await bcrypt.compare(currentPassword, user.passwordHash))) {
    return { error: "Current password is incorrect." };
  }

  const updates: { email?: string; passwordHash?: string } = {};

  if (newEmail && newEmail !== user.email) {
    if (!newEmail.includes("@")) {
      return { error: "Please enter a valid email address." };
    }
    const existing = await prisma.user.findUnique({ where: { email: newEmail } });
    if (existing && existing.id !== user.id) {
      return { error: "That email is already in use." };
    }
    updates.email = newEmail;
  }

  if (newPassword) {
    if (newPassword.length < 8) {
      return { error: "New password must be at least 8 characters." };
    }
    if (newPassword !== confirmPassword) {
      return { error: "New passwords do not match." };
    }
    updates.passwordHash = await bcrypt.hash(newPassword, 10);
  }

  if (!updates.email && !updates.passwordHash) {
    return { error: "Enter a new email or a new password to update." };
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: updates,
  });

  await createSession({ userId: updated.id, email: updated.email });

  return { success: "Admin credentials updated successfully." };
}
