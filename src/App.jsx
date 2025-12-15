import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AlumnosList from './pages/academico/AlumnosList';
import AlumnoDetail from './pages/academico/AlumnoDetail';

// Componente para proteger rutas privadas
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="spinner"></div></div>;
  
  return user ? children : <Navigate to="/login" />;
};

// Placeholder para páginas en construcción
const CommingSoon = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 animate-fade-in-up">
    <div className="bg-emerald-100 p-6 rounded-full mb-6">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-emerald-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    </div>
    <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
    <p className="text-gray-500 max-w-md">Estamos construyendo esta funcionalidad. Pronto estará disponible para mejorar tu experiencia.</p>
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Rutas Protegidas dentro del Layout */}
          <Route path="/" element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }>
            <Route index element={<Dashboard />} />
            
            {/* Académico */}
            <Route path="estudiantes" element={<AlumnosList />} />
            <Route path="estudiantes/:id" element={<AlumnoDetail />} />
            <Route path="estudiantes/retirados" element={<CommingSoon title="Alumnos Retirados" />} />
            <Route path="academico/salones" element={<CommingSoon title="Gestión de Salones" />} />
            <Route path="academico/grupos" element={<CommingSoon title="Gestión de Grupos" />} />
            <Route path="academico/clases" element={<CommingSoon title="Programación de Clases" />} />
            <Route path="academico/profesores" element={<CommingSoon title="Directorio de Profesores" />} />
            <Route path="academico/cronograma" element={<CommingSoon title="Cronograma Académico" />} />

            {/* Cartera */}
            <Route path="cartera/actualizar" element={<CommingSoon title="Actualización de Estados" />} />
            <Route path="cartera/vencidas" element={<CommingSoon title="Cuotas Vencidas" />} />
            <Route path="cartera/proximos" element={<CommingSoon title="Próximos Pagos" />} />
            <Route path="cartera/acuerdos" element={<CommingSoon title="Acuerdos de Pago" />} />
            <Route path="cartera/graficas-ingresos" element={<CommingSoon title="Reporte de Ingresos" />} />
            <Route path="cartera/graficas-egresos" element={<CommingSoon title="Reporte de Egresos" />} />
            <Route path="cartera/informe" element={<CommingSoon title="Informe Diario" />} />
            <Route path="cartera/paz-salvo" element={<CommingSoon title="Certificados Paz y Salvo" />} />

            {/* Admin */}
            <Route path="admin/config" element={<CommingSoon title="Configuración del Sistema" />} />
            <Route path="admin/usuarios" element={<CommingSoon title="Gestión de Usuarios" />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
