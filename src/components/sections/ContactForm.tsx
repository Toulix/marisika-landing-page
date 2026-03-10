"use client";

export function ContactForm() {
  return (
    <form
      className="space-y-5 rounded-2xl border border-brand-muted bg-white p-6 shadow-sm"
      onSubmit={(e) => e.preventDefault()}
      aria-label="Formulaire de contact"
      data-reveal="fade-up"
      data-state="visible"
    >
      {[
        { id: "name",    label: "Nom",        type: "text",  placeholder: "Votre nom complet",  required: true  },
        { id: "email",   label: "Email",       type: "email", placeholder: "votre@email.com",    required: true  },
        { id: "phone",   label: "Téléphone",   type: "tel",   placeholder: "email",  required: false }
      ].map(({ id, label, type, placeholder, required }) => (
        <div key={id}>
          <label htmlFor={id} className="block text-sm font-semibold text-brand-primary">
            {label} {required && <span className="text-brand-copper">*</span>}
          </label>
          <input
            id={id}
            type={type}
            placeholder={placeholder}
            required={required}
            className="mt-2 w-full rounded-xl border border-border-input bg-bg-input px-4 py-3 text-sm text-foreground placeholder:text-text-muted focus:border-brand-accent focus:outline-none focus:ring-3 focus:ring-brand-accent/20 transition-colors"
          />
        </div>
      ))}

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-brand-primary">
          Message <span className="text-brand-copper">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Votre message..."
          required
          className="mt-2 w-full rounded-xl border border-border-input bg-bg-input px-4 py-3 text-sm text-foreground placeholder:text-text-muted focus:border-brand-accent focus:outline-none focus:ring-3 focus:ring-brand-accent/20 transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-brand-accent py-3 font-semibold text-white transition-all hover:opacity-90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
      >
        Envoyer le message
      </button>
    </form>
  );
}
