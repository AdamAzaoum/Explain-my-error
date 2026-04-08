import React, { useState } from 'react';
import { ErrorAnalysis } from '@/lib/errorAnalyzer';

interface AnalysisOutputProps {
  analysis: ErrorAnalysis;
}

export default function AnalysisOutput({ analysis }: AnalysisOutputProps) {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = async (text: string, section: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const sections = [
    {
      id: 'what',
      title: '💡 What It Means',
      content: analysis.whatItMeans,
      color: 'border-blue-500',
    },
    {
      id: 'why',
      title: '🔍 Why It Happens',
      content: analysis.whyItHappens,
      color: 'border-yellow-500',
    },
    {
      id: 'how',
      title: '🔧 How To Fix',
      content: analysis.howToFix,
      color: 'border-green-500',
    },
    {
      id: 'prevention',
      title: '🛡️ Prevention Tips',
      content: analysis.preventionTips,
      color: 'border-purple-500',
    },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {sections.map((section) => (
        <div
          key={section.id}
          className={`bg-gray-900 border-l-4 ${section.color} rounded-lg p-6 relative group`}
        >
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-semibold text-white">{section.title}</h3>
            <button
              onClick={() => copyToClipboard(section.content, section.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 text-xs bg-gray-800 hover:bg-gray-700 rounded text-gray-300 border border-gray-700"
              title="Copy to clipboard"
            >
              {copiedSection === section.id ? '✓ Copied!' : '📋 Copy'}
            </button>
          </div>
          <p className="text-gray-300 whitespace-pre-line leading-relaxed">
            {section.content}
          </p>
        </div>
      ))}

      {analysis.correctedCode && (
        <div className="bg-gray-900 border-l-4 border-cyan-500 rounded-lg p-6 relative group">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-semibold text-white">✨ Corrected Code</h3>
            <button
              onClick={() => copyToClipboard(analysis.correctedCode!, 'code')}
              className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 text-xs bg-gray-800 hover:bg-gray-700 rounded text-gray-300 border border-gray-700"
              title="Copy to clipboard"
            >
              {copiedSection === 'code' ? '✓ Copied!' : '📋 Copy'}
            </button>
          </div>
          <pre className="bg-black rounded p-4 overflow-x-auto">
            <code className="text-sm text-green-400">{analysis.correctedCode}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
