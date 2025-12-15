import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  HomeIcon, 
  UserGroupIcon, 
  CurrencyDollarIcon, 
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  AcademicCapIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  Cog6ToothIcon,
  ChartBarIcon // Agregar iconos adicionales
} from '@heroicons/react/24/outline'; // Asegurarse de instalar heroicons: npm install @heroicons/react

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState({}); // Estado para submenús
  const { user, logout } = useAuth();
  const location = useLocation();

  const toggleSubmenu = (name) => {
    setOpenSubmenu(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon, current: true },
    { 
      name: 'Académico', 
      icon: AcademicCapIcon,
      current: false,
      children: [
        { name: 'Alumnos', href: '/estudiantes' },
        { name: 'Alumnos Retirados', href: '/estudiantes/retirados' },
        { name: 'Salones', href: '/academico/salones' },
        { name: 'Grupos', href: '/academico/grupos' },
        { name: 'Clases', href: '/academico/clases' },
        { name: 'Profesores', href: '/academico/profesores' },
        { name: 'Cronograma', href: '/academico/cronograma' },
      ]
    },
    { 
      name: 'Cartera', 
      icon: CurrencyDollarIcon,
      current: false,
      children: [
        { name: 'Actualizar Estados', href: '/cartera/actualizar' },
        { name: 'Cuotas Vencidas', href: '/cartera/vencidas' },
        { name: 'Próximos Pagos', href: '/cartera/proximos' },
        { name: 'Acuerdos de Pago', href: '/cartera/acuerdos' },
        { name: 'Gráficas de Ingresos', href: '/cartera/graficas-ingresos' },
        { name: 'Gráficas de Egresos', href: '/cartera/graficas-egresos' },
        { name: 'Informe del día', href: '/cartera/informe' },
        { name: 'Certificado Paz y Salvo', href: '/cartera/paz-salvo' },
      ]
    },
    {
      name: 'Admin',
      icon: Cog6ToothIcon,
      current: false,
      children: [
        { name: 'Configuración', href: '/admin/config' },
        { name: 'Usuarios', href: '/admin/usuarios' },
      ]
    }
  ];

  const isActive = (href) => {
     if (href === '/') return location.pathname === '/';
     return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-800 bg-opacity-75 md:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white shadow-xl transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 px-6 bg-slate-950 border-b border-slate-800">
           <div className="flex items-center space-x-2">
             {/* Logo Placeholder */}
             <div className="h-8 w-8 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                P
             </div>
             <span className="text-xl font-bold tracking-tight text-white">PreICFES</span>
           </div>
          <button 
            type="button" 
            className="md:hidden text-gray-400 hover:text-white focus:outline-none"
            onClick={() => setSidebarOpen(false)}
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-col flex-1 h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700">
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => (
              <div key={item.name}>
                {item.children ? (
                  // Item con submenú
                  <div>
                    <button
                      onClick={() => toggleSubmenu(item.name)}
                      className={`w-full group flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                         openSubmenu[item.name] || item.children.some(child => isActive(child.href)) ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center">
                        <item.icon className={`mr-3 flex-shrink-0 h-5 w-5 ${openSubmenu[item.name] || item.children.some(child => isActive(child.href)) ? 'text-emerald-400' : 'text-slate-400 group-hover:text-emerald-400'}`} aria-hidden="true" />
                        {item.name}
                      </div>
                      {openSubmenu[item.name] || item.children.some(child => isActive(child.href)) ? (
                        <ChevronDownIcon className="h-4 w-4 text-slate-500" />
                      ) : (
                        <ChevronRightIcon className="h-4 w-4 text-slate-500" />
                      )}
                    </button>
                    {/* Submenú */}
                    <div className={`mt-1 space-y-1 pl-11 transition-all duration-200 ${openSubmenu[item.name] || item.children.some(child => isActive(child.href)) ? 'block' : 'hidden'}`}>
                      {item.children.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.href}
                          className={`group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                            isActive(subItem.href)
                              ? 'text-emerald-400 bg-slate-800/50'
                              : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                          }`}
                          onClick={() => setSidebarOpen(false)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  // Item simple
                  <Link
                    to={item.href}
                    className={`group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive(item.href)
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                     <item.icon className={`mr-3 flex-shrink-0 h-5 w-5 ${isActive(item.href) ? 'text-white' : 'text-slate-400 group-hover:text-emerald-400'}`} aria-hidden="true" />
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800 bg-slate-900/50">
            <div className="flex items-center mb-4 px-2">
              <div className="flex-shrink-0">
                <div className="h-9 w-9 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold shadow-md border-2 border-slate-800">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="ml-3 overflow-hidden">
                <p className="text-sm font-medium text-white truncate">{user?.username || 'Usuario'}</p>
                <p className="text-xs text-slate-400 truncate">Administrador</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-red-400 bg-slate-800 rounded-lg hover:bg-red-500/10 hover:text-red-300 transition-all duration-200 border border-slate-700 hover:border-red-500/30"
            >
              <ArrowLeftOnRectangleIcon className="mr-2 flex-shrink-0 h-4 w-4" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 h-screen">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between h-16 px-4 bg-slate-900 shadow-lg text-white sm:px-6 relative z-30">
          <button
            type="button"
            className="-ml-2 px-2 text-slate-300 hover:text-white focus:outline-none"
            onClick={() => setSidebarOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
          <span className="text-lg font-bold">PreICFES</span>
          <div className="w-6"></div> {/* Spacer for centering */}
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scrollbar-thin scrollbar-thumb-gray-300">
           <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
