'use client';

import { useState, useEffect } from 'react';
import { Student, Evaluation } from '@/types';
import { Plus, Trash2, TrendingUp } from 'lucide-react';

export default function AvaliacoesPage() {
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEval, setNewEval] = useState({
    studentId: '',
    subject: '',
    score: 0,
    term: 1,
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const savedEvals = localStorage.getItem('evaluations');
    const savedStudents = localStorage.getItem('students');
    if (savedEvals) setEvaluations(JSON.parse(savedEvals));
    if (savedStudents) setStudents(JSON.parse(savedStudents));
  }, []);

  useEffect(() => {
    localStorage.setItem('evaluations', JSON.stringify(evaluations));
  }, [evaluations]);

  const addEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEval.studentId) return;

    const evalItem: Evaluation = {
      ...newEval,
      id: Math.random().toString(36).substr(2, 9),
    };
    setEvaluations([...evaluations, evalItem]);
    setIsModalOpen(false);
  };

  const getStudentName = (id: string) => {
    return students.find(s => s.id === id)?.name || 'Desconhecido';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Avaliações e Notas</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4 mr-2" />
          Lançar Nota
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700">Aluno</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Matéria / Prova</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Trimestre</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Nota</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Data</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {evaluations.map((ev) => (
              <tr key={ev.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-800">{getStudentName(ev.studentId)}</td>
                <td className="px-6 py-4 text-gray-600">{ev.subject}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-bold">
                    {ev.term}º TRIM
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`font-bold ${ev.score >= 6 ? 'text-green-600' : 'text-red-600'}`}>
                    {ev.score.toFixed(1)}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500">{ev.date}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => setEvaluations(evaluations.filter(item => item.id !== ev.id))}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
            {evaluations.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  Nenhuma nota lançada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={addEvaluation} className="bg-white rounded-xl p-6 w-full max-w-md space-y-4">
            <h2 className="text-xl font-bold text-gray-800">Lançar Nova Nota</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Aluno</label>
              <select
                required
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={newEval.studentId}
                onChange={e => setNewEval({...newEval, studentId: e.target.value})}
              >
                <option value="">Selecione um aluno...</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Matéria / Descrição</label>
              <input
                required
                className="w-full p-2 border border-gray-300 rounded-lg"
                placeholder="Ex: Prova de Matemática"
                value={newEval.subject}
                onChange={e => setNewEval({...newEval, subject: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nota (0-10)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  required
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  value={newEval.score}
                  onChange={e => setNewEval({...newEval, score: parseFloat(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Trimestre</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  value={newEval.term}
                  onChange={e => setNewEval({...newEval, term: parseInt(e.target.value)})}
                >
                  <option value={1}>1º Trimestre</option>
                  <option value={2}>2º Trimestre</option>
                  <option value={3}>3º Trimestre</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
              <input
                type="date"
                required
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={newEval.date}
                onChange={e => setNewEval({...newEval, date: e.target.value})}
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
                Lançar Nota
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
