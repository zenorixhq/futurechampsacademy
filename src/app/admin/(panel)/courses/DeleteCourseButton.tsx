"use client";

import React from "react";

export default function DeleteCourseButton({ action }: { action: () => Promise<void> }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm("Delete this course? This cannot be undone.")) {
          e.preventDefault();
        }
      }}
    >
      <button type="submit" className="adminBtn adminBtnDanger adminBtnSmall">
        Delete
      </button>
    </form>
  );
}
