import { P1Lockup } from "../p1-lockup";
import styles from "../welcome-block.module.css";

export interface WelcomeBlockRenderProps {
  heading?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  footnote?: string;
  showLogo?: boolean;
}

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;
const SAFE_HREF = /^(https?:\/\/|\/(?!\/)|\.\.?\/|#|\?)/i;
const URL_SEPARATORS = /[\\\t\n\r]/;

function safeHref(href = "") {
  const trimmed = href.trim();
  return !URL_SEPARATORS.test(trimmed) && SAFE_HREF.test(trimmed) ? trimmed : undefined;
}

function Footnote({ text }: { text: string }) {
  // split() with two capture groups yields [text, label, href, text, label, href, ...text].
  const parts = text.split(LINK_PATTERN);

  return parts.map((part, i) => {
    if (i % 3 === 0) return part;
    if (i % 3 === 2) return null;
    const href = safeHref(parts[i + 1]);
    return href ? (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
        {part}
      </a>
    ) : (
      part
    );
  });
}

export function WelcomeBlockRender(props: WelcomeBlockRenderProps) {
  return (
    <div className={styles.surface}>
      <div className={styles.inner}>
        {props.showLogo !== false && <P1Lockup />}
        <h1 className={styles.heading}>{props.heading}</h1>
        <p className={styles.description}>{props.description}</p>
        <div className={styles.actions}>
          <a className={styles.button} href={safeHref(props.ctaHref) ?? "/"}>
            {props.ctaLabel}
          </a>
        </div>
        {props.footnote && (
          <p className={styles.footnote}>
            <Footnote text={props.footnote} />
          </p>
        )}
      </div>
    </div>
  );
}
