'use client';

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface GroqAnalysisProps {
  data: any;
  type: 'general' | 'student';
}

export default function GroqAnalysis({ data, type }: GroqAnalysisProps) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getAnalysis = async () => {
    const apiKey = localStorage.getItem('groq_api_key');
    if (!apiKey) {
      alert('Por favor, configure sua Groq API Key nas configurações.');
      return;
    }

    setLoading(true);
    try {
      const prompt = type === 'general'
        ? `Analise estes dados gerais da turma e me dê 3 pontos de atenção ou melhoria: ${JSON.stringify(data)}`
        : `Analise o desempenho deste aluno e sugira como ele pode melhorar: ${JSON.stringify(data)}`;

      const res = await fetch('/api/groq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, apiKey })
      });

      const result = await res.json();
      if (result.error) throw new Error(result.error);
      setAnalysis(result.content);
    } catch (error) {
      console.error(error);
      alert('Falha ao obter análise da IA.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center text-indigo-700">
          <Sparkles className="w-5 h-5 mr-2" />
          <h3 className="font-bold">Análise Inteligente (Groq AI)</h3>
        </div>
        <button
          onClick={getAnalysis}
          disabled={loading}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition disabled:opacity-50 flex items-center"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analisando...
            </>
          ) : (
            'Gerar Insight'
          )}
        </button>
      </div>

      {analysis ? (
        <div className="prose prose-indigo max-w-none text-gray-700 text-sm leading-relaxed whitespace-pre-wrap bg-white/50 p-4 rounded-lg">
          {analysis}
        </div>
      ) : (
        <p className="text-gray-500 text-sm italic">
          Clique no botão para gerar uma análise pedagógica automática baseada nos dados atuais.
        </p>
      )}
    </div>
  );
}
