import { useState } from "react";

function URLEncode() {
  const [plain, setPlain] = useState("https://example.com?q=hello world");
  const [encoded, setEncoded] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const encode = () => {
    try {
      setEncoded(encodeURIComponent(plain));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to encode");
    }
  };

  const decode = () => {
    try {
      setPlain(decodeURIComponent(encoded.trim()));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to decode");
    }
  };

  const copyEncoded = async () => {
    if (!encoded) return;
    try {
      await navigator.clipboard.writeText(encoded);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to copy output");
    }
  };

  const clearAll = () => {
    setPlain("");
    setEncoded("");
    setError(null);
    setCopied(false);
  };

  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold text-slate-900">URL Encode</h1>
        <p className="text-sm text-slate-600">
          Encode text to URL-safe form or decode percent-encoded strings back to text.
        </p>
      </header>

      <div className="flex gap-6">
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <span>Text</span>
            <div className="flex gap-2">
              <button
                className="rounded border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                onClick={clearAll}
                type="button"
              >
                Clear
              </button>
              <button
                className="rounded bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                onClick={encode}
                type="button"
              >
                Encode →
              </button>
            </div>
          </div>
          <textarea
            className="h-48 w-full resize-none rounded border border-slate-200 bg-white p-3 font-mono text-sm text-slate-900 shadow-sm focus:border-slate-400 focus:outline-none"
            value={plain}
            onChange={(e) => setPlain(e.target.value)}
            spellCheck={false}
            placeholder="Type or paste text here"
          />
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <span>URL Encoded</span>
            <div className="flex gap-2">
              <button
                className="rounded border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                onClick={copyEncoded}
                type="button"
                disabled={!encoded}
              >
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                className="rounded bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                onClick={decode}
                type="button"
              >
                ← Decode
              </button>
            </div>
          </div>
          <textarea
            className="h-48 w-full resize-none rounded border border-slate-200 bg-white p-3 font-mono text-sm text-slate-900 shadow-sm focus:border-slate-400 focus:outline-none"
            value={encoded}
            onChange={(e) => setEncoded(e.target.value)}
            spellCheck={false}
            placeholder="Encoded output will appear here"
          />
        </div>
      </div>

      {error ? <p className="text-sm text-rose-600">Error: {error}</p> : null}
    </section>
  );
}

export default URLEncode;
