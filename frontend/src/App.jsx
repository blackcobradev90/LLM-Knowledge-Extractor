import { useState } from "react";

export default function App() {
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const analyzeText = async (text) => {
    try {
      const res = await fetch("/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) {
        throw new Error("Failed to analyze text");
      }

      return await res.json();
    } catch (err) {
      console.error("Error:", err);
      return {
        summary: "Error analyzing text",
        metadata: {},
      };
    }
  };

  const handleAnalyze = async () => {
    if (inputText.trim().length < 100) {
      setError("⚠️ Please enter at least 100 characters of text.");
      return;
    }
    setError("");
    setLoading(true);
    const res = await analyzeText(inputText);
    setResult(res);
    setLoading(false);
  };

  const isDisabled = loading || inputText.trim().length < 100;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          LLM Knowledge Extractor
        </h1>

        <textarea
          className="w-full h-40 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
          placeholder="Paste unstructured text here (min 100 chars)..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={handleAnalyze}
          disabled={isDisabled}
          className={`w-full py-3 rounded-xl font-medium transition ${
            isDisabled
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
          }`}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {result && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Summary</h2>
              <p className="text-gray-700 mt-1">{result.summary}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Structured Metadata
              </h2>
              <pre className="mt-2 bg-gray-100 p-4 rounded-xl text-sm overflow-x-auto">
                {JSON.stringify(result.metadata, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
