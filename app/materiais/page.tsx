'use client';

import { useState, useEffect } from 'react';
import { Material } from '@/types';
import { FileText, Plus, Trash2, ExternalLink } from 'lucide-react';

export default function MateriaisPage() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMaterial, setNewMaterial] = useState({ title: '', type: 'PDF' as Material['type'], url: '' });

  useEffect(() => {
    const saved = localStorage.getItem('materials');
    if (saved) setMaterials(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('materials', JSON.stringify(materials));
  }, [materials]);

  const addMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    const m: Material = {
      ...newMaterial,
      id: Math.random().toString(36).substr(2, 9),
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setMaterials([...materials, m]);
    setIsModalOpen(false);
    setNewMaterial({ title: '', type: 'PDF', url: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Materiais Didáticos</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Material
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700">Título</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Tipo</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Data Upload</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {materials.map((m) => (
              <tr key={m.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <FileText className="w-5 h-5 mr-3 text-blue-500" />
                    <span className="font-medium text-gray-800">{m.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase">
                    {m.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500">{m.uploadDate}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <a
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                    <button
                      onClick={() => setMaterials(materials.filter(item => item.id !== m.id))}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {materials.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                  Nenhum material disponível.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={addMaterial} className="bg-white rounded-xl p-6 w-full max-w-md space-y-4">
            <h2 className="text-xl font-bold text-gray-800">Novo Material Didático</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
              <input
                required
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={newMaterial.title}
                onChange={e => setNewMaterial({...newMaterial, title: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={newMaterial.type}
                onChange={e => setNewMaterial({...newMaterial, type: e.target.value as Material['type']})}
              >
                <option value="PDF">PDF</option>
                <option value="Video">Vídeo</option>
                <option value="Link">Link Externo</option>
                <option value="Outro">Outro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL / Link</label>
              <input
                type="url"
                required
                placeholder="https://"
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={newMaterial.url}
                onChange={e => setNewMaterial({...newMaterial, url: e.target.value})}
              />
            </div>
            <div className="flex justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Adicionar Material
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
