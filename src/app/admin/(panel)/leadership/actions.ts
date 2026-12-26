"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { getSiteImages, sitePhoto } from "@/lib/site-images";
import { storeImage } from "@/lib/storage";

export type LeaderFormState = { error?: string } | undefined;

async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
}

async function resolveImage(formData: FormData): Promise<{ url?: string | null; error?: string }> {
  const file = formData.get("imageFile");
  if (file instanceof File && file.size > 0) {
    try {
      return { url: await storeImage(file, "leadership") };
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Image upload failed." };
    }
  }
  if (formData.get("removeImage") === "on") {
    return { url: null };
  }
  const current = String(formData.get("currentImage") ?? "").trim();
  return { url: current || null };
}

function parseForm(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const role = String(formData.get("role") ?? "").trim();
  const orderRaw = parseInt(String(formData.get("order") ?? "0"), 10);
  const order = Number.isNaN(orderRaw) ? 0 : orderRaw;
  return { name, role, order };
}

function revalidateLeadership() {
  revalidatePath("/about");
  revalidatePath("/admin/leadership");
}

export async function createLeader(
  _prevState: LeaderFormState,
  formData: FormData
): Promise<LeaderFormState> {
  await requireSession();

  const { name, role, order } = parseForm(formData);
  if (!name || !role) {
    return { error: "Name and role are required." };
  }

  const image = await resolveImage(formData);
  if (image.error) return { error: image.error };

  try {
    await prisma.leader.create({
      data: { name, role, order, image: image.url ?? null },
    });
  } catch (e) {
    console.error(e);
    return { error: "Could not save the leader. Please try again." };
  }

  revalidateLeadership();
  redirect("/admin/leadership");
}

export async function updateLeader(
  _prevState: LeaderFormState,
  formData: FormData
): Promise<LeaderFormState> {
  await requireSession();

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing leader id." };

  const { name, role, order } = parseForm(formData);
  if (!name || !role) {
    return { error: "Name and role are required." };
  }

  const image = await resolveImage(formData);
  if (image.error) return { error: image.error };

  try {
    await prisma.leader.update({
      where: { id },
      data: { name, role, order, image: image.url ?? null },
    });
  } catch (e) {
    console.error(e);
    return { error: "Could not update the leader. Please try again." };
  }

  revalidateLeadership();
  redirect("/admin/leadership");
}

export async function deleteLeader(id: string) {
  await requireSession();
  await prisma.leader.delete({ where: { id } }).catch(() => null);
  revalidateLeadership();
}

export async function importDefaultLeaders() {
  await requireSession();
  const count = await prisma.leader.count();
  if (count > 0) return;

  const photos = await getSiteImages(["leader-praveen", "leader-regin", "leader-sayandh"]);
  await prisma.leader.createMany({
    data: [
      {
        name: "Praveen Raman",
        role: "Founder",
        image: sitePhoto(photos, "leader-praveen") ?? null,
        order: 1,
      },
      {
        name: "Regin C",
        role: "Co-Founder",
        image: sitePhoto(photos, "leader-regin") ?? null,
        order: 2,
      },
      {
        name: "Sayandh T M",
        role: "CEO, Academic Director",
        image: sitePhoto(photos, "leader-sayandh") ?? null,
        order: 3,
      },
    ],
  });

  revalidateLeadership();
}
