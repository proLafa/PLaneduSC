import Link from 'next/link';
import { Home, Users, BookOpen, FileText, BarChart2, Settings } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/' },
    { icon: Users, label: 'Alunos', href: '/alunos' },
    { icon: BookOpen, label: 'Aulas', href: '/aulas' },
    { icon: FileText, label: 'Materiais', href: '/materiais' },
    { icon: BarChart2, label: 'Avaliações', href: '/avaliacoes' },
    { icon: Settings, label: 'Configurações', href: '/configuracoes' },
  ];

  return (
    <div className="flex flex-col w-64 bg-gray-900 h-screen text-white">
      <div className="p-6 text-2xl font-bold border-b border-gray-800">
        EduControl
      </div>
      <nav className="flex-1 mt-6">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center px-6 py-4 hover:bg-gray-800 transition-colors"
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
