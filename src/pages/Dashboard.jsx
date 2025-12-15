import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  
  const stats = [
    { name: 'Estudiantes Activos', stat: '120', change: '12%', changeType: 'increase' },
    { name: 'Recaudo Mes', stat: '$4.5M', change: '5.2%', changeType: 'increase' },
    { name: 'Cartera Vencida', stat: '$1.2M', change: '2.1%', changeType: 'decrease' },
  ];

  return (
    <div className="animate-fade-in-up">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Bienvenido de nuevo, {user?.username}.</p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((item) => (
          <div key={item.name} className="px-4 py-5 bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden sm:p-6 hover:shadow-md transition-shadow duration-200">
            <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{item.stat}</dd>
            <div className={`mt-2 flex items-baseline text-sm font-semibold ${
                item.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
            }`}>
                {item.change}
                <span className="ml-2 text-gray-500 font-medium">vs mes anterior</span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Quick Actions Area - Placeholder */}
      <div className="mt-8">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Accesos Rápidos</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
             <div className="bg-white p-6 rounded-xl border border-dashed border-gray-300 flex items-center justify-center text-gray-500 hover:border-emerald-500 hover:text-emerald-500 cursor-pointer transition-colors">
                + Registrar Pago
             </div>
             <div className="bg-white p-6 rounded-xl border border-dashed border-gray-300 flex items-center justify-center text-gray-500 hover:border-emerald-500 hover:text-emerald-500 cursor-pointer transition-colors">
                + Nueva Asistencia
             </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
