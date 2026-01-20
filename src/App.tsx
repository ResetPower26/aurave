import { useState } from "react";
import Base64 from "./pages/Base64";
import Hash from "./pages/Hash";
import JsonViewer from "./pages/JsonViewer";
import URLEncode from "./pages/URLEncode";

type ActivePage = "json" | "base64" | "hash" | "url";

const pages: Record<ActivePage, () => JSX.Element> = {
  json: JsonViewer,
  base64: Base64,
  hash: Hash,
  url: URLEncode,
};

function App() {
  const [activePage, setActivePage] = useState<ActivePage>("json");
  const Page = pages[activePage];

  const baseBtn =
    "w-full rounded-md px-3 py-2 text-left font-medium transition";
  const activeBtn = "bg-slate-900 text-white hover:bg-slate-900";
  const inactiveBtn = "bg-white text-slate-900 hover:bg-slate-100";

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      <aside className="w-60 border-r border-slate-200 bg-white p-4">
        <div className="mb-4 text-lg font-semibold">Tools</div>
        <div className="space-y-2">
          <button
            className={`${baseBtn} ${activePage === "json" ? activeBtn : inactiveBtn}`}
            onClick={() => setActivePage("json")}
            type="button"
          >
            JSON Viewer
          </button>
          <button
            className={`${baseBtn} ${activePage === "base64" ? activeBtn : inactiveBtn}`}
            onClick={() => setActivePage("base64")}
            type="button"
          >
            Base64
          </button>
          <button
            className={`${baseBtn} ${activePage === "url" ? activeBtn : inactiveBtn}`}
            onClick={() => setActivePage("url")}
            type="button"
          >
            URL Encode
          </button>
          <button
            className={`${baseBtn} ${activePage === "hash" ? activeBtn : inactiveBtn}`}
            onClick={() => setActivePage("hash")}
            type="button"
          >
            Hash
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-6">
        <Page />
      </main>
    </div>
  );
}

export default App;
