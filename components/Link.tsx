interface LinkProps {
  children: string;
  href: string;
  target?: "_blank";
  displayBlock?: boolean;
}

export default function Link({
  children,
  href,
  target,
  displayBlock = false,
}: LinkProps) {
  const opensInNewTab = target === "_blank";
  return (
    <a
      href={href}
      target={target}
      rel={opensInNewTab ? "noopener" : undefined}
      className={`text-pink-highlight underline underline-offset-5 decoration-1 ${displayBlock ? "block" : ""}`}
    >
      {opensInNewTab ? <ExternalLinkText text={children} /> : children}
    </a>
  );
}

/** Keeps the indicator on the same line as the link's last word. */
function ExternalLinkText({ text }: { text: string }) {
  const lastWordStart = text.lastIndexOf(" ") + 1;
  return (
    <>
      {text.slice(0, lastWordStart)}
      <span className="whitespace-nowrap">
        {text.slice(lastWordStart)}
        <ExternalLinkIndicator />
      </span>
    </>
  );
}

function ExternalLinkIndicator() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="inline-block w-[0.6em] h-[0.6em] ml-[0.2em] align-[0.15em]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 2h6v6M10 2 2 10" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}
