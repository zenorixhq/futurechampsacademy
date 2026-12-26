"use client";

import React, { useActionState, useState } from "react";
import type { Course } from "@prisma/client";
import { parseCurriculum, slugify, type CourseModule } from "@/lib/courses";
import { compressImageFile } from "@/lib/compress-image";
import type { CourseFormState } from "./actions";

type CourseFormProps = {
  action: (prevState: CourseFormState, formData: FormData) => Promise<CourseFormState>;
  course?: Course;
};

type EditableModule = {
  title: string;
  pointsText: string;
  assignment: string;
};

function toEditable(modules: CourseModule[]): EditableModule[] {
  return modules.map((m) => ({
    title: m.title,
    pointsText: m.points.join("\n"),
    assignment: m.assignment ?? "",
  }));
}

export default function CourseForm({ action, course }: CourseFormProps) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [title, setTitle] = useState(course?.title ?? "");
  const [slug, setSlug] = useState(course?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(course));
  const [imageNote, setImageNote] = useState<string | null>(null);
  const [modules, setModules] = useState<EditableModule[]>(() =>
    course ? toEditable(parseCurriculum(course.curriculum)) : []
  );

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

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugEdited) {
      setSlug(slugify(value));
    }
  };

  const addModule = () => {
    setModules((prev) => [...prev, { title: "", pointsText: "", assignment: "" }]);
  };

  const updateModule = (idx: number, patch: Partial<EditableModule>) => {
    setModules((prev) => prev.map((m, i) => (i === idx ? { ...m, ...patch } : m)));
  };

  const removeModule = (idx: number) => {
    setModules((prev) => prev.filter((_, i) => i !== idx));
  };

  const moveModule = (idx: number, dir: -1 | 1) => {
    setModules((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const serializedCurriculum = JSON.stringify(
    modules
      .map((m) => ({
        title: m.title.trim(),
        points: m.pointsText
          .split("\n")
          .map((p) => p.trim())
          .filter(Boolean),
        ...(m.assignment.trim() ? { assignment: m.assignment.trim() } : {}),
      }))
      .filter((m) => m.title)
  );

  return (
    <form action={formAction}>
      {state?.error && <p className="adminFormError">{state.error}</p>}
      {course && <input type="hidden" name="id" value={course.id} />}
      <input type="hidden" name="curriculumJson" value={serializedCurriculum} />

      <div className="adminField">
        <label htmlFor="title">Course Title</label>
        <input
          id="title"
          name="title"
          className="adminInput"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="e.g. Diploma in Sports Digital Marketing & Multimedia"
          required
        />
      </div>

      <div className="adminField">
        <label htmlFor="slug">URL Slug</label>
        <input
          id="slug"
          name="slug"
          className="adminInput"
          value={slug}
          onChange={(e) => {
            setSlugEdited(true);
            setSlug(e.target.value);
          }}
          placeholder="diploma-in-sports-digital-marketing"
          required
        />
        <span className="adminMuted">
          Used in the page URL: /course/{slug || "your-course-slug"}
        </span>
      </div>

      <div className="adminField">
        <label htmlFor="subtitle">Duration / Subtitle (shown in teal on the card)</label>
        <input
          id="subtitle"
          name="subtitle"
          className="adminInput"
          defaultValue={course?.subtitle ?? ""}
          placeholder="e.g. 3-Month Regular Program"
        />
      </div>

      <div className="adminField">
        <label htmlFor="shortDescription">Short Description (hero & SEO)</label>
        <textarea
          id="shortDescription"
          name="shortDescription"
          className="adminTextarea"
          style={{ minHeight: 75 }}
          defaultValue={course?.shortDescription ?? ""}
          placeholder="A concise 1–2 sentence summary of the course."
        />
      </div>

      <div className="adminField">
        <label htmlFor="highlights">Card Highlights (one checkmark row per line)</label>
        <textarea
          id="highlights"
          name="highlights"
          className="adminTextarea"
          style={{ minHeight: 110 }}
          defaultValue={course?.highlights.join("\n") ?? ""}
          placeholder={
            "Mode: Offline & Online / Hybrid\n100% Placement Assistance\nLive Stadium Fieldwork\nInterview Preparation"
          }
        />
      </div>

      <div className="adminField">
        <label htmlFor="overview">Overview Paragraph (course detail page)</label>
        <textarea
          id="overview"
          name="overview"
          className="adminTextarea"
          style={{ minHeight: 110 }}
          defaultValue={course?.overview ?? ""}
          required
        />
      </div>

      <div className="adminField">
        <label htmlFor="quote">Highlight Quote (optional)</label>
        <input
          id="quote"
          name="quote"
          className="adminInput"
          defaultValue={course?.quote ?? ""}
          placeholder="Optional callout quote shown under the overview."
        />
      </div>

      <div className="adminField">
        <label htmlFor="practicalExperience">Practical Experience (one per line)</label>
        <textarea
          id="practicalExperience"
          name="practicalExperience"
          className="adminTextarea"
          style={{ minHeight: 110 }}
          defaultValue={course?.practicalExperience.join("\n") ?? ""}
        />
      </div>

      <div className="adminField">
        <label htmlFor="careerOpportunities">Career Opportunities (one per line)</label>
        <textarea
          id="careerOpportunities"
          name="careerOpportunities"
          className="adminTextarea"
          style={{ minHeight: 110 }}
          defaultValue={course?.careerOpportunities.join("\n") ?? ""}
        />
      </div>

      <div className="adminField">
        <label htmlFor="imageFile">Card Background / Hero Image (optional)</label>
        {course?.image && (
          <div style={{ marginBottom: 8 }}>
            <img src={course.image} alt="" className="adminThumb" />
            <input type="hidden" name="currentImage" value={course.image} />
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
              <span className="adminMuted">Remove current image</span>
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

      {/* Interactive Curriculum Module Builder */}
      <div className="adminField" style={{ marginTop: 28 }}>
        <div className="adminHeaderRow" style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 14, color: "var(--admin-text)", fontWeight: 600 }}>
            Curriculum Modules ({modules.length})
          </label>
          <button
            type="button"
            onClick={addModule}
            className="adminBtn adminBtnSecondary adminBtnSmall"
          >
            + Add Module
          </button>
        </div>

        {modules.length === 0 ? (
          <p className="adminMuted" style={{ marginBottom: 12 }}>
            No modules added yet. Click &quot;+ Add Module&quot; to build the syllabus accordion.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {modules.map((mod, idx) => (
              <div
                key={idx}
                style={{
                  border: "1px solid var(--admin-border)",
                  borderRadius: 10,
                  padding: 16,
                  background: "var(--admin-bg)",
                }}
              >
                <div className="adminHeaderRow" style={{ marginBottom: 10 }}>
                  <strong style={{ fontSize: 13, color: "var(--admin-accent)" }}>
                    Module {String(idx + 1).padStart(2, "0")}
                  </strong>
                  <div className="adminRowActions">
                    <button
                      type="button"
                      onClick={() => moveModule(idx, -1)}
                      disabled={idx === 0}
                      className="adminBtn adminBtnSecondary adminBtnSmall"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => moveModule(idx, 1)}
                      disabled={idx === modules.length - 1}
                      className="adminBtn adminBtnSecondary adminBtnSmall"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => removeModule(idx)}
                      className="adminBtn adminBtnDanger adminBtnSmall"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="adminField" style={{ marginBottom: 10 }}>
                  <label>Module Title</label>
                  <input
                    type="text"
                    className="adminInput"
                    value={mod.title}
                    onChange={(e) => updateModule(idx, { title: e.target.value })}
                    placeholder="e.g. Introduction to Sports Media"
                  />
                </div>

                <div className="adminField" style={{ marginBottom: 10 }}>
                  <label>Bullet Points (one per line)</label>
                  <textarea
                    className="adminTextarea"
                    style={{ minHeight: 80 }}
                    value={mod.pointsText}
                    onChange={(e) => updateModule(idx, { pointsText: e.target.value })}
                    placeholder={"Understanding the sports media ecosystem\nOpportunities in sports media"}
                  />
                </div>

                <div className="adminField" style={{ marginBottom: 0 }}>
                  <label>Assignment Badge (optional)</label>
                  <input
                    type="text"
                    className="adminInput"
                    value={mod.assignment}
                    onChange={(e) => updateModule(idx, { assignment: e.target.value })}
                    placeholder="e.g. Graded Practical Assignment"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="adminField" style={{ marginTop: 20 }}>
        <label htmlFor="order">Display Order (lower numbers appear first)</label>
        <input
          id="order"
          name="order"
          type="number"
          className="adminInput"
          defaultValue={course?.order ?? 0}
        />
      </div>

      <div className="adminField">
        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <input
            type="checkbox"
            name="published"
            defaultChecked={course?.published ?? true}
            style={{ width: 16, height: 16 }}
          />
          Published (visible on /course)
        </label>
      </div>

      <div className="adminField">
        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <input
            type="checkbox"
            name="showOnHome"
            defaultChecked={course?.showOnHome ?? true}
            style={{ width: 16, height: 16 }}
          />
          Show on Home Page
        </label>
      </div>

      <button type="submit" className="adminBtn" disabled={pending}>
        {pending ? "Saving…" : course ? "Save changes" : "Create course"}
      </button>
    </form>
  );
}
