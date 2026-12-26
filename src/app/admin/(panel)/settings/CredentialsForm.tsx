"use client";

import React, { useActionState } from "react";
import type { SettingsState } from "./actions";

type CredentialsFormProps = {
  currentEmail: string;
  action: (prevState: SettingsState, formData: FormData) => Promise<SettingsState>;
};

export default function CredentialsForm({ currentEmail, action }: CredentialsFormProps) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction}>
      {state?.error && <p className="adminFormError">{state.error}</p>}
      {state?.success && (
        <p style={{ color: "var(--admin-accent)", fontSize: 13, margin: "0 0 16px" }}>
          {state.success}
        </p>
      )}

      <div className="adminField">
        <label htmlFor="newEmail">Admin Email</label>
        <input
          id="newEmail"
          name="newEmail"
          type="email"
          className="adminInput"
          defaultValue={currentEmail}
          required
        />
      </div>

      <div className="adminField">
        <label htmlFor="currentPassword">Current Password</label>
        <input
          id="currentPassword"
          name="currentPassword"
          type="password"
          className="adminInput"
          required
          autoComplete="current-password"
        />
      </div>

      <div className="adminField">
        <label htmlFor="newPassword">New Password (leave blank to keep current)</label>
        <input
          id="newPassword"
          name="newPassword"
          type="password"
          className="adminInput"
          autoComplete="new-password"
          minLength={8}
        />
      </div>

      <div className="adminField">
        <label htmlFor="confirmPassword">Confirm New Password</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          className="adminInput"
          autoComplete="new-password"
        />
      </div>

      <button type="submit" className="adminBtn" disabled={pending}>
        {pending ? "Updating…" : "Update credentials"}
      </button>
    </form>
  );
}
