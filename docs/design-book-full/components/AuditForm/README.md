# AuditForm
The lead form for the hero, `/free-audit/` and the final CTA. It asks for what a towing owner knows: business name, city, email.

- One row on desktop inside a `bg-raised` `radius-lg` shell; stacked on mobile. Inputs are 52px tall with 16px text (no iOS zoom).
- Focus: border to `border-strong` plus the 2px `focus` ring. Validate on blur; errors appear in plain words under the field.
- Submit: the label changes to "Checking…", then a `role="status"` success panel replaces the form.
- Real labels (visually hidden) and autocomplete attributes. Add Cloudflare Turnstile in invisible mode.
- The "48 hours" promise is an example; set your real turnaround.
