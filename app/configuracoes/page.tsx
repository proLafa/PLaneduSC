'use client';

import { useState, useEffect } from 'react';
import { Key, Save, Eye, EyeOff } from 'lucide-react';

export default function ConfiguracoesPage() {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const key = localStorage.getItem('groq_api_key') || '';
    setApiKey(key);
  }, []);

  const saveKey = () => {
    localStorage.setItem('groq_api_key', apiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Configurações</h1>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center mb-6">
          <Key className="w-6 h-6 text-blue-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-800">Integração Groq AI</h2>
        </div>

        <p className="text-gray-600 mb-6">
          Insira sua chave de API da Groq para habilitar recursos de inteligência artificial,
          como análise de desempenho e sugestões pedagógicas.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">Groq API Key</label>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="gsk_..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <button
            onClick={saveKey}
            className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Save className="w-4 h-4 mr-2" />
            {saved ? 'Salvo!' : 'Salvar Chave'}
          </button>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
        <h3 className="font-bold text-blue-800 mb-2">Por que usar Groq?</h3>
        <ul className="list-disc list-inside text-blue-700 space-y-2 text-sm">
          <li>Análise automática de tendências de notas</li>
          <li>Geração de feedbacks personalizados para alunos</li>
          <li>Sugestões de materiais baseados no desempenho</li>
          <li>Suporte rápido via chat inteligente</li>
        </ul>
      </div>
    </div>
  );
}
