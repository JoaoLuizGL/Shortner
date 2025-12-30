import React, { useState } from "react";
import { shortenUrl } from "../services/api";

export const ShortnerForm: React.FC = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    setError(null);
    setShortUrl(null);
    setLoading(true);

    try {
      const result = await shortenUrl(url);
      setShortUrl(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Cole sua URL aqui"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Encurtando..." : "Encurtar"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {shortUrl && (
        <p>
          URL encurtada:{" "}
          <a
            href={`http://localhost:3000/${shortUrl}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            http://localhost:3000/{shortUrl}
          </a>
        </p>
      )}
    </div>
  );
};
