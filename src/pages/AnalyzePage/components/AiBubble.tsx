
/** بابل سمت چپ — پاسخ هوش مصنوعی */
export function AiBubble({
  children,
  icon,
  title,
  noPadding,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  title?: string;
  noPadding?: boolean;
}) {
  return (
    <div className="flex flex-col items-start gap-2 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {/* Avatar */}
      <div className="bg-action h-9 w-9 rounded-2xl flex items-center justify-center text-on-action shrink-0 shadow-card md:me-auto">
        {icon}
      </div>
      {/* Bubble */}
      <div className="w-full max-w-lg md:max-w-none bg-surface rounded-2xl border border-line/80 shadow-sm overflow-hidden">
        {title && (
          <div className="px-5 pt-4 pb-2 border-b border-line">
            <p className="text-sm font-medium text-ink-soft">{title}</p>
          </div>
        )}
        <div className={noPadding ? "" : "p-5"}>
          {children}
        </div>
      </div>
    </div>
  );
}
