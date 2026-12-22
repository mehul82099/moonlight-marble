"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { AlertCircle, Check, CheckCircle2, Instagram, Loader2 } from "lucide-react";
import { brandConfig } from "@/data/brand";
import { asset } from "@/lib/asset";

interface ConsultationFormProps {
  initialConfiguration?: string;
  compact?: boolean;
}

interface FieldErrors {
  fullName?: string[];
  email?: string[];
  phone?: string[];
  cityOrPostal?: string[];
}

/**
 * Matches reference `.R6yNWG_formarea` + `.FZozeW_formScroll`:
 * Split photo + warm sand `#fff2d9` card, Domestic/International toggle,
 * 2-step circular SVG progress (`1/2` -> `2/2`), trust checks, real Zod validation,
 * Submission never simulates fake success:
 *  - if NEXT_PUBLIC_ENQUIRY_ENDPOINT is set (a form relay such as Formspree or
 *    Web3Forms), the enquiry is POSTed there;
 *  - otherwise the site is fully static (GitHub Pages) and the enquiry is handed
 *    to WhatsApp with every field prefilled, so the visitor sends it themselves
 *    and nothing is silently dropped.
 */

/** Optional form-relay endpoint; empty on the static GitHub Pages build. */
const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT?.trim() || "";
const WHATSAPP_DIGITS = brandConfig.contact.whatsappDigits || "";

interface EnquiryPayload {
  region: "domestic" | "international";
  fullName: string;
  email: string;
  phone: string;
  cityOrPostal: string;
  customerRole: "homeowner" | "designer";
  preferredConfiguration: string;
  spaceDimensions: string;
  notes: string;
  pageUrl: string;
  website: string;
}

function buildWhatsappUrl(payload: EnquiryPayload): string {
  const lines = [
    `New temple consultation enquiry (${payload.region === "domestic" ? "India" : "International"})`,
    `Name: ${payload.fullName}`,
    `Phone / WhatsApp: ${payload.phone}`,
  ];
  if (payload.email) lines.push(`Email: ${payload.email}`);
  lines.push(`Location: ${payload.cityOrPostal}`);
  lines.push(
    `Enquiring as: ${payload.customerRole === "designer" ? "interior designer / architect" : "homeowner"}`,
  );
  if (payload.preferredConfiguration)
    lines.push(`Preferred configuration: ${payload.preferredConfiguration}`);
  if (payload.spaceDimensions) lines.push(`Space (W x D x H): ${payload.spaceDimensions}`);
  if (payload.notes) lines.push(`Notes: ${payload.notes}`);
  lines.push("", `Sent from ${payload.pageUrl || "the website"}`);
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(lines.join("\n"))}`;
}
export function ConsultationForm({
  initialConfiguration = "",
  compact = false,
}: ConsultationFormProps) {
  const formId = useId();
  const [step, setStep] = useState<1 | 2>(1);
  const [region, setRegion] = useState<"domestic" | "international">("domestic");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+91 ");
  const [cityOrPostal, setCityOrPostal] = useState("");
  const [customerRole, setCustomerRole] = useState<"homeowner" | "designer">("homeowner");
  const [editedConfig, setEditedConfig] = useState<{
    base: string;
    value: string;
  } | null>(null);
  const [spaceDimensions, setSpaceDimensions] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    referenceId?: string;
  } | null>(null);
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);

  const preferredConfiguration =
    editedConfig && editedConfig.base === initialConfiguration
      ? editedConfig.value
      : initialConfiguration;

  const handleRegionChange = (next: "domestic" | "international") => {
    setRegion(next);
    if (next === "domestic" && (phone.trim() === "" || phone.trim() === "+")) {
      setPhone("+91 ");
    } else if (next === "international" && phone.trim() === "+91") {
      setPhone("+");
    }
  };

  const validateStepOne = (): boolean => {
    const errors: FieldErrors = {};
    if (fullName.trim().length < 2) {
      errors.fullName = ["Please enter your full name (at least 2 characters)."];
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = ["Please enter a valid email address."];
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7) {
      errors.phone = ["Please enter a valid phone or WhatsApp number with country code."];
    }
    if (cityOrPostal.trim().length < 2) {
      errors.cityOrPostal = [
        region === "domestic"
          ? "Please enter your city or PIN code."
          : "Please enter your city, country, or postal code.",
      ];
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    if (validateStepOne()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    if (!validateStepOne()) {
      setStep(1);
      return;
    }

    setSubmitting(true);
    setHandoffUrl(null);
    try {
      const payload: EnquiryPayload = {
        region,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        cityOrPostal: cityOrPostal.trim(),
        customerRole,
        preferredConfiguration: preferredConfiguration.trim(),
        spaceDimensions: spaceDimensions.trim(),
        notes: notes.trim(),
        pageUrl: typeof window !== "undefined" ? window.location.href : "",
        website: honeypot,
      };

      // Honeypot: acknowledge quietly, send nothing.
      if (payload.website.trim().length > 0) {
        setStatusMessage({
          type: "success",
          text: "Thank you. Your enquiry has been prepared for the studio.",
        });
        return;
      }

      if (ENQUIRY_ENDPOINT) {
        const response = await fetch(ENQUIRY_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!response.ok) {
          setStatusMessage({
            type: "error",
            text: `Your enquiry could not be sent right now (error ${response.status}). Please message ${brandConfig.handle} on Instagram or WhatsApp instead.`,
          });
          return;
        }
        setStatusMessage({
          type: "success",
          text: "Thank you. Your custom marble temple enquiry has been sent to the studio.",
        });
      } else {
        const url = buildWhatsappUrl(payload);
        setHandoffUrl(url);
        window.open(url, "_blank", "noopener,noreferrer");
        setStatusMessage({
          type: "success",
          text: `Your enquiry is ready in WhatsApp. Tap Send there to reach ${brandConfig.name} on ${brandConfig.contact.whatsappDisplay ?? "WhatsApp"}. If it did not open, use the link below.`,
        });
      }
      setFullName("");
      setEmail("");
      setPhone(region === "domestic" ? "+91 " : "+");
      setCityOrPostal("");
      setSpaceDimensions("");
      setNotes("");
      setStep(1);
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending enquiry. Please try again or reach us on Instagram @moonlightstarmarblehub.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Circular SVG progress ring (50% on Step 1, 100% on Step 2)
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = step === 1 ? circumference * 0.5 : 0;

  return (
    <section
      id="enquire"
      aria-labelledby={`${formId}-heading`}
      className={compact ? "" : "bg-white py-14 px-4 lg:px-16"}
    >
      <div
        className={`mx-auto max-w-[1280px] overflow-hidden rounded-xl border border-[#e8dcc2] ${
          compact ? "" : "grid grid-cols-1 lg:grid-cols-12"
        }`}
      >
        {!compact && (
          <div className="hidden lg:block lg:col-span-6 relative min-h-[560px] bg-[#1a1714]">
            <img
              src={asset(asset("/media/photos/DR9marQEseb-800.webp"))}
              alt="Custom marble home temple sanctuary illustration"
              width={800}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f2d675]">
                {brandConfig.name}
              </p>
              <p className="mt-2 text-xl font-medium">
                Start your custom 3D marble temple consultation
              </p>
            </div>
          </div>
        )}

        <div
          className={`${
            compact ? "w-full" : "lg:col-span-6"
          } bg-[#fff2d9] p-4 sm:p-7`}
        >
          {/* Domestic / International Toggle */}
          <fieldset className="mb-4 flex flex-wrap items-center gap-6">
            <legend className="sr-only">Enquiry region</legend>
            <label className="inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base font-medium uppercase tracking-[0.06em] text-[#1a1714]">
              <input
                type="radio"
                name={`${formId}-region`}
                value="domestic"
                checked={region === "domestic"}
                onChange={() => handleRegionChange("domestic")}
                className="h-4 w-4 accent-[#8f6505]"
              />
              <span>Domestic (India)</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base font-medium uppercase tracking-[0.06em] text-[#1a1714]">
              <input
                type="radio"
                name={`${formId}-region`}
                value="international"
                checked={region === "international"}
                onChange={() => handleRegionChange("international")}
                className="h-4 w-4 accent-[#8f6505]"
              />
              <span>International</span>
            </label>
          </fieldset>

          {/* Elevated White Form Card */}
          <div className="rounded-lg bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
            {/* Form Header + Progress Ring */}
            <div className="flex items-center justify-between gap-4 border-b border-[#e3d6bd] pb-3.5">
              <div>
                <h2
                  id={`${formId}-heading`}
                  className="text-xl font-semibold text-[#1a1714]"
                >
                  Request a Custom Temple Consultation
                </h2>
                <p className="mt-0.5 text-sm text-[#4a443c]">
                  Share your space details for a personalized 3D design discussion.
                </p>
              </div>
              <div
                className="relative flex h-11 w-11 shrink-0 items-center justify-center"
                aria-label={`Step ${step} of 2`}
              >
                <svg className="h-11 w-11 -rotate-90" viewBox="0 0 44 44">
                  <circle
                    cx="22"
                    cy="22"
                    r={radius}
                    fill="none"
                    stroke="#f1e9d8"
                    strokeWidth="3"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r={radius}
                    fill="none"
                    stroke="#8f6505"
                    strokeWidth="3"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-[stroke-dashoffset] duration-300"
                  />
                </svg>
                <span className="absolute text-xs font-semibold text-[#1a1714] tabular-nums">
                  {step}/2
                </span>
              </div>
            </div>

            {/* Honest Verification Trust Box (No Unverified Stats) */}
            <ul className="mt-4 space-y-1.5 rounded-lg bg-[#f1e9d8] px-3.5 py-3 text-sm text-[#2e2a24]">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]" aria-hidden="true" />
                <span>
                  <strong>Custom 3D elevation preview</strong> planned around your measurements
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]" aria-hidden="true" />
                <span>
                  <strong>Project-specific quotation</strong> with zero obligation
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]" aria-hidden="true" />
                <span>
                  <strong>Direct channel:</strong>{" "}
                  <a
                    href={brandConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#8f6505] hover:text-[#8f6505]"
                  >
                    {brandConfig.handle}
                  </a>
                </span>
              </li>
            </ul>

            {/* Live Status Banner */}
            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-4 flex items-start gap-2.5 rounded-md border p-3.5 text-sm ${
                  statusMessage.type === "success"
                    ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                    : "border-amber-300 bg-amber-50 text-amber-950"
                }`}
              >
                {statusMessage.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                )}
                <div className="space-y-1.5">
                  <p>{statusMessage.text}</p>
                  {statusMessage.referenceId && (
                    <p className="text-xs font-medium">
                      Reference ID: {statusMessage.referenceId}
                    </p>
                  )}
                  {handoffUrl && (
                    <a
                      href={handoffUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#8f6505] underline"
                    >
                      <span>Open WhatsApp with this enquiry</span>
                    </a>
                  )}
                  {statusMessage.type === "error" && (
                    <a
                      href={brandConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#8f6505] underline"
                    >
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Message {brandConfig.handle} on Instagram</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            <form
              onSubmit={step === 1 ? handleNext : handleSubmit}
              noValidate
              className="mt-5 space-y-4"
            >
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor={`${formId}-website`}>Website</label>
                <input
                  id={`${formId}-website`}
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {step === 1 ? (
                <>
                  <div>
                    <label
                      htmlFor={`${formId}-fullName`}
                      className="mb-1 block text-sm font-medium text-[#1a1714]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id={`${formId}-fullName`}
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g., Aarav Sharma…"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded border border-[#d6d0c4] px-3.5 py-2.5 text-base text-[#1a1714] focus:border-[#8f6505]"
                    />
                    {fieldErrors.fullName?.[0] && (
                      <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName[0]}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-email`}
                      className="mb-1 block text-sm font-medium text-[#1a1714]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      placeholder="name@example.com…"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded border border-[#d6d0c4] px-3.5 py-2.5 text-base text-[#1a1714] focus:border-[#8f6505]"
                    />
                    {fieldErrors.email?.[0] && (
                      <p className="mt-1 text-xs text-red-700">{fieldErrors.email[0]}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-phone`}
                      className="mb-1 block text-sm font-medium text-[#1a1714]"
                    >
                      Phone / WhatsApp Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id={`${formId}-phone`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      placeholder={region === "domestic" ? "+91 98XXXXXXXX…" : "+1 555 0199…"}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded border border-[#d6d0c4] px-3.5 py-2.5 text-base text-[#1a1714] focus:border-[#8f6505]"
                    />
                    {fieldErrors.phone?.[0] && (
                      <p className="mt-1 text-xs text-red-700">{fieldErrors.phone[0]}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-city`}
                      className="mb-1 block text-sm font-medium text-[#1a1714]"
                    >
                      {region === "domestic"
                        ? "City or PIN Code"
                        : "City, Country & Postal Code"}{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      id={`${formId}-city`}
                      name="cityOrPostal"
                      type="text"
                      required
                      autoComplete="postal-code"
                      placeholder={
                        region === "domestic"
                          ? "e.g., Jaipur 302001…"
                          : "e.g., London, UK SW1A…"
                      }
                      value={cityOrPostal}
                      onChange={(e) => setCityOrPostal(e.target.value)}
                      className="w-full rounded border border-[#d6d0c4] px-3.5 py-2.5 text-base text-[#1a1714] focus:border-[#8f6505]"
                    />
                    {fieldErrors.cityOrPostal?.[0] && (
                      <p className="mt-1 text-xs text-red-700">
                        {fieldErrors.cityOrPostal[0]}
                      </p>
                    )}
                  </div>

                  <fieldset className="pt-1">
                    <legend className="mb-2 text-sm font-medium text-[#1a1714]">
                      Tell us about yourself <span className="text-red-600">*</span>
                    </legend>
                    <div className="space-y-2.5">
                      <label className="flex items-start gap-2.5 cursor-pointer text-sm text-[#3a352e]">
                        <input
                          type="radio"
                          name={`${formId}-role`}
                          value="homeowner"
                          checked={customerRole === "homeowner"}
                          onChange={() => setCustomerRole("homeowner")}
                          className="mt-1 h-4 w-4 accent-[#8f6505]"
                        />
                        <span>
                          I am a homeowner looking for a custom marble temple or pooja room
                        </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer text-sm text-[#3a352e]">
                        <input
                          type="radio"
                          name={`${formId}-role`}
                          value="designer"
                          checked={customerRole === "designer"}
                          onChange={() => setCustomerRole("designer")}
                          className="mt-1 h-4 w-4 accent-[#8f6505]"
                        />
                        <span>
                          I am an interior designer or architect consulting for a client
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  <button type="submit" className="mm-btn-gold w-full">
                    Next Step
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor={`${formId}-config`}
                      className="mb-1 block text-sm font-medium text-[#1a1714]"
                    >
                      Preferred Temple Configuration
                    </label>
                    <input
                      id={`${formId}-config`}
                      name="preferredConfiguration"
                      type="text"
                      placeholder="e.g., Classic Pillared Mandir, Dedicated Pooja Room…"
                      value={preferredConfiguration}
                      onChange={(e) =>
                        setEditedConfig({
                          base: initialConfiguration,
                          value: e.target.value,
                        })
                      }
                      className="w-full rounded border border-[#d6d0c4] px-3.5 py-2.5 text-base text-[#1a1714] focus:border-[#8f6505]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-dimensions`}
                      className="mb-1 block text-sm font-medium text-[#1a1714]"
                    >
                      Approximate Space Dimensions (Width × Depth × Height)
                    </label>
                    <input
                      id={`${formId}-dimensions`}
                      name="spaceDimensions"
                      type="text"
                      placeholder="e.g., 4 ft wide × 2 ft deep × 8 ft ceiling…"
                      value={spaceDimensions}
                      onChange={(e) => setSpaceDimensions(e.target.value)}
                      className="w-full rounded border border-[#d6d0c4] px-3.5 py-2.5 text-base text-[#1a1714] focus:border-[#8f6505]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-notes`}
                      className="mb-1 block text-sm font-medium text-[#1a1714]"
                    >
                      Design Notes, Deity Placement &amp; Timeline
                    </label>
                    <textarea
                      id={`${formId}-notes`}
                      name="notes"
                      rows={4}
                      placeholder="Share idols to be placed, storage needs, or preferred carving style…"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded border border-[#d6d0c4] px-3.5 py-2.5 text-base text-[#1a1714] focus:border-[#8f6505]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#d6cbb2] px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#4a443c] hover:bg-[#fffbf0]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="mm-btn-gold flex-1 disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Enquiry…</span>
                        </>
                      ) : (
                        <span>Submit Consultation Request</span>
                      )}
                    </button>
                  </div>
                </>
              )}

              <p className="text-center text-xs text-[#6b665d]">
                By submitting this form, you agree to our{" "}
                <Link href="/privacy-policy" className="font-medium text-[#8f6505] underline">
                  privacy policy
                </Link>{" "}
                &amp;{" "}
                <Link href="/terms-and-conditions" className="font-medium text-[#8f6505] underline">
                  terms and conditions
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
