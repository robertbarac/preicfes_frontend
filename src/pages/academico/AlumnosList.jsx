import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { 
  MagnifyingGlassIcon, 
  PlusIcon, 
  ChevronRightIcon, 
  FunnelIcon, 
  XMarkIcon 
} from '@heroicons/react/24/outline';

const AlumnosList = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPrograma, setFilterPrograma] = useState('todos');
  const [filterEstado, setFilterEstado] = useState('todos');
  const [filterBeca, setFilterBeca] = useState('todos');
  const [filterSede, setFilterSede] = useState('todos');
  const [filterCiudad, setFilterCiudad] = useState('todos');
  const [filterDeuda, setFilterDeuda] = useState('todos');
  const [filterTieneCuotas, setFilterTieneCuotas] = useState('todos');
  
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchAlumnos = async () => {
      try {
        const response = await api.get('alumnos/');
        setAlumnos(response.data);
      } catch (error) {
        console.error("Error al cargar alumnos", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAlumnos();
  }, []);

  // Extraer opciones únicas para filtros dinámicos
  const sedesOptions = useMemo(() => [...new Set(alumnos.map(a => a.sede_nombre).filter(Boolean))], [alumnos]);
  const ciudadesOptions = useMemo(() => [...new Set(alumnos.map(a => a.municipio_nombre).filter(Boolean))], [alumnos]);

  // Opciones de filtrado basadas en el modelo Django
  const PROGRAMAS = {
    'pre_privado': 'PreICFES Privado',
    'pre_publico': 'PreICFES Público',
    'premedico': 'PreMédico',
    'formacion_laboral': 'Formación Laboral',
    'semillero': 'Semillero de Investigación',
    'preicfes_kids': 'PreICFES Kids',
    'preicfes_virtual': 'PreICFES Virtual'
  };

  const filteredAlumnos = alumnos.filter(alumno => {
    // 1. Buscador textual
    const searchMatch = 
      alumno.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumno.primer_apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumno.segundo_apellido?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumno.identificacion?.includes(searchTerm);

    // 2. Filtro Programa
    const programaMatch = filterPrograma === 'todos' || alumno.tipo_programa === filterPrograma;

    // 3. Filtro Estado (Activo/Retirado)
    const estadoMatch = filterEstado === 'todos' || alumno.estado === filterEstado;

    // 4. Filtro Beca
    const becaMatch = filterBeca === 'todos' || 
                      (filterBeca === 'si' && alumno.es_becado) || 
                      (filterBeca === 'no' && !alumno.es_becado);

    // 5. Filtro Sede
    const sedeMatch = filterSede === 'todos' || alumno.sede_nombre === filterSede;

    // 6. Filtro Ciudad
    const ciudadMatch = filterCiudad === 'todos' || alumno.municipio_nombre === filterCiudad;

    // 7. Filtro Estado Deuda
    const deudaMatch = filterDeuda === 'todos' || alumno.estado_deuda === filterDeuda;

    // 8. Filtro Tiene Cuotas
    const tieneCuotasMatch = filterTieneCuotas === 'todos' || 
                             (filterTieneCuotas === 'si' && alumno.tiene_cuotas) ||
                             (filterTieneCuotas === 'no' && !alumno.tiene_cuotas);

    return searchMatch && programaMatch && estadoMatch && becaMatch && sedeMatch && ciudadMatch && deudaMatch && tieneCuotasMatch;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setFilterPrograma('todos');
    setFilterEstado('todos');
    setFilterBeca('todos');
    setFilterSede('todos');
    setFilterCiudad('todos');
    setFilterDeuda('todos');
    setFilterTieneCuotas('todos');
  };

  const hasActiveFilters = searchTerm || filterPrograma !== 'todos' || filterEstado !== 'todos' || filterBeca !== 'todos' 
                          || filterSede !== 'todos' || filterCiudad !== 'todos' || filterDeuda !== 'todos' || filterTieneCuotas !== 'todos';

  return (
    <div className="max-w-8xl mx-auto animate-fade-in-up px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Estudiantes</h1>
          <p className="mt-2 text-sm text-gray-500">
            Mostrando <span className="font-semibold text-gray-900">{filteredAlumnos.length}</span> de <span className="font-medium">{alumnos.length}</span> estudiantes registrados
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex items-center px-4 py-2 border rounded-lg shadow-sm text-sm font-medium transition-colors duration-200 ${
              showFilters 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FunnelIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            {showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
          </button>
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors duration-200"
          >
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            Nuevo Estudiante
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6 animate-fade-in-down">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">Búsqueda</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-9 sm:text-sm border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Nombre o ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Sede */}
            <div>
              <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">Sede</label>
              <select
                value={filterSede}
                onChange={(e) => setFilterSede(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-lg"
              >
                <option value="todos">Todas</option>
                {sedesOptions.map(sede => (
                  <option key={sede} value={sede}>{sede}</option>
                ))}
              </select>
            </div>

            {/* Ciudad */}
            <div>
              <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">Ciudad</label>
              <select
                value={filterCiudad}
                onChange={(e) => setFilterCiudad(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-lg"
              >
                <option value="todos">Todas</option>
                {ciudadesOptions.map(ciudad => (
                  <option key={ciudad} value={ciudad}>{ciudad}</option>
                ))}
              </select>
            </div>

             {/* Programa */}
             <div>
              <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">Programa</label>
              <select
                value={filterPrograma}
                onChange={(e) => setFilterPrograma(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-lg"
              >
                <option value="todos">Todos</option>
                {Object.entries(PROGRAMAS).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>

            {/* Estado Alumno */}
            <div>
              <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">Estado Alumno</label>
              <select
                value={filterEstado}
                onChange={(e) => setFilterEstado(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-lg"
              >
                <option value="todos">Todos</option>
                <option value="activo">Activo</option>
                <option value="retirado">Retirado</option>
              </select>
            </div>

             {/* Estado Deuda */}
             <div>
              <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">Estado Deuda</label>
              <select
                value={filterDeuda}
                onChange={(e) => setFilterDeuda(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-lg"
              >
                <option value="todos">Todos</option>
                <option value="pagada">Pagada</option>
                <option value="pendiente">Pendiente</option>
                <option value="no_tiene">No tiene</option>
              </select>
            </div>

            {/* Tiene Cuotas */}
            <div>
              <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">Tiene Cuotas</label>
              <select
                value={filterTieneCuotas}
                onChange={(e) => setFilterTieneCuotas(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-lg"
              >
                <option value="todos">Todos</option>
                <option value="si">Sí</option>
                <option value="no">No</option>
              </select>
            </div>

            {/* Beca */}
            <div>
               <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">¿Es Becado?</label>
              <select
                value={filterBeca}
                onChange={(e) => setFilterBeca(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-lg"
              >
                <option value="todos">Todos</option>
                <option value="si">Sí, Becado</option>
                <option value="no">No Becado</option>
              </select>
            </div>
          </div>
          
          {hasActiveFilters && (
             <div className="mt-4 flex justify-end">
                <button 
                  onClick={clearFilters}
                  className="text-sm text-red-600 hover:text-red-800 font-medium flex items-center"
                >
                  <XMarkIcon className="h-4 w-4 mr-1" />
                  Borrar Filtros
                </button>
             </div>
          )}
        </div>
      )}

      {/* Table */}
      <div className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-200">
        {loading ? (
           <div className="p-12 text-center">
             <div className="spinner mb-4 mx-auto"></div> {/* Asegurar tener CSS para spinner o usar texto */}
             <p className="text-gray-500">Cargando base de datos...</p>
           </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estudiante</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sede / Ciudad</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Programa</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">E. Alumno</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">E. Deuda</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cuotas</th>
                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">Acciones</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAlumnos.length > 0 ? (
                  filteredAlumnos.map((alumno) => (
                    <tr key={alumno.id} className="hover:bg-gray-50 transition-colors duration-150 group">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold border border-emerald-200">
                              {alumno.nombres.charAt(0)}{alumno.primer_apellido.charAt(0)}
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {alumno.nombres} {alumno.primer_apellido}
                            </div>
                            <div className="text-xs text-gray-500">{alumno.identificacion}</div>
                             {alumno.es_becado && (
                               <span className="inline-flex mt-1 items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-yellow-100 text-yellow-800">
                                 ⭐ Becado
                               </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 font-medium">{alumno.sede_nombre || 'N/A'}</div>
                        <div className="text-xs text-gray-500">{alumno.municipio_nombre}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{alumno.tipo_programa_display || PROGRAMAS[alumno.tipo_programa] || alumno.tipo_programa}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          alumno.estado === 'activo'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {alumno.estado === 'activo' ? 'Activo' : 'Retirado'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          alumno.estado_deuda === 'pagada' ? 'bg-green-100 text-green-800' :
                          alumno.estado_deuda === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {alumno.estado_deuda === 'pagada' ? 'Pagada' : 
                           alumno.estado_deuda === 'pendiente' ? 'Pendiente' : 'No tiene'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                           alumno.tiene_cuotas ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {alumno.tiene_cuotas ? 'Sí' : 'No'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link to={`/estudiantes/${alumno.id}`} className="text-emerald-600 hover:text-emerald-900 bg-white border border-emerald-200 hover:bg-emerald-50 px-3 py-1 rounded-md transition-all shadow-sm">
                          Ver Detalle
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                   <tr>
                     <td colSpan="7" className="px-6 py-12 text-center text-gray-500 bg-gray-50">
                       <div className="flex flex-col items-center justify-center">
                         <MagnifyingGlassIcon className="h-12 w-12 text-gray-300 mb-3" />
                         <p>No se encontraron estudiantes con los filtros seleccionados.</p>
                       </div>
                     </td>
                   </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlumnosList;
