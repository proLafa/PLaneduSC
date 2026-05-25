'use client';

import { useState, useEffect } from 'react';
import { Student, Evaluation, Class } from '@/types';
import {
  Users,
  BookOpen,
  GraduationCap,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Download
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import * as XLSX from 'xlsx';
import GroqAnalysis from '@/components/GroqAnalysis';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    avgScore: 0,
    totalClasses: 0,
    premiumCount: 0
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem('students') || '[]');
    const e = JSON.parse(localStorage.getItem('evaluations') || '[]');
    const c = JSON.parse(localStorage.getItem('classes') || '[]');

    setStudents(s);
    setEvaluations(e);

    const avg = e.length > 0 ? e.reduce((acc: number, curr: Evaluation) => acc + curr.score, 0) / e.length : 0;

    setStats({
      totalStudents: s.length,
      avgScore: avg,
      totalClasses: c.length,
      premiumCount: s.filter((st: Student) => st.type === 'Premium').length
    });

    // Prepare chart data: Average score per student
    const data = s.map((student: Student) => {
      const studentEvals = e.filter((ev: Evaluation) => ev.studentId === student.id);
      const studentAvg = studentEvals.length > 0
        ? studentEvals.reduce((acc: number, curr: Evaluation) => acc + curr.score, 0) / studentEvals.length
        : 0;
      return {
        name: student.name,
        media: parseFloat(studentAvg.toFixed(1))
      };
    }).filter((d: any) => d.media > 0);

    setChartData(data);
  }, []);

  const exportToExcel = () => {
    const dataToExport = students.map(s => {
      const studentEvals = evaluations.filter(ev => ev.studentId === s.id);
      const avg = studentEvals.length > 0
        ? studentEvals.reduce((acc, curr) => acc + curr.score, 0) / studentEvals.length
        : 0;

      return {
        'Nome': s.name,
        'Email': s.email,
        'Tipo': s.type,
        'Data Cadastro': s.registrationDate,
        'Média Geral': avg.toFixed(2),
        'Qtd Avaliações': studentEvals.length
      };
    });

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Relatório Alunos");
    XLSX.writeFile(wb, "Relatorio_Desempenho.xlsx");
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard de Desempenho</h1>
        <button
          onClick={exportToExcel}
          className="flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
        >
          <Download className="w-4 h-4 mr-2" />
          Exportar Planilha
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<Users className="text-blue-600" />}
          label="Total de Alunos"
          value={stats.totalStudents.toString()}
          trend="+5%"
          trendUp={true}
        />
        <StatCard
          icon={<TrendingUp className="text-green-600" />}
          label="Média Geral"
          value={stats.avgScore.toFixed(1)}
          trend="+0.2"
          trendUp={true}
        />
        <StatCard
          icon={<BookOpen className="text-purple-600" />}
          label="Aulas Realizadas"
          value={stats.totalClasses.toString()}
        />
        <StatCard
          icon={<GraduationCap className="text-orange-600" />}
          label="Alunos Premium"
          value={stats.premiumCount.toString()}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Média por Aluno</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 10]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="media" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Alunos Recentes</h2>
          <div className="space-y-4">
            {students.slice(-5).reverse().map((s) => (
              <div key={s.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-3">
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{s.name}</p>
                    <p className="text-sm text-gray-500">{s.email}</p>
                  </div>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  s.type === 'Premium' ? 'bg-purple-100 text-purple-700' : 'bg-gray-200 text-gray-700'
                }`}>
                  {s.type}
                </span>
              </div>
            ))}
            {students.length === 0 && <p className="text-center text-gray-500 py-8">Sem dados recentes.</p>}
          </div>
        </div>
      </div>

      <GroqAnalysis
        type="general"
        data={{
          totalStudents: stats.totalStudents,
          avgScore: stats.avgScore,
          premiumRatio: stats.premiumCount / stats.totalStudents,
          studentData: chartData
        }}
      />
    </div>
  );
}

function StatCard({ icon, label, value, trend, trendUp }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
        {trend && (
          <div className={`flex items-center text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
            {trend}
            {trendUp ? <ArrowUpRight className="w-4 h-4 ml-1" /> : <ArrowDownRight className="w-4 h-4 ml-1" />}
          </div>
        )}
      </div>
      <p className="text-gray-500 text-sm font-medium">{label}</p>
      <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
    </div>
  );
}
