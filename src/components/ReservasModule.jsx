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
  const [reservaToDeleteId, setReservaToDeleteId] = useState(null);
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
    const payload = {
      ...data,
      codigo: parseInt(data.codigo),
      clienteId: parseInt(data.clienteId),
      vehiculoId: parseInt(data.vehiculoId),
    };
    try {
      if (editingId) {
        await fetchDataBackend(
          `${apiUrl}/reservas/${editingId}`,
          payload,
          "PUT"
        );
        toast.success("Reserva actualizada exitosamente");
      } else {
        await fetchDataBackend(`${apiUrl}/reservas`, payload, "POST");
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
      codigo: reserva.codigo,
      descripcion: reserva.descripcion || "",
      clienteId: reserva.clienteId.toString(),
      vehiculoId: reserva.vehiculoId.toString(),
    });
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setReservaToDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await fetchDataBackend(
        `${apiUrl}/reservas/${reservaToDeleteId}`,
        null,
        "DELETE"
      );
      toast.success("Reserva eliminada exitosamente");
      fetchReservas();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setShowDeleteModal(false);
      setReservaToDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setReservaToDeleteId(null);
  };

  const resetForm = () => {
    reset({
      codigo: "",
      descripcion: "",
      clienteId: "",
      vehiculoId: "",
    });
    setEditingId(null);
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Gestión de Reservas
      </h2>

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

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
          <div className="relative bg-white p-6 rounded-lg shadow-xl max-w-lg w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {editingId ? "Editar Reserva" : "Crear Nueva Reserva"}
            </h3>
            <form onSubmit={handleSubmit(handleSave)} className="grid gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Código
                </label>
                <input
                  type="number"
                  {...register("codigo", {
                    required: "El código es requerido.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.codigo ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.codigo && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.codigo.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  {...register("descripcion")}
                  className="p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                  rows="3"
                ></textarea>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Cliente
                </label>
                <select
                  {...register("clienteId", {
                    required: "Seleccionar un cliente es requerido.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.clienteId ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Seleccione un cliente</option>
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

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Vehículo
                </label>
                <select
                  {...register("vehiculoId", {
                    required: "Seleccionar un vehículo es requerido.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.vehiculoId ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Seleccione un vehículo</option>
                  {vehiculos.map((vehiculo) => (
                    <option key={vehiculo.id} value={vehiculo.id}>
                      {vehiculo.marca} {vehiculo.modelo} - {vehiculo.placa}
                    </option>
                  ))}
                </select>
                {errors.vehiculoId && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.vehiculoId.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-2 mt-4">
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

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Código
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Descripción
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Cliente
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Vehículo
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
                  {reserva.codigo}
                </td>
                <td className="px-6 py-4 text-sm text-gray-800">
                  {reserva.descripcion || "Sin descripción"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {reserva.cliente?.nombre} {reserva.cliente?.apellido}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {reserva.vehiculo?.marca} {reserva.vehiculo?.modelo} -{" "}
                  {reserva.vehiculo?.placa}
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
