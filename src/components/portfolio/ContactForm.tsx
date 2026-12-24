import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { personal } from "@/data/portfolio";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, type ContactInput } from "@/lib/contact.schema";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-destructive">
      {message}
    </p>
  );
}

export function ContactForm() {
  const send = useServerFn(submitContact);
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });

  const mutation = useMutation({
    mutationFn: async (input: ContactInput) => {
      const result = await send({ data: input });
      if (!result.ok) throw new Error("not stored");
      return result;
    },
    onSuccess: () => reset(),
  });

  const fallbackHref = () => {
    const v = getValues();
    return `mailto:${personal.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}`)}`;
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
      className="card-surface space-y-5 p-6 sm:p-8"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="cf-name">Full Name</Label>
          <Input id="cf-name" autoComplete="name" className="mt-2" aria-invalid={!!errors.name} aria-describedby="cf-name-err" {...register("name")} />
          <FieldError id="cf-name-err" message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="cf-email">Email Address</Label>
          <Input id="cf-email" type="email" autoComplete="email" className="mt-2" aria-invalid={!!errors.email} aria-describedby="cf-email-err" {...register("email")} />
          <FieldError id="cf-email-err" message={errors.email?.message} />
        </div>
      </div>
      <div>
        <Label htmlFor="cf-subject">Subject</Label>
        <Input id="cf-subject" className="mt-2" aria-invalid={!!errors.subject} aria-describedby="cf-subject-err" {...register("subject")} />
        <FieldError id="cf-subject-err" message={errors.subject?.message} />
      </div>
      <div>
        <Label htmlFor="cf-message">Message</Label>
        <Textarea id="cf-message" rows={6} className="mt-2" aria-invalid={!!errors.message} aria-describedby="cf-message-err" {...register("message")} />
        <FieldError id="cf-message-err" message={errors.message?.message} />
      </div>
      {/* Spam trap: hidden from people, left empty by them. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <Button type="submit" size="lg" disabled={mutation.isPending} className="w-full sm:w-auto">
        {mutation.isPending ? <Loader2 aria-hidden="true" className="animate-spin" /> : <Send aria-hidden="true" />}
        {mutation.isPending ? "Sending…" : "Send Message"}
      </Button>

      <div aria-live="polite">
        {mutation.isSuccess ? (
          <p className="flex items-start gap-2 rounded-xl border border-success/40 bg-success/10 p-3 text-sm">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
            Your message has been received. Thank you for reaching out.
          </p>
        ) : null}
        {mutation.isError ? (
          <p className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destructive" />
            <span>
              Your message could not be sent. Please try again, or{" "}
              <a className="font-medium text-primary underline underline-offset-4" href={fallbackHref()}>
                send it from your own email app
              </a>
              .
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
