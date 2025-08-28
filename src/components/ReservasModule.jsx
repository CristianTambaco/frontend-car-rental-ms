import { useState, useEffect } from "react";
import useFetch from "../hooks/useFetch.js";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function ReservasModule() {
  const [reservas, setReservas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [vehiculos, setVehiculos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [reservationToDeleteId, setReservationToDeleteId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const { fetchDataBackend } = useFetch();

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    fetchReservas();
    fetchClientes();
    fetchVehiculos();
  }, []);

  const fetchReservas = async () => {
    try {
      const data = await fetchDataBackend(`${apiUrl}/reservas`, null, "GET");
      setReservas(data);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchClientes = async () => {
    try {
      const data = await fetchDataBackend(`${apiUrl}/clientes`, null, "GET");
      setClientes(data);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchVehiculos = async () => {
    try {
      const data = await fetchDataBackend(`${apiUrl}/vehiculos`, null, "GET");
      setVehiculos(data);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleSave = async (data) => {
    try {
      // Formatear las fechas a ISO 8601
      const formattedData = {
        ...data,
        fechaInicio: new Date(data.fechaInicio).toISOString(),
        fechaFin: new Date(data.fechaFin).toISOString(),
      };

      if (editingId) {
        await fetchDataBackend(
          `${apiUrl}/reservas/${editingId}`,
          formattedData,
          "PUT"
        );
        toast.success("Reserva actualizada exitosamente");
      } else {
        await fetchDataBackend(`${apiUrl}/reservas`, formattedData, "POST");
        toast.success("Reserva creada exitosamente");
      }
      resetForm();
      fetchReservas();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleEdit = (reserva) => {
    setEditingId(reserva.id);
    reset({
      fechaInicio: reserva.fechaInicio.split("T")[0],
      fechaFin: reserva.fechaFin.split("T")[0],
      clienteId: reserva.clienteId,
      vehiculoId: reserva.vehiculoId,
    });
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setReservationToDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await fetchDataBackend(
        `${apiUrl}/reservas/${reservationToDeleteId}`,
        null,
        "DELETE"
      );
      toast.success("Reserva eliminada exitosamente");
      fetchReservas();
    } catch (error) {
      if (error.response && error.response.status === 409) {
        toast.error(error.response.data.message);
      } else {
        toast.error(error.message);
      }
    } finally {
      setShowDeleteModal(false);
      setReservationToDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setReservationToDeleteId(null);
  };

  const resetForm = () => {
    reset({
      fechaInicio: "",
      fechaFin: "",
      clienteId: "",
      vehiculoId: "",
    });
    setEditingId(null);
    setIsModalOpen(false);
  };

  const getClientName = (id) => {
    const cliente = clientes.find((c) => c.id === id);
    return cliente ? `${cliente.nombre} ${cliente.apellido}` : "Desconocido";
  };

  const getVehicleInfo = (id) => {
    const vehiculo = vehiculos.find((v) => v.id === id);
    return vehiculo
      ? `${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.placa})`
      : "Desconocido";
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Gestión de Reservas
      </h2>

      {/* Botón para abrir el modal de creación */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => {
            setEditingId(null);
            resetForm();
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          <FaPlus /> Nueva Reserva
        </button>
      </div>

      {/* Modal para el formulario */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
          <div className="relative bg-white p-6 rounded-lg shadow-xl max-w-2xl w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {editingId ? "Editar Reserva" : "Crear Nueva Reserva"}
            </h3>
            <form
              onSubmit={handleSubmit(handleSave)}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {/* Campo Fecha de Inicio */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Fecha de Inicio
                </label>
                <input
                  type="date"
                  {...register("fechaInicio", {
                    required: "La fecha de inicio es requerida.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.fechaInicio ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.fechaInicio && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.fechaInicio.message}
                  </p>
                )}
              </div>

              {/* Campo Fecha de Fin */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Fecha de Fin
                </label>
                <input
                  type="date"
                  {...register("fechaFin", {
                    required: "La fecha de fin es requerida.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.fechaFin ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.fechaFin && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.fechaFin.message}
                  </p>
                )}
              </div>

              {/* Campo Cliente */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Cliente
                </label>
                <select
                  {...register("clienteId", {
                    required: "El cliente es requerido.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.clienteId ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Selecciona un cliente</option>
                  {clientes.map((cliente) => (
                    <option key={cliente.id} value={cliente.id}>
                      {cliente.nombre} {cliente.apellido}
                    </option>
                  ))}
                </select>
                {errors.clienteId && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.clienteId.message}
                  </p>
                )}
              </div>

              {/* Campo Vehículo */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Vehículo
                </label>
                <select
                  {...register("vehiculoId", {
                    required: "El vehículo es requerido.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.vehiculoId ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Selecciona un vehículo</option>
                  {vehiculos.map((vehiculo) => (
                    <option key={vehiculo.id} value={vehiculo.id}>
                      {vehiculo.marca} {vehiculo.modelo} ({vehiculo.placa})
                    </option>
                  ))}
                </select>
                {errors.vehiculoId && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.vehiculoId.message}
                  </p>
                )}
              </div>

              <div className="md:col-span-2 lg:col-span-3 flex justify-end gap-2 mt-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium transition-colors"
                >
                  <FaSave /> {editingId ? "Actualizar" : "Guardar"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex items-center gap-2 bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 font-medium transition-colors"
                >
                  <FaTimes /> Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tabla de Reservas */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Cliente
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Vehículo
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Fecha de Inicio
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Fecha de Fin
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {reservas.map((reserva) => (
              <tr key={reserva.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {getClientName(reserva.clienteId)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {getVehicleInfo(reserva.vehiculoId)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {new Date(reserva.fechaInicio).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {new Date(reserva.fechaFin).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(reserva)}
                      className="text-blue-600 hover:text-blue-900 transition-colors"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(reserva.id)}
                      className="text-red-600 hover:text-red-900 transition-colors"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal de confirmación de eliminación */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
          <div className="relative bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
            <div className="flex flex-col items-center text-center">
              <FaExclamationTriangle className="text-red-500 text-4xl mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Confirmar Eliminación
              </h3>
              <p className="text-gray-600 mb-4">
                ¿Estás seguro de que quieres eliminar esta reserva?
              </p>
              <div className="flex gap-4">
                <button
                  onClick={confirmDelete}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors font-medium"
                >
                  Eliminar
                </button>
                <button
                  onClick={cancelDelete}
                  className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition-colors font-medium"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
