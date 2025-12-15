import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axios';
import { 
  UserIcon, 
  CurrencyDollarIcon, 
  AcademicCapIcon, 
  CalendarIcon,
  PhoneIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';
import FinanceActionModal from '../../components/FinanceActionModal';

const AlumnoDetail = () => {
  const { id } = useParams();
  const [alumno, setAlumno] = useState(null);
  const [deudas, setDeudas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('info');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeudaId, setSelectedDeudaId] = useState(null);

  const fetchData = async () => {
    try {
      const [alumnoRes, deudasRes] = await Promise.all([
        api.get(`alumnos/${id}/`),
        api.get(`deudas/por_alumno/?alumno_id=${id}`)
      ]);
      setAlumno(alumnoRes.data);
      setDeudas(deudasRes.data);
    } catch (error) {
      console.error("Error cargando detalles", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleOpenModal = (deudaId) => {
    setSelectedDeudaId(deudaId);
    setIsModalOpen(true);
  };

  const handleRefresh = () => {
    fetchData(); // Recargar datos
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Cargando perfil...</div>;
  if (!alumno) return <div className="p-8 text-center text-red-500">Alumno no encontrado</div>;

  return (
    <div className="max-w-7xl mx-auto animate-fade-in-up px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Profile */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div className="p-8 sm:flex sm:items-center sm:justify-between bg-emerald-50 bg-opacity-40">
           <div className="sm:flex sm:items-center">
             <div className="flex-shrink-0">
                <div className="h-24 w-24 rounded-full bg-emerald-100 flex items-center justify-center text-3xl font-bold text-emerald-700 border-4 border-white shadow-sm">
                  {alumno.nombres.charAt(0)}{alumno.primer_apellido.charAt(0)}
                </div>
             </div>
             <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left">
                <h1 className="text-3xl font-bold text-gray-900">{alumno.nombres} {alumno.primer_apellido} {alumno.segundo_apellido}</h1>
                <p className="text-sm font-medium text-emerald-600 mb-1">{alumno.tipo_programa_display || alumno.tipo_programa}</p>
                <div className="flex flex-col sm:flex-row items-center text-sm text-gray-500 space-y-1 sm:space-y-0 sm:space-x-4">
                  <span className="flex items-center">
                    <UserIcon className="mr-1.5 h-4 w-4" /> ID: {alumno.identificacion}
                  </span>
                  <span className="flex items-center">
                    <CalendarIcon className="mr-1.5 h-4 w-4" /> Ingreso: {alumno.fecha_ingreso}
                  </span>
                </div>
             </div>
           </div>
           <div className="mt-5 sm:mt-0 flex flex-col space-y-2">
              <span className={`px-4 py-2 rounded-lg text-sm font-semibold text-center ${
                  alumno.estado === 'activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {alumno.estado === 'activo' ? 'Activo' : 'Retirado'}
              </span>
              {alumno.es_becado && (
                <span className="px-4 py-2 rounded-lg text-sm font-semibold bg-yellow-100 text-yellow-800 text-center">
                   ⭐ Becado
                </span>
              )}
           </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('info')}
            className={`${
              activeTab === 'info'
                ? 'border-emerald-500 text-emerald-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 flex items-center`}
          >
            <UserIcon className="mr-2 h-5 w-5" />
            Información General
          </button>
          <button
            onClick={() => setActiveTab('financiero')}
            className={`${
              activeTab === 'financiero'
                ? 'border-emerald-500 text-emerald-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 flex items-center`}
          >
            <CurrencyDollarIcon className="mr-2 h-5 w-5" />
            Financiero
          </button>
          <button
            onClick={() => setActiveTab('academico')}
            className={`${
              activeTab === 'academico'
                ? 'border-emerald-500 text-emerald-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 flex items-center`}
          >
            <AcademicCapIcon className="mr-2 h-5 w-5" />
            Académico
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === 'info' && (
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <h3 className="text-lg font-medium text-gray-900 mb-4 border-b pb-2">Datos de Contacto</h3>
               <dl className="space-y-4">
                 <div>
                   <dt className="text-sm font-medium text-gray-500">Celular</dt>
                   <dd className="flex items-center mt-1 text-sm text-gray-900">
                     <PhoneIcon className="mr-2 h-4 w-4 text-emerald-500" />
                     {alumno.celular || 'No registrado'}
                   </dd>
                 </div>
                 <div>
                   <dt className="text-sm font-medium text-gray-500">Ubicación</dt>
                   <dd className="flex items-center mt-1 text-sm text-gray-900">
                     <MapPinIcon className="mr-2 h-4 w-4 text-emerald-500" />
                     {alumno.municipio_nombre || 'No registrado'}
                   </dd>
                 </div>
               </dl>
             </div>
             
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <h3 className="text-lg font-medium text-gray-900 mb-4 border-b pb-2">Acudientes</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                   <h4 className="text-sm font-semibold text-gray-700">Padre</h4>
                   <p className="text-sm text-gray-900 mt-1">{alumno.nombres_padre || 'N/A'}</p>
                   <p className="text-xs text-gray-500">{alumno.celular_padre}</p>
                 </div>
                 <div>
                    <h4 className="text-sm font-semibold text-gray-700">Madre</h4>
                    <p className="text-sm text-gray-900 mt-1">{alumno.nombres_madre || 'N/A'}</p>
                    <p className="text-xs text-gray-500">{alumno.celular_madre}</p>
                 </div>
               </div>
             </div>
           </div>
        )}

        {activeTab === 'financiero' && (
           <div className="animate-fade-in space-y-8">
             {deudas.length === 0 ? (
               <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                 <p className="text-gray-500 mb-4">No se encontraron deudas para este alumno.</p>
                 <button className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700">Crear Deuda</button>
               </div>
             ) : (
               deudas.map(deuda => (
                 <div key={deuda.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                   <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                     <h3 className="text-lg font-medium text-gray-900">Deuda #{deuda.id}</h3>
                     <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                       deuda.saldo_pendiente <= 0 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                     }`}>
                       {deuda.saldo_pendiente <= 0 ? 'PAGADA' : 'PENDIENTE'}
                     </span>
                   </div>
                   
                   <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                        <p className="text-sm text-emerald-600 font-medium">Valor Total</p>
                        <p className="text-2xl font-bold text-emerald-900">${parseFloat(deuda.valor_total).toLocaleString()}</p>
                      </div>
                      <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                        <p className="text-sm text-red-600 font-medium">Saldo Pendiente</p>
                        <p className="text-2xl font-bold text-red-900">${parseFloat(deuda.saldo_pendiente).toLocaleString()}</p>
                      </div>
                      <div className="flex flex-col justify-center space-y-2">
                         <button 
                           onClick={() => handleOpenModal(deuda.id)}
                           className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                         >
                           Gestionar Deuda (Desc/Ampliación)
                         </button>
                      </div>
                   </div>

                   <div className="border-t border-gray-200">
                     <div className="px-6 py-4 bg-gray-50 font-medium text-gray-700 border-b border-gray-200">
                       Plan de Pagos
                     </div>
                     <ul className="divide-y divide-gray-200">
                       {deuda.cuotas.length > 0 ? deuda.cuotas.map((cuota, index) => (
                         <li key={cuota.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                           <div className="flex flex-col">
                             <span className="text-sm font-medium text-gray-900">Cuota {index + 1}</span>
                             <span className="text-xs text-gray-500">Vence: {cuota.fecha_vencimiento}</span>
                           </div>
                           <div className="text-right">
                             <span className="block text-sm font-medium text-gray-900">${parseFloat(cuota.monto).toLocaleString()}</span>
                             <span className={`text-xs font-semibold ${
                               cuota.estado === 'pagada' ? 'text-green-600' : 'text-orange-600'
                             }`}>
                               {cuota.estado.toUpperCase()}
                             </span>
                           </div>
                         </li>
                       )) : (
                         <li className="px-6 py-4 text-sm text-gray-500 italic">No hay cuotas generadas.</li>
                       )}
                     </ul>
                   </div>
                 </div>
               ))
             )}

             {/* Modal Component */}
             <FinanceActionModal 
               isOpen={isModalOpen} 
               onClose={() => setIsModalOpen(false)}
               deudaId={selectedDeudaId}
               onSuccess={handleRefresh}
             />
           </div>
        )}

        {activeTab === 'academico' && (
          <div className="p-12 text-center bg-white rounded-xl border border-dashed border-gray-200 text-gray-500">
            Próximamente: Gráfico de Notas y Asistencia
          </div>
        )}
      </div>
    </div>
  );
};

export default AlumnoDetail;
