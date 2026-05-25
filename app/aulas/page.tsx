'use client';

import { useState, useEffect } from 'react';
import { Class } from '@/types';
import { Calendar, Plus, Trash2, BookOpen } from 'lucide-react';

export default function AulasPage() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClass, setNewClass] = useState({ name: '', description: '', date: '' });

  useEffect(() => {
    const saved = localStorage.getItem('classes');
    if (saved) setClasses(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('classes', JSON.stringify(classes));
  }, [classes]);

  const addClass = (e: React.FormEvent) => {
    e.preventDefault();
    const c: Class = {
      ...newClass,
      id: Math.random().toString(36).substr(2, 9),
      materials: []
    };
    setClasses([...classes, c]);
    setIsModalOpen(false);
    setNewClass({ name: '', description: '', date: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Controle de Aulas</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nova Aula
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((c) => (
          <div key={c.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                <Calendar className="w-6 h-6" />
              </div>
              <button
                onClick={() => setClasses(classes.filter(item => item.id !== c.id))}
                className="text-gray-400 hover:text-red-500 transition"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{c.name}</h3>
            <p className="text-gray-600 mb-4 line-clamp-2">{c.description}</p>
            <div className="flex items-center text-sm text-gray-500">
              <span className="bg-gray-100 px-3 py-1 rounded-full">{c.date}</span>
              <span className="mx-2">•</span>
              <span className="flex items-center">
                <BookOpen className="w-4 h-4 mr-1" />
                {c.materials.length} materiais
              </span>
            </div>
          </div>
        ))}
        {classes.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-xl border-2 border-dashed border-gray-200">
            <p className="text-gray-500">Nenhuma aula cadastrada ainda.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={addClass} className="bg-white rounded-xl p-6 w-full max-w-md space-y-4">
            <h2 className="text-xl font-bold text-gray-800">Agendar Nova Aula</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Aula</label>
              <input
                required
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={newClass.name}
                onChange={e => setNewClass({...newClass, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
              <textarea
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={newClass.description}
                onChange={e => setNewClass({...newClass, description: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
              <input
                type="date"
                required
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={newClass.date}
                onChange={e => setNewClass({...newClass, date: e.target.value})}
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
                Salvar Aula
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
