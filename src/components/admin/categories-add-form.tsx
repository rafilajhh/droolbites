"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { createCategory, type CategoryErrorKey } from "@/app/actions/admin/categories";
import { Button } from "@/components/ui/button";
import { Field, TextInput } from "@/components/ui/form-field";
import { useMessages } from "@/i18n/client";
import { adminCategoriesMessages } from "@/i18n/messages/admin-categories";
import { Card, SectionTitle } from "./ui";

/** The "Add a category" card: above the list, or beside it on wide screens (then the button goes under the field). */
export function CategoriesAddForm() {
  const t = useMessages(adminCategoriesMessages);
  const [pending, startTransition] = useTransition();
  const [name, setName] = useState("");
  const [error, setError] = useState<CategoryErrorKey | null>(null);
  const [added, setAdded] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // The confirmation fades after a few seconds, so it doesn't sit beside later renames and deletes as if current.
  useEffect(() => {
    if (!added) return;
    const id = window.setTimeout(() => setAdded(""), 5000);
    return () => window.clearTimeout(id);
  }, [added]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAdded("");
    startTransition(async () => {
      const result = await createCategory(name);
      if (result.status === "saved") {
        setError(null);
        setName("");
        setAdded(result.name);
      } else {
        setError(result.error);
        formRef.current?.querySelector<HTMLInputElement>("#category-new-name")?.focus();
      }
    });
  };

  return (
    <Card className="@container flex w-full flex-col gap-4 p-6">
      <SectionTitle>{t.add.title}</SectionTitle>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="flex w-full flex-col gap-4 @md:flex-row @md:items-start">
        <Field
          label={t.add.label}
          htmlFor="category-new-name"
          helper={t.add.help}
          error={error ? t.errors[error] : undefined}
          className="min-w-0 flex-1"
        >
          <TextInput
            id="category-new-name"
            name="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
              if (added) setAdded("");
            }}
            placeholder={t.add.placeholder}
            maxLength={50}
            autoComplete="off"
            required
            aria-invalid={error ? true : undefined}
          />
        </Field>
        {/* Lines the button up with the 52px input under the 18px label + 8px gap. */}
        <Button type="submit" disabled={pending} className="shrink-0 @md:mt-[26px] @md:py-[17px]">
          {pending ? t.add.submitting : t.add.submit}
        </Button>
      </form>
      <p role="status" className={added ? "text-sm leading-[21px] font-semibold text-success" : "sr-only"}>
        {added ? t.add.added(added) : ""}
      </p>
    </Card>
  );
}
