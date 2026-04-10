import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
  Youtube,
} from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";

// ─── Contact data ─────────────────────────────────────────────────────────────
const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "info@edupath.edu",
    href: "mailto:info@edupath.edu",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 234 567 8900",
    href: "tel:+12345678900",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "123 EduPath Street, Learning City",
    href: "#",
  },
];

const SOCIAL_LINKS = [
  { icon: Twitter, label: "Twitter / X", href: "https://twitter.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

// ─── Form types ───────────────────────────────────────────────────────────────
interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}
type ErrorFields = Partial<Record<keyof FormFields, string>>;

function validateForm(form: FormFields): ErrorFields {
  const errors: ErrorFields = {};
  if (!form.name.trim()) errors.name = "Full name is required.";
  if (!form.email.trim()) errors.email = "Email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Please enter a valid email address.";
  if (!form.subject.trim()) errors.subject = "Please select a subject.";
  if (!form.message.trim()) errors.message = "Message cannot be empty.";
  return errors;
}

// ─── Field wrapper ────────────────────────────────────────────────────────────
function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-xs text-destructive font-medium flex items-center gap-1">
          <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Input / Textarea class helper ────────────────────────────────────────────
function inputCls(hasError: boolean) {
  return cn(
    "w-full px-4 py-3 rounded-xl text-sm transition-all duration-200",
    "bg-white/5 border backdrop-blur-sm",
    "text-foreground placeholder:text-muted-foreground",
    "focus:outline-none focus:ring-2 focus:ring-primary/40",
    hasError
      ? "border-destructive/70 focus:ring-destructive/30 bg-destructive/5"
      : "border-white/10 hover:border-white/20",
  );
}

// ─── Page component ───────────────────────────────────────────────────────────
export function ContactPage() {
  const [form, setForm] = useState<FormFields>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ErrorFields>({});
  const [submitted, setSubmitted] = useState(false);

  const update =
    (field: keyof FormFields) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      // Clear error on change
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const containerVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <SectionTitle
          title="Get in Touch"
          subtitle="Have a question, suggestion, or just want to say hi? We'd love to hear from you."
        />
      </motion.div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-2">
        {/* ── Left: Contact Form ─────────────────────────────────── */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard className="p-8 h-full">
            {submitted ? (
              // ── Success state ──────────────────────────────────────
              <motion.div
                className="flex flex-col items-center justify-center text-center py-16"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                data-ocid="contact-success"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-400/15 flex items-center justify-center mb-6 ring-4 ring-emerald-400/20">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                </div>
                <h3 className="font-display font-bold text-2xl mb-3 gradient-text">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground text-base max-w-sm leading-relaxed">
                  Your message has been sent! We will get back to you within 24
                  hours.
                </p>
                <div className="mt-8">
                  <GradientButton
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                      });
                      setErrors({});
                    }}
                  >
                    Send Another Message
                  </GradientButton>
                </div>
              </motion.div>
            ) : (
              // ── Form ───────────────────────────────────────────────
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
                data-ocid="contact-form"
              >
                <h3 className="font-display font-semibold text-xl mb-1">
                  Send us a Message
                </h3>
                <p className="text-sm text-muted-foreground mb-5">
                  Fill in the form below and our team will respond promptly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field
                    label="Full Name *"
                    htmlFor="contact-name"
                    error={errors.name}
                  >
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Jane Doe"
                      className={inputCls(!!errors.name)}
                      data-ocid="contact-name"
                      aria-describedby={
                        errors.name ? "contact-name-err" : undefined
                      }
                    />
                  </Field>

                  <Field
                    label="Email Address *"
                    htmlFor="contact-email"
                    error={errors.email}
                  >
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="jane@example.com"
                      className={inputCls(!!errors.email)}
                      data-ocid="contact-email"
                    />
                  </Field>
                </div>

                <Field
                  label="Subject *"
                  htmlFor="contact-subject"
                  error={errors.subject}
                >
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={update("subject")}
                    className={cn(
                      inputCls(!!errors.subject),
                      "appearance-none",
                    )}
                    data-ocid="contact-subject"
                  >
                    <option value="">Select a topic…</option>
                    <option value="general">General Question</option>
                    <option value="content">Content / Curriculum</option>
                    <option value="technical">Technical Issue</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </Field>

                <Field
                  label="Message *"
                  htmlFor="contact-message"
                  error={errors.message}
                >
                  <textarea
                    id="contact-message"
                    value={form.message}
                    onChange={update("message")}
                    rows={5}
                    placeholder="Tell us how we can help…"
                    className={cn(inputCls(!!errors.message), "resize-none")}
                    data-ocid="contact-message"
                  />
                </Field>

                <GradientButton
                  type="submit"
                  size="lg"
                  className="w-full mt-2"
                  data-ocid="contact-submit"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </GradientButton>
              </form>
            )}
          </GlassCard>
        </motion.div>

        {/* ── Right: Contact Info + Social + Map ─────────────────── */}
        <motion.div
          className="lg:col-span-2 flex flex-col gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Contact info cards */}
          {CONTACT_INFO.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              variants={itemVariants}
              data-ocid={`contact-info-${item.label.toLowerCase()}`}
              className="block group"
            >
              <GlassCard hover className="p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-colors duration-300">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground mb-0.5 font-medium uppercase tracking-wide">
                    {item.label}
                  </div>
                  <div className="font-semibold text-sm truncate">
                    {item.value}
                  </div>
                </div>
              </GlassCard>
            </motion.a>
          ))}

          {/* Social links */}
          <motion.div variants={itemVariants}>
            <GlassCard className="p-5">
              <h3 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wide">
                Follow Us
              </h3>
              <div
                className="flex items-center gap-3 flex-wrap"
                data-ocid="contact-social"
              >
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      "bg-white/5 border border-white/10",
                      "hover:bg-primary/15 hover:border-primary/40 hover:text-primary",
                      "text-muted-foreground transition-all duration-200 hover:scale-110",
                    )}
                    data-ocid={`social-${s.label.toLowerCase().replace(/[^a-z]/g, "")}`}
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Map placeholder */}
          <motion.div variants={itemVariants} className="flex-1">
            <GlassCard
              className="p-0 overflow-hidden min-h-[180px] h-full"
              data-ocid="contact-map"
            >
              <div
                className="relative w-full h-full min-h-[180px] flex flex-col items-center justify-center gap-3"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.22 0.05 280 / 0.7) 0%, oklch(0.18 0.08 260 / 0.8) 50%, oklch(0.20 0.06 240 / 0.7) 100%)",
                }}
              >
                {/* Grid lines decoration */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, oklch(0.72 0.28 283) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.72 0.28 283) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                {/* Pin */}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center ring-4 ring-primary/20 animate-bounce">
                    <MapPin className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold">123 EduPath Street</p>
                    <p className="text-xs text-muted-foreground">
                      Learning City
                    </p>
                  </div>
                </div>
                {/* Subtle radial glow under pin */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, oklch(0.72 0.28 283 / 0.12) 0%, transparent 65%)",
                  }}
                />
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
