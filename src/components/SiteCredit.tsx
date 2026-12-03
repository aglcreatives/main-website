/** Global agency attribution — use only in standard credit placements (e.g. site footer). */
export const TREVIK_TECHNOLOGIES_URL = 'https://trevyk.in';
export const TREVIK_TECHNOLOGIES_NAME = 'Trevyk Technologies';

const creditLinkClassName =
  'text-white/70 hover:text-[#FF9933] transition-colors underline-offset-2 hover:underline';

interface SiteCreditProps {
  className?: string;
  /** Footer uses light-on-dark; other surfaces can override wrapper styles. */
  linkClassName?: string;
}

export function SiteCredit({ className, linkClassName = creditLinkClassName }: SiteCreditProps) {
  return (
    <span className={className}>
      Built by{' '}
      <a
        href={TREVIK_TECHNOLOGIES_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {TREVIK_TECHNOLOGIES_NAME}
      </a>
    </span>
  );
}