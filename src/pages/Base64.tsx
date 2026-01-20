import { useState } from "react";

function Base64() {
  const [plain, setPlain] = useState("Hello, world!");
  const [encoded, setEncoded] = useState("");
  const [error, setError] = useState<string | null>(null);

  const encode = () => {
    try {
      const bytes = new TextEncoder().encode(plain);
      const binary = Array.from(bytes, (b) => String.fromCharCode(b)).join("");
      setEncoded(btoa(binary));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to encode");
    }
  };

  const decode = () => {
    try {
      const binary = atob(encoded.trim());
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      setPlain(new TextDecoder().decode(bytes));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to decode");
    }
  };

  const clearAll = () => {
    setPlain("");
    setEncoded("");
    setError(null);
  };

  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold text-slate-900">Base64</h1>
        <p className="text-sm text-slate-600">
          Encode text to Base64 or decode Base64 back to text. Handles UTF-8
          content.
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
            <span>Base64</span>
            <button
              className="rounded bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
              onClick={decode}
              type="button"
            >
              ← Decode
            </button>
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

export default Base64;
