import { useState } from "react";

type HashAlg = "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512";

const algorithms: HashAlg[] = ["SHA-256", "SHA-1", "SHA-384", "SHA-512"];

const bufferToHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

const hashText = async (text: string, algorithm: HashAlg) => {
  if (!window.crypto?.subtle) {
    throw new Error("SubtleCrypto is not available in this environment.");
  }
  const data = new TextEncoder().encode(text);
  const digest = await window.crypto.subtle.digest(algorithm, data);
  return bufferToHex(digest);
};

function Hash() {
  const [input, setInput] = useState("Hello, world!");
  const [algorithm, setAlgorithm] = useState<HashAlg>("SHA-256");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleHash = async () => {
    setLoading(true);
    setError(null);
    setCopied(false);
    try {
      const hex = await hashText(input, algorithm);
      setOutput(hex);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to hash input");
    } finally {
      setLoading(false);
    }
  };

  const copyOutput = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to copy output");
    }
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setError(null);
    setCopied(false);
  };

  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold text-slate-900">Hash</h1>
        <p className="text-sm text-slate-600">
          Hash text using SHA algorithms (SHA-1, SHA-256, SHA-384, SHA-512).
        </p>
      </header>

      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="hash-alg">
              Algorithm
            </label>
            <select
              id="hash-alg"
              className="rounded border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 shadow-sm focus:border-slate-400 focus:outline-none"
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as HashAlg)}
            >
              {algorithms.map((alg) => (
                <option key={alg} value={alg}>
                  {alg}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <button
              className="rounded bg-slate-900 px-3 py-2 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
              onClick={handleHash}
              type="button"
              disabled={loading || !input}
            >
              {loading ? "Hashing..." : "Hash"}
            </button>
            <button
              className="rounded border border-slate-200 px-3 py-2 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
              onClick={clearAll}
              type="button"
              disabled={loading}
            >
              Clear
            </button>
            <button
              className="rounded border border-slate-200 px-3 py-2 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
              onClick={copyOutput}
              type="button"
              disabled={!output}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="text-sm font-medium text-slate-700">Input</div>
            <textarea
              className="h-48 w-full resize-none rounded border border-slate-200 bg-white p-3 font-mono text-sm text-slate-900 shadow-sm focus:border-slate-400 focus:outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
              placeholder="Type or paste text to hash"
            />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-slate-700">Hex output</div>
            <div className="min-h-[6rem] rounded border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-900">
              {output || "Hash output will appear here"}
            </div>
          </div>
        </div>

        {error ? <p className="text-sm text-rose-600">Error: {error}</p> : null}
      </div>
    </section>
  );
}

export default Hash;
