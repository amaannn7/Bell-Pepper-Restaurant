import { IconInfo, IconPin } from "@/components/ui/Icons";

/**
 * Shown in place of a WhatsApp send button while the restaurant's WhatsApp number is not set
 * (Admin > Restaurant details), so no form ever opens WhatsApp without a recipient.
 */
export function WhatsAppPending({ text, directions }: { text: string; directions?: { href: string; label: string } }) {
  return (
    <div className="rounded-[18px] bg-linen p-5" role="note">
      <p className="flex gap-3 text-ink-3">
        <IconInfo size={18} className="mt-1 shrink-0 text-bronze" />
        {text}
      </p>
      {directions ? (
        <a href={directions.href} target="_blank" rel="noopener noreferrer" className="btn btn-dark action mt-5 !min-h-11">
          <IconPin size={17} /> {directions.label}
        </a>
      ) : null}
    </div>
  );
}
