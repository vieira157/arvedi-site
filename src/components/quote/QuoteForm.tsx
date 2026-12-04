"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { brazilianStates, quoteConfig } from "@/config/quote";
import { isDemo } from "@/config/site";
import { products } from "@/content/products";
import { applications } from "@/content/applications";
import { Icon } from "@/components/ui/Icon";
import { SelectField, TextField, TextareaField, describedBy } from "./fields";
import { ConsentField } from "./ConsentField";
import { QUOTE_PREFILL_EVENT, type QuotePrefillDetail } from "./events";
import {
  contactFieldOrder,
  emptyContact,
  emptyTechnical,
  personalEmailWarning,
  technicalFieldOrder,
  validateContact,
  validateContactField,
  validateFiles,
  validateTechnical,
  type QuoteContact,
  type QuoteErrors,
  type QuoteTechnical,
} from "./validation";

type Step = "contact" | "technical" | "review" | "done";

const productOptions = [...products.map((p) => p.quoteValue), "Ainda não sei"];
const applicationOptions = [...applications.map((a) => a.quoteValue), "Outra aplicação"];

const stepTitle: Record<Step, string> = {
  contact: "Etapa 1 de 2 – Contato",
  technical: "Etapa 2 de 2 – Necessidade técnica",
  review: "Revise sua solicitação",
  done: "Demonstração concluída",
};

const fieldLabels: Record<string, string> = {
  name: "Nome",
  company: "Empresa",
  email: "E-mail corporativo",
  phone: "Telefone ou WhatsApp",
  state: "Estado",
  product: "Produto",
  files: "Anexo técnico",
};

/**
 * Cotação técnica – MODO DEMONSTRATIVO.
 * Não envia e-mail, não grava dados, não integra CRM e não envia arquivos.
 */
export function QuoteForm() {
  const [step, setStep] = useState<Step>("contact");
  const [contact, setContact] = useState<QuoteContact>(emptyContact);
  const [technical, setTechnical] = useState<QuoteTechnical>(emptyTechnical);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [summary, setSummary] = useState<string[]>([]);
  const [announcement, setAnnouncement] = useState("");

  const headingRef = useRef<HTMLHeadingElement>(null);
  const sectionTopRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const focusHeadingOnStep = useRef(false);

  // Foco no título da etapa ao trocar de etapa (exceto na primeira renderização).
  useEffect(() => {
    if (focusHeadingOnStep.current) {
      headingRef.current?.focus();
      focusHeadingOnStep.current = false;
    }
  }, [step]);

  const goTo = (next: Step, message?: string) => {
    focusHeadingOnStep.current = true;
    setSummary([]);
    setStep(next);
    setAnnouncement(message ?? stepTitle[next]);
  };

  // Pré-preenchimento vindo dos cards ("Cotar este produto" / "Cotar para esta aplicação").
  const onPrefill = useCallback((event: Event) => {
    const detail = (event as CustomEvent<QuotePrefillDetail>).detail ?? {};
    setTechnical((t) => ({
      ...t,
      product: detail.product ?? t.product,
      application: detail.application ?? t.application,
    }));
    // Um produto vindo do card resolve um eventual erro "Selecione o produto".
    if (detail.product) setErrors((e) => ({ ...e, product: undefined }));
    setStep((s) => (s === "done" ? "contact" : s));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sectionTopRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "#cotacao");
    // Foco no início do formulário.
    headingRef.current?.focus({ preventScroll: true });
    const what = detail.product
      ? `Produto “${detail.product}”`
      : `Aplicação “${detail.application}”`;
    setAnnouncement(`${what} selecionado para a cotação. Comece pelos dados de contato.`);
  }, []);

  useEffect(() => {
    window.addEventListener(QUOTE_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(QUOTE_PREFILL_EVENT, onPrefill);
  }, [onPrefill]);

  // Foco no primeiro erro somente depois que o resumo de erros foi renderizado: focar antes
  // deixava o campo empurrado para fora da tela pelo resumo (comprovado em 320 × 568).
  const pendingFocusRef = useRef<string | null>(null);
  useEffect(() => {
    const key = pendingFocusRef.current;
    if (!key) return;
    pendingFocusRef.current = null;
    const el = key === "files" ? fileInputRef.current : document.getElementById(`quote-${key}`);
    el?.focus();
  }, [summary]);

  const focusFirst = (keys: string[]) => {
    pendingFocusRef.current = keys[0] ?? null;
  };

  const reportErrors = (errs: QuoteErrors, order: string[]) => {
    const keys = order.filter((k) => errs[k as keyof QuoteErrors]);
    setErrors(errs);
    setSummary(keys);
    setTouched((prev) => new Set([...prev, ...keys]));
    setAnnouncement(
      keys.length === 1
        ? "1 campo precisa de correção."
        : `${keys.length} campos precisam de correção.`,
    );
    focusFirst(keys);
  };

  // ---------- Etapa 1 ----------
  const updateContact = <K extends keyof QuoteContact>(key: K, value: QuoteContact[K]) => {
    const next = { ...contact, [key]: value };
    setContact(next);
    if (touched.has(key) && key !== "phoneIsWhatsapp") {
      setErrors((e) => ({ ...e, [key]: validateContactField(key, next) }));
    }
  };
  const blurContact = (key: keyof QuoteContact) => {
    setTouched((prev) => new Set(prev).add(key));
    setErrors((e) => ({ ...e, [key]: validateContactField(key, contact) }));
  };
  const submitContact = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateContact(contact);
    if (Object.keys(errs).length > 0) return reportErrors(errs, contactFieldOrder);
    setErrors({});
    goTo("technical");
  };

  // ---------- Etapa 2 ----------
  const updateTechnical = <K extends keyof QuoteTechnical>(key: K, value: QuoteTechnical[K]) => {
    const next = { ...technical, [key]: value };
    setTechnical(next);
    if (key === "product" && touched.has("product")) {
      setErrors((e) => ({
        ...e,
        product: value ? undefined : "Selecione o produto ou “Ainda não sei”.",
      }));
    }
  };
  const onFiles = (list: FileList | null) => {
    const merged = [...files, ...Array.from(list ?? [])];
    const err = validateFiles(merged);
    if (err) {
      setErrors((e) => ({ ...e, files: err }));
      setAnnouncement(err);
    } else {
      setFiles(merged);
      setErrors((e) => ({ ...e, files: undefined }));
      setAnnouncement(`${merged.length} arquivo(s) anexado(s) à demonstração.`);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  const removeFile = (index: number) => {
    const name = files[index]?.name;
    setFiles((f) => f.filter((_, i) => i !== index));
    setAnnouncement(`Arquivo ${name} removido.`);
    fileInputRef.current?.focus();
  };
  const submitTechnical = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateTechnical(technical, files);
    if (Object.keys(errs).length > 0) return reportErrors(errs, technicalFieldOrder);
    setErrors({});
    goTo("review");
  };

  const reset = () => {
    setContact(emptyContact);
    setTechnical(emptyTechnical);
    setFiles([]);
    setErrors({});
    setTouched(new Set());
    goTo("contact", "Nova demonstração iniciada. Etapa 1 de 2 – Contato.");
  };

  const progress = step === "contact" ? 1 : 2;
  const emailWarning = personalEmailWarning(contact.email);

  return (
    <div
      ref={sectionTopRef}
      className="bg-surface text-ink scroll-mt-[calc(var(--size-header)+1rem)] rounded-[var(--radius-card)] p-5 md:p-8"
    >
      <div role="status" aria-live="polite" className="sr-only" data-testid="quote-live">
        {announcement}
      </div>

      <p className="text-caption bg-info-surface text-info mb-4 flex items-start gap-2 rounded-[var(--radius-control)] p-3">
        <Icon name="info" size={16} className="mt-0.5" />
        <span>
          <strong>Formulário em modo demonstrativo.</strong> Nenhum dado é enviado, gravado ou
          anexado a um servidor. O envio real depende da configuração do backend, da Política de
          Privacidade e do texto de consentimento.
        </span>
      </p>

      {step !== "done" ? (
        <div aria-hidden="true" className="grid grid-cols-2 gap-2">
          <span className="bg-brand h-1" />
          <span className={progress === 2 ? "bg-brand h-1" : "bg-line h-1"} />
        </div>
      ) : null}

      <h3
        ref={headingRef}
        tabIndex={-1}
        className="heading-4 mt-3 outline-offset-4"
        data-testid="quote-step-title"
      >
        {stepTitle[step]}
      </h3>
      {step === "contact" ? (
        <p className="text-caption text-ink-muted">Depois: necessidade técnica.</p>
      ) : null}
      {step === "contact" && (technical.product || technical.application) ? (
        <p
          className="text-small bg-surface-technical mt-3 rounded-[var(--radius-control)] px-3 py-2"
          data-testid="quote-preselection"
        >
          {technical.product ? (
            <>
              Produto selecionado: <strong>{technical.product}</strong>.{" "}
            </>
          ) : null}
          {technical.application ? (
            <>
              Aplicação selecionada: <strong>{technical.application}</strong>.{" "}
            </>
          ) : null}
          Você pode alterar na etapa 2.
        </p>
      ) : null}

      {summary.length > 0 ? (
        <div
          className="border-error bg-error-surface mt-4 rounded-[var(--radius-control)] border-2 p-4"
          data-testid="error-summary"
        >
          <p className="text-error font-semibold">
            {summary.length === 1
              ? "1 campo precisa de correção:"
              : `${summary.length} campos precisam de correção:`}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {summary.map((key) => (
              <li key={key}>
                {/* Alvo de toque ≥ 28 px de altura (WCAG 2.5.8 pede 24 px). */}
                <a
                  href={`#quote-${key}`}
                  className="link-inline text-error inline-block min-h-7 py-1"
                >
                  {fieldLabels[key]}: {errors[key as keyof QuoteErrors]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {step === "contact" ? (
        <form
          noValidate
          onSubmit={submitContact}
          className="mt-6"
          aria-labelledby="quote-step-label-1"
        >
          <span id="quote-step-label-1" className="sr-only">
            Cotação técnica, etapa 1 de 2: contato
          </span>
          <div className="grid gap-5 md:grid-cols-2">
            <TextField
              id="quote-name"
              label="Nome"
              required
              autoComplete="name"
              value={contact.name}
              onChange={(e) => updateContact("name", e.target.value)}
              onBlur={() => blurContact("name")}
              error={errors.name}
            />
            <TextField
              id="quote-company"
              label="Empresa"
              required
              autoComplete="organization"
              value={contact.company}
              onChange={(e) => updateContact("company", e.target.value)}
              onBlur={() => blurContact("company")}
              error={errors.company}
            />
            <TextField
              id="quote-email"
              label="E-mail corporativo"
              required
              type="email"
              autoComplete="email"
              inputMode="email"
              hint="Use o e-mail da empresa."
              value={contact.email}
              warning={emailWarning}
              onChange={(e) => updateContact("email", e.target.value)}
              onBlur={() => blurContact("email")}
              error={errors.email}
            />
            <div>
              <TextField
                id="quote-phone"
                label="Telefone ou WhatsApp"
                required
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                hint="Com DDD."
                value={contact.phone}
                onChange={(e) => updateContact("phone", e.target.value)}
                onBlur={() => blurContact("phone")}
                error={errors.phone}
              />
              <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  className="size-5 accent-[var(--color-brand-primary)]"
                  checked={contact.phoneIsWhatsapp}
                  onChange={(e) => updateContact("phoneIsWhatsapp", e.target.checked)}
                />
                Este número é WhatsApp
              </label>
            </div>
            <SelectField
              id="quote-state"
              label="Estado"
              required
              options={[...brazilianStates, "Fora do Brasil"]}
              emptyLabel="Selecione"
              value={contact.state}
              onChange={(e) => updateContact("state", e.target.value)}
              onBlur={() => blurContact("state")}
              error={errors.state}
            />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="btn btn-primary">
              Continuar para dados técnicos
            </button>
          </div>
        </form>
      ) : null}

      {step === "technical" ? (
        <form
          noValidate
          onSubmit={submitTechnical}
          className="mt-6"
          aria-labelledby="quote-step-label-2"
        >
          <span id="quote-step-label-2" className="sr-only">
            Cotação técnica, etapa 2 de 2: necessidade técnica
          </span>
          <p className="text-caption text-ink-muted">Apenas o Produto é obrigatório nesta etapa.</p>

          <fieldset className="mt-5">
            <legend className="heading-4">Produto e norma</legend>
            <div className="mt-3 grid gap-5 md:grid-cols-2">
              <SelectField
                id="quote-product"
                label="Produto"
                required
                options={productOptions}
                emptyLabel="Selecione"
                value={technical.product}
                error={errors.product}
                onChange={(e) => updateTechnical("product", e.target.value)}
                onBlur={() => setTouched((p) => new Set(p).add("product"))}
              />
              <TextField
                id="quote-standard"
                label="Norma"
                hint="Se souber, informe a norma do seu desenho."
                value={technical.standard}
                onChange={(e) => updateTechnical("standard", e.target.value)}
              />
              <TextField
                id="quote-steelType"
                label="Tipo de aço"
                value={technical.steelType}
                onChange={(e) => updateTechnical("steelType", e.target.value)}
              />
              <TextField
                id="quote-supplyCondition"
                label="Estado de fornecimento"
                hint="Ex.: conforme a norma ou o desenho."
                value={technical.supplyCondition}
                onChange={(e) => updateTechnical("supplyCondition", e.target.value)}
              />
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="heading-4">Dimensões e volume</legend>
            <fieldset className="mt-3">
              <legend className="field-label">Forma da seção</legend>
              <div className="mt-2 flex flex-wrap gap-x-6">
                {(["Redondo", "Quadrado", "Retangular"] as const).map((shape) => (
                  <label key={shape} className="flex min-h-11 cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="quote-shape"
                      value={shape}
                      className="size-5 accent-[var(--color-brand-primary)]"
                      checked={technical.shape === shape}
                      onChange={() => updateTechnical("shape", shape)}
                    />
                    {shape}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-3 grid gap-5 md:grid-cols-3">
              <TextField
                id="quote-section"
                label="Diâmetro ou seção (mm)"
                inputMode="decimal"
                hint="Ex.: 50 ou 40 × 60"
                value={technical.section}
                onChange={(e) => updateTechnical("section", e.target.value)}
              />
              <TextField
                id="quote-thickness"
                label="Espessura (mm)"
                inputMode="decimal"
                value={technical.thickness}
                onChange={(e) => updateTechnical("thickness", e.target.value)}
              />
              <TextField
                id="quote-length"
                label="Comprimento (mm)"
                inputMode="decimal"
                value={technical.length}
                onChange={(e) => updateTechnical("length", e.target.value)}
              />
            </div>
            <div className="mt-5 grid grid-cols-[1fr_auto] gap-3 md:max-w-md">
              <TextField
                id="quote-volume"
                label="Volume estimado"
                inputMode="decimal"
                value={technical.volume}
                onChange={(e) => updateTechnical("volume", e.target.value)}
              />
              <div>
                <label htmlFor="quote-volumeUnit" className="field-label">
                  Unidade
                </label>
                <select
                  id="quote-volumeUnit"
                  className="field-input mt-2"
                  value={technical.volumeUnit}
                  onChange={(e) =>
                    updateTechnical("volumeUnit", e.target.value as QuoteTechnical["volumeUnit"])
                  }
                >
                  <option value="t">t</option>
                  <option value="m">metros</option>
                  <option value="peças">peças</option>
                </select>
              </div>
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="heading-4">Aplicação, mensagem e anexo</legend>
            <div className="mt-3 grid gap-5">
              <SelectField
                id="quote-application"
                label="Aplicação"
                options={applicationOptions}
                emptyLabel="Selecione (opcional)"
                value={technical.application}
                onChange={(e) => updateTechnical("application", e.target.value)}
              />
              <TextareaField
                id="quote-message"
                label="Mensagem"
                maxLength={2000}
                hint="Tolerâncias, tratamento térmico, acabamento, embalagem ou outras exigências."
                value={technical.message}
                onChange={(e) => updateTechnical("message", e.target.value)}
              />
              <div>
                <label htmlFor="quote-files" className="field-label">
                  Anexo técnico
                </label>
                <p id="quote-files-hint" className="field-hint mt-1">
                  PDF, DWG, DXF ou STEP, até {quoteConfig.maxAttachments} arquivos.
                  {isDemo ? " Tamanho máximo: a definir (pendente de validação)." : null} Na
                  demonstração, os arquivos não saem do seu computador.
                </p>
                <input
                  ref={fileInputRef}
                  id="quote-files"
                  type="file"
                  multiple
                  accept={quoteConfig.acceptedExtensions.join(",")}
                  onChange={(e) => onFiles(e.target.files)}
                  aria-invalid={errors.files ? true : undefined}
                  aria-describedby={describedBy("quote-files", { hint: "x", error: errors.files })}
                  className="text-small file:border-brand file:bg-surface file:text-brand mt-2 block w-full file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-[var(--radius-control)] file:border file:px-4 file:font-semibold"
                />
                {errors.files ? (
                  <p id="quote-files-error" className="field-error mt-2">
                    <Icon name="alert" size={16} className="mt-0.5" />
                    {errors.files}
                  </p>
                ) : null}
                {files.length > 0 ? (
                  <ul className="mt-3 space-y-2" aria-label="Arquivos anexados">
                    {files.map((file, i) => (
                      <li
                        key={`${file.name}-${i}`}
                        className="text-small flex flex-wrap items-center gap-2"
                      >
                        <Icon name="check" size={16} className="text-success" />
                        <span className="min-w-0 break-all">{file.name}</span>
                        <button
                          type="button"
                          className="btn btn-tertiary"
                          onClick={() => removeFile(i)}
                        >
                          Remover<span className="sr-only"> {file.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </fieldset>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="btn btn-primary">
              Revisar solicitação
            </button>
            <button type="button" className="btn btn-tertiary" onClick={() => goTo("contact")}>
              Voltar para contato
            </button>
          </div>
        </form>
      ) : null}

      {step === "review" ? (
        <div className="mt-6">
          <dl className="bg-bg-alt grid gap-x-6 gap-y-3 rounded-[var(--radius-control)] p-4 sm:grid-cols-[auto_1fr]">
            {[
              ["Nome", contact.name],
              ["Empresa", contact.company],
              ["E-mail", contact.email],
              ["Telefone", `${contact.phone}${contact.phoneIsWhatsapp ? " (WhatsApp)" : ""}`],
              ["Estado", contact.state],
              ["Produto", technical.product],
              ["Norma", technical.standard],
              ["Tipo de aço", technical.steelType],
              ["Estado de fornecimento", technical.supplyCondition],
              ["Forma da seção", technical.shape],
              ["Diâmetro ou seção", technical.section && `${technical.section} mm`],
              ["Espessura", technical.thickness && `${technical.thickness} mm`],
              ["Comprimento", technical.length && `${technical.length} mm`],
              [
                "Volume estimado",
                technical.volume && `${technical.volume} ${technical.volumeUnit}`,
              ],
              ["Aplicação", technical.application],
              ["Mensagem", technical.message],
              ["Anexos", files.map((f) => f.name).join(", ")],
            ]
              .filter(([, v]) => Boolean(v))
              .map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="min-w-0 break-words">{v}</dd>
                </div>
              ))}
          </dl>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn btn-tertiary" onClick={() => goTo("contact")}>
              Editar contato
            </button>
            <button type="button" className="btn btn-tertiary" onClick={() => goTo("technical")}>
              Editar dados técnicos
            </button>
          </div>
          <ConsentField />
          <div className="mt-6">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => goTo("done", "Demonstração concluída. Nenhuma cotação foi enviada.")}
            >
              Concluir demonstração
            </button>
            <p className="text-caption text-ink-muted mt-2">
              Nada será enviado: esta ação apenas encerra a demonstração.
            </p>
          </div>
        </div>
      ) : null}

      {step === "done" ? (
        <div className="mt-4" data-testid="quote-done">
          <p className="bg-surface-technical flex items-start gap-2 rounded-[var(--radius-control)] p-4 font-semibold">
            <Icon name="info" className="text-brand mt-0.5" />
            Demonstração concluída. Nenhuma cotação foi enviada.
          </p>
          <button type="button" className="btn btn-secondary mt-4" onClick={reset}>
            Iniciar nova demonstração
          </button>
        </div>
      ) : null}
    </div>
  );
}
