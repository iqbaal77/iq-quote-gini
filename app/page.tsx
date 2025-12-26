'use client';

import { useState } from 'react';

export default function Home() {
  const [quote, setQuote] = useState('');
  const [tone, setTone] = useState('motivational');
  const [loading, setLoading] = useState(false);

  const generateQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generateQuote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tone }),
      });

      const data = await response.json();

      if (data.quote) {
        setQuote(data.quote);
      } else {
        setQuote('Failed to generate quote. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      setQuote('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 transform transition-all duration-300 hover:scale-[1.02]">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text animate-pulse">
            AI Quote Generator
          </h1>

          <div className="mb-6">
            <label htmlFor="tone" className="block text-sm font-medium text-gray-700 mb-2">
              Choose a tone:
            </label>
            <select
              id="tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none transition-colors duration-300 bg-white text-gray-800 cursor-pointer hover:border-purple-400"
            >
              <option value="motivational">Motivational</option>
              <option value="funny">Funny</option>
              <option value="inspirational">Inspirational</option>
            </select>
          </div>

          <button
            onClick={generateQuote}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 mb-6"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Generating...
              </span>
            ) : (
              'Generate Quote'
            )}
          </button>

          <div className="min-h-[150px] bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-100">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="inline-block animate-bounce">
                    <svg
                      className="w-12 h-12 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <p className="text-purple-600 mt-2 font-medium">Creating wisdom...</p>
                </div>
              </div>
            ) : quote ? (
              <div className="animate-fade-in">
                <p className="text-gray-800 text-lg md:text-xl leading-relaxed text-center font-medium italic">
                  "{quote}"
                </p>
              </div>
            ) : (
              <p className="text-gray-400 text-center italic">
                Click the button above to generate an AI-powered quote
              </p>
            )}
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Powered by <span className="font-semibold bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text">Muhammad Iqbal</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
