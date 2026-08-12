"use client";

import { useState } from "react";

export function CopyBlock({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — the command is selectable either way
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded-md border-2 border-ink bg-paper px-4 py-3.5 text-left shadow-hard-sm">
      <code className="font-mono text-[13px] font-semibold break-all">
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy command"
        className="shrink-0 cursor-pointer rounded-md border-2 border-ink bg-yellow px-3 py-1 text-xs font-bold text-[#141414] transition-transform duration-100 hover:-translate-y-0.5 active:translate-y-0"
      >
        {copied ? "copied" : "copy"}
      </button>
    </div>
  );
}
