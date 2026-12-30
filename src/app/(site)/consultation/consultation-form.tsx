"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { services } from "@/config/homepage";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import styles from "./project-type.module.css";

const fieldClass = "mt-2 min-h-12 w-full rounded-xs border border-line bg-white/65 px-3 py-2.5 text-base text-ink transition-colors placeholder:text-ink-soft/75 hover:border-bronze sm:text-sm";

export function ConsultationForm({ email }: { email?: string }) {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const draftField = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (draft) draftHeading.current?.focus();
  }, [draft]);

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const replyEmail = String(fields.get("email") ?? "").trim();
    const location = String(fields.get("location") ?? "").trim();
    const details = String(fields.get("details") ?? "").trim();
    const service = services.find(({ id }) => id === fields.get("project"));

    if (!details) {
      const detailsField = form.elements.namedItem("details") as HTMLTextAreaElement;
      detailsField.setCustomValidity("Add a few details about your project.");
      detailsField.reportValidity();
      return;
    }

    setCopyStatus("");
    setDraft({
      subject: service ? `Consultation enquiry — ${service.title}` : "Consultation enquiry",
      body: [
        `Hello ${siteConfig.name},`,
        "",
        "I’d like to discuss my project.",
        "",
        `Name: ${name}`,
        `Email: ${replyEmail}`,
        `Project type: ${service?.title ?? "Still exploring"}`,
        ...(location ? [`Project location: ${location}`] : []),
        "",
        details,
      ].join("\r\n"),
    });
  }

  const draftText = draft ? `Subject: ${draft.subject}\n\n${draft.body}` : "";
  const draftHref = draft && email
    ? `mailto:${email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`
    : undefined;

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopyStatus("Enquiry copied.");
    } catch {
      draftField.current?.focus();
      draftField.current?.select();
      setCopyStatus("The draft is selected. Use your device’s copy command.");
    }
  }

  return (
    <section aria-labelledby="enquiry-heading" className="hero-enter min-w-0 self-start border border-line bg-[#fffcf7] p-5 sm:p-8 lg:p-10 [--hero-delay:120ms]">
      <h2 id="enquiry-heading" className="text-3xl leading-tight tracking-tight text-espresso sm:text-4xl">Tell us about your project</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">Share what you have in mind. We’ll turn your details into an enquiry draft.</p>

      <form method="post" onSubmit={prepareDraft} onChange={() => { setDraft(null); setCopyStatus(""); }} className="mt-6 space-y-5 border-t border-line pt-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block min-w-0 text-sm font-medium">
            Full name
            <input name="name" autoComplete="name" required pattern={".*\\S.*"} maxLength={100} className={fieldClass} />
          </label>
          <label className="block min-w-0 text-sm font-medium">
            Email address
            <input name="email" type="email" autoComplete="email" required maxLength={160} className={fieldClass} />
          </label>
          <label className="block min-w-0 self-end text-sm font-medium">
            Project type
            <span className="group relative mt-2 block">
              <select
                name="project"
                className={cn(fieldClass, "mt-0 block cursor-pointer appearance-none truncate bg-ivory/65 pr-12 focus:border-bronze", styles.select)}
              >
                <option value="">Still exploring</option>
                {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
              </select>
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-1.5 right-1.5 grid w-9 place-items-center rounded-xs bg-surface/65 text-espresso transition-colors group-hover:bg-surface group-focus-within:bg-surface">
                <svg viewBox="0 0 20 20" fill="none" className="size-4 group-has-[:open]:rotate-180 motion-safe:transition-transform">
                  <path d="m5.5 8 4.5 4.5L14.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </label>
          <label className="block min-w-0 self-end text-sm font-medium">
            Project location <span className="font-normal text-ink-soft">(optional)</span>
            <input name="location" maxLength={120} placeholder="e.g. South Delhi" className={fieldClass} />
          </label>
        </div>

        <label className="block text-sm font-medium">
          What are you planning?
          <textarea
            name="details"
            rows={4}
            required
            maxLength={700}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
            placeholder="Tell us what you’d like to discuss and any timing you have in mind."
            className={`${fieldClass} resize-y`}
          />
        </label>

        <div className="space-y-3">
          <button type="submit" className={buttonVariants("primary", "group w-full justify-between sm:w-auto sm:gap-9")}>
            Prepare enquiry <ArrowIcon className="size-4 -rotate-45 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </button>
          <p className="max-w-md text-xs leading-relaxed text-ink-soft">
            {email ? "Review your draft, then open it in your email app or copy it." : "Review and copy your draft, or call to discuss your project."}
          </p>
        </div>
      </form>

      {draft && (
        <div className="mt-6 border-t border-line pt-6">
          <h3 ref={draftHeading} tabIndex={-1} className="scroll-mt-24 text-2xl text-espresso">Your enquiry draft</h3>
          <textarea ref={draftField} readOnly value={draftText} aria-label="Enquiry draft" rows={8} className={fieldClass} />
          <div className="mt-3 flex flex-wrap gap-3">
            {draftHref && <a href={draftHref} className={buttonVariants("primary")}>Open email draft <ArrowIcon className="size-4 -rotate-45" /></a>}
            <button type="button" onClick={copyDraft} className={buttonVariants("outline")}>Copy enquiry</button>
          </div>
          <p role="status" className="mt-2 text-sm text-ink-soft empty:hidden">{copyStatus}</p>
        </div>
      )}
    </section>
  );
}
