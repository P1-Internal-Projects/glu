"use client";

import { useEffect, useState } from "react";

/** A shell command with a copy button. `{origin}` is filled with this site's origin. */
export function CopyCommand({ command, label }: { command: string; label?: string }) {
  const [origin, setOrigin] = useState("https://<this-site>");
  const [copied, setCopied] = useState(false);
  useEffect(() => setOrigin(window.location.origin), []);
  const text = command.replaceAll("{origin}", origin);
  return (
    <div className="lib-cmd">
      {label && <span className="lib-cmd-label">{label}</span>}
      <pre>
        <code>{text}</code>
      </pre>
      <button
        type="button"
        className="lib-copy"
        onClick={() => {
          void navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
