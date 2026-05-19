'use client';

import { useState } from 'react';

export default function Home() {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResults(null);

    if (!title.trim()) {
      setError('Inserisci il titolo del libro.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/concepts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Errore durante la comunicazione con il server.');
      }

      setResults(data.concepts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <header className="header">
        <h1 className="title">Book Concepts</h1>
        <p className="subtitle">Scopri le 5 lezioni più importanti di qualsiasi libro in pochi secondi, grazie all'Intelligenza Artificiale.</p>
      </header>

      <section className="glass-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title" className="form-label">Titolo del Libro (ed eventuale autore)</label>
            <input
              id="title"
              type="text"
              className="form-input"
              placeholder="Es. Il Nome della Rosa, Umberto Eco"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button type="submit" className="btn" disabled={loading}>
            {loading ? (
              <>
                <div className="spinner"></div>
                Ricerca in corso...
              </>
            ) : (
              'Estrai i Concetti Chiave'
            )}
          </button>
        </form>
      </section>

      {results && (
        <section className="results-container">
          {results.map((concept, index) => (
            <div key={index} className="concept-card">
              <div className="concept-number">{index + 1}</div>
              <h3 className="concept-title">{concept.title}</h3>
              <p className="concept-description">{concept.description}</p>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
