import { useMemo, useState } from "react";

const defaultJson = '{\n  "hello": "world"\n}';
const INDENT = "  ";

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const renderValue = (value: unknown, depth = 0): string => {
  const pad = INDENT.repeat(depth);
  const nextPad = INDENT.repeat(depth + 1);

  if (value === null) {
    return '<span class="text-amber-700">null</span>';
  }

  if (typeof value === "string") {
    return `<span class="text-emerald-700">"${escapeHtml(value)}"</span>`;
  }

  if (typeof value === "number") {
    return `<span class="text-indigo-700">${value}</span>`;
  }

  if (typeof value === "boolean") {
    return `<span class="text-amber-700">${value}</span>`;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value
      .map((item) => `${nextPad}${renderValue(item, depth + 1)}`)
      .join(",\n");
    return `[
${items}
${pad}]`;
  }

  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return "{}";
    const rendered = entries
      .map(
        ([key, val]) =>
          `${nextPad}<span class="text-sky-700">"${escapeHtml(key)}"</span>: ${renderValue(val, depth + 1)}`,
      )
      .join(",\n");
    return `{
${rendered}
${pad}}`;
  }

  return `<span class="text-rose-700">${escapeHtml(String(value))}</span>`;
};

function JsonViewer() {
  const [input, setInput] = useState(defaultJson);
  const [error, setError] = useState<string | null>(null);
  const [formatted, setFormatted] = useState<string>(defaultJson);

  const parsedPreview = useMemo(() => {
    try {
      return JSON.parse(formatted);
    } catch (_) {
      return null;
    }
  }, [formatted]);

  const highlighted = useMemo(() => {
    if (!parsedPreview) return escapeHtml(formatted);
    return renderValue(parsedPreview);
  }, [parsedPreview, formatted]);

  const parseInput = () => {
    try {
      const parsed = JSON.parse(input);
      const pretty = JSON.stringify(parsed, null, 2);
      setFormatted(pretty);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON");
    }
  };

  const clearAll = () => {
    setInput("");
    setFormatted("");
    setError(null);
  };

  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold text-slate-900">JSON Viewer</h1>
        <p className="text-sm text-slate-600">
          Paste JSON, parse it, and view a pretty-printed version. Errors are
          shown below.
        </p>
      </header>

      <div className="flex gap-6">
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <span>Input</span>
            <button
              className="rounded border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              onClick={clearAll}
              type="button"
            >
              Clear
            </button>
          </div>
          <textarea
            className="h-56 w-full resize-none rounded border border-slate-200 bg-white p-3 font-mono text-sm text-slate-900 shadow-sm focus:border-slate-400 focus:outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            placeholder="Paste JSON here"
          />
          <div className="flex gap-3 text-sm">
            <button
              className="rounded bg-slate-900 px-3 py-2 font-semibold text-white transition hover:bg-slate-800"
              onClick={parseInput}
              type="button"
            >
              Parse & Format
            </button>
          </div>
          {error ? (
            <p className="text-sm text-rose-600">Error: {error}</p>
          ) : null}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <span>Formatted</span>
            <span className="text-xs font-normal text-slate-500">
              Syntax highlighted
            </span>
          </div>
          <div className="h-56 w-full overflow-auto rounded border border-slate-200 bg-white shadow-inner">
            <pre
              className="whitespace-pre p-3 font-mono text-sm text-slate-900"
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          </div>
          {!parsedPreview ? (
            <p className="text-xs text-amber-700">
              Invalid JSON. Showing unparsed content above.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default JsonViewer;
