import React, { useState } from "react";
import { shortenUrl } from "../services/api";
import { Copy, Check } from "lucide-react";

export const ShortnerForm: React.FC = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullShortUrl = `http://localhost:3000/${shortUrl}`;

  async function handleSubmit() {
    if (!url) return setError("Por favor, insira uma URL");
    
    setError(null);
    setLoading(true);

    try {
      const result = await shortenUrl(url);
      setShortUrl(result);
      setShowModal(true); // Abre o modal ao ter sucesso
      setUrl(""); // Limpa o input
    } catch (err: any) {
      setError(err.message || "Ocorreu um erro ao encurtar");
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = async () => {
    if (!shortUrl) return;
    try {
      await navigator.clipboard.writeText(fullShortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reseta após 2s
    } catch (err) {
      console.error("Falha ao copiar: ", err);
    }
  };

  return (
    <div className="input-group">
      <input
        type="text"
        placeholder="Cole sua URL longa aqui..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Processando..." : "Encurtar URL"}
      </button>

      {error && <p style={{ color: "#ef4444", fontSize: "0.9rem" }}>{error}</p>}

      {/* Estrutura do Modal */}
      {showModal && shortUrl && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>🎉 Link Pronto!</h2>
            <p>Sua URL encurtada é:</p>
            
            {/* Novo Container da URL com Botão de Copiar */}
            <div className="url-copy-container">
              <a
                href={fullShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="short-url-link"
              >
                {fullShortUrl}
              </a>
              <button 
                className={`copy-btn ${copied ? 'copied' : ''}`} 
                onClick={handleCopy}
                aria-label="Copiar URL"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>

            <button className="close-btn" onClick={() => setShowModal(false)}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};