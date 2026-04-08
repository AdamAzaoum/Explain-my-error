import React, { useState } from 'react';
import ErrorInput from '@/components/ErrorInput';
import CodeInput from '@/components/CodeInput';
import AnalysisOutput from '@/components/AnalysisOutput';
import LoadingSpinner from '@/components/LoadingSpinner';
import ExampleErrors from '@/components/ExampleErrors';
import { ErrorAnalysis } from '@/lib/errorAnalyzer';

export default function Home() {
  const [error, setError] = useState('');
  const [code, setCode] = useState('');
  const [analysis, setAnalysis] = useState<ErrorAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleAnalyze = async () => {
    if (!error.trim()) {
      setApiError('Please enter an error message');
      return;
    }

    setLoading(true);
    setApiError('');
    setAnalysis(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          error: error.trim(),
          code: code.trim() || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze error');
      }

      const data: ErrorAnalysis = await response.json();
      setAnalysis(data);
    } catch (err) {
      setApiError('Failed to analyze error. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectExample = (exampleError: string, exampleCode?: string) => {
    setError(exampleError);
    setCode(exampleCode || '');
    setAnalysis(null);
    setApiError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Explain My Code Error
          </h1>
          <p className="text-xl text-gray-400">
            Instantly understand and fix programming errors
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
            <span className="px-3 py-1 bg-gray-800 rounded-full border border-gray-700">
              AI-Powered
            </span>
            <span className="px-3 py-1 bg-gray-800 rounded-full border border-gray-700">
              Open Source
            </span>
            <span className="px-3 py-1 bg-gray-800 rounded-full border border-gray-700">
              Free to Use
            </span>
          </div>
        </header>

        {/* Main Card */}
        <div className="bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-700">
          <ExampleErrors onSelectExample={handleSelectExample} />

          <ErrorInput
            value={error}
            onChange={setError}
            label="Error Message *"
            placeholder="Paste your error message here... (e.g., TypeError: Cannot read property 'map' of undefined)"
          />

          <CodeInput
            value={code}
            onChange={setCode}
            label="Your Code (Optional)"
            placeholder="Paste your code here for better context..."
          />

          <div className="flex justify-center">
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold rounded-lg shadow-lg transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : '🔍 Explain Error'}
            </button>
          </div>

          {apiError && (
            <div className="mt-6 p-4 bg-red-900/30 border border-red-700 rounded-lg text-red-300 text-center">
              {apiError}
            </div>
          )}
        </div>

        {/* Results */}
        {loading && (
          <div className="mt-8">
            <LoadingSpinner message="Analyzing your error..." />
          </div>
        )}

        {analysis && !loading && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              Analysis Results
            </h2>
            <AnalysisOutput analysis={analysis} />
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p className="mb-2">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
          <p>
            Open source on{' '}
            <a
              href="https://github.com/AdamAzaoum/Explain-my-error"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              GitHub
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
