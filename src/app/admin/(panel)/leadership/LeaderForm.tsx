"use client";

import React, { useActionState, useState } from "react";
import type { Leader } from "@prisma/client";
import { compressImageFile } from "@/lib/compress-image";
import type { LeaderFormState } from "./actions";

type LeaderFormProps = {
  action: (prevState: LeaderFormState, formData: FormData) => Promise<LeaderFormState>;
  leader?: Leader;
};

export default function LeaderForm({ action, leader }: LeaderFormProps) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [imageNote, setImageNote] = useState<string | null>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const original = input.files?.[0];
    if (!original) {
      setImageNote(null);
      return;
    }

    try {
      const compressed = await compressImageFile(original);
      if (compressed !== original && typeof DataTransfer !== "undefined") {
        const dt = new DataTransfer();
        dt.items.add(compressed);
        input.files = dt.files;
        const origMb = (original.size / 1024 / 1024).toFixed(2);
        const compMb = (compressed.size / 1024 / 1024).toFixed(2);
        setImageNote(`Auto-compressed: ${origMb} MB → ${compMb} MB`);
      } else {
        const origMb = (original.size / 1024 / 1024).toFixed(2);
        setImageNote(`Ready to upload (${origMb} MB)`);
      }
    } catch {
      setImageNote(null);
    }
  };

  return (
    <form action={formAction}>
      {state?.error && <p className="adminFormError">{state.error}</p>}
      {leader && <input type="hidden" name="id" value={leader.id} />}

      <div className="adminField">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          className="adminInput"
          defaultValue={leader?.name ?? ""}
          placeholder="e.g. Praveen Raman"
          required
        />
      </div>

      <div className="adminField">
        <label htmlFor="role">Role / Title</label>
        <input
          id="role"
          name="role"
          className="adminInput"
          defaultValue={leader?.role ?? ""}
          placeholder="e.g. Founder"
          required
        />
      </div>

      <div className="adminField">
        <label htmlFor="imageFile">Portrait Photo (optional)</label>
        {leader?.image && (
          <div style={{ marginBottom: 8 }}>
            <img src={leader.image} alt="" className="adminThumb" />
            <input type="hidden" name="currentImage" value={leader.image} />
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                marginTop: 8,
                cursor: "pointer",
              }}
            >
              <input type="checkbox" name="removeImage" />
              <span className="adminMuted">Remove current photo</span>
            </label>
          </div>
        )}
        <input
          id="imageFile"
          name="imageFile"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="adminInput"
          onChange={handleImageChange}
        />
        <span className="adminMuted">
          {imageNote ?? "JPEG, PNG or WebP — large images are automatically compressed before upload."}
        </span>
      </div>

      <div className="adminField">
        <label htmlFor="order">Display Order (lower numbers appear first)</label>
        <input
          id="order"
          name="order"
          type="number"
          className="adminInput"
          defaultValue={leader?.order ?? 0}
        />
      </div>

      <button type="submit" className="adminBtn" disabled={pending}>
        {pending ? "Saving…" : leader ? "Save changes" : "Add leader"}
      </button>
    </form>
  );
}
