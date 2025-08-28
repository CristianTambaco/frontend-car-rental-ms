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

export default function VehiculosModule() {
  const [vehiculos, setVehiculos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [vehicleToDeleteId, setVehicleToDeleteId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const { fetchDataBackend } = useFetch();

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

  // Configuración de react-hook-form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    fetchVehiculos();
  }, []);

  const fetchVehiculos = async () => {
    try {
      const data = await fetchDataBackend(`${apiUrl}/vehiculos`, null, "GET");
      setVehiculos(data);
    } catch (error) {
      toast.error("Error al obtener los vehículos: " + error.message);
    }
  };

const handleSave = async (data) => {
  try {
    const payload = {
      ...data,
      anioFabricacion: String(data.anioFabricacion),
      kilometraje: String(data.kilometraje),
    };

    if (editingId) {
      await fetchDataBackend(
        `${apiUrl}/vehiculos/${editingId}`,
        payload,
        "PUT"
      );
      toast.success("Vehículo actualizado exitosamente");
    } else {
      await fetchDataBackend(`${apiUrl}/vehiculos`, payload, "POST");
      toast.success("Vehículo creado exitosamente");
    }

    resetForm();
    fetchVehiculos();
  } catch (error) {
    toast.error("Error al guardar el vehículo: " + error.message);
  }
};

  const handleEdit = (vehiculo) => {
    setEditingId(vehiculo.id);

    reset({
      marca: vehiculo.marca,
      modelo: vehiculo.modelo,
      anioFabricacion: vehiculo.anioFabricacion,
      placa: vehiculo.placa,
      color: vehiculo.color,
      tipoVehiculo: vehiculo.tipoVehiculo,
      kilometraje: vehiculo.kilometraje,
      descripcion: vehiculo.descripcion,
    });
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setVehicleToDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await fetchDataBackend(
        `${apiUrl}/vehiculos/${vehicleToDeleteId}`,
        null,
        "DELETE"
      );
      toast.success("Vehículo eliminado exitosamente");
      fetchVehiculos();
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Error al eliminar el vehículo: " + error.message;
      toast.error(message);
    } finally {
      setShowDeleteModal(false);
      setVehicleToDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setVehicleToDeleteId(null);
  };

  const resetForm = () => {
    reset({
      marca: "",
      modelo: "",
      anioFabricacion: "",
      placa: "",
      color: "",
      tipoVehiculo: "",
      kilometraje: "",
      descripcion: "",
    });
    setEditingId(null);
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Gestión de Vehículos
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
          <FaPlus /> Nuevo Vehículo
        </button>
      </div>

      {/* Modal para el formulario */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
          <div className="relative bg-white p-6 rounded-lg shadow-xl max-w-2xl w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {editingId ? "Editar Vehículo" : "Crear Nuevo Vehículo"}
            </h3>
            <form
              onSubmit={handleSubmit(handleSave)}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {/* Campo Marca */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Marca
                </label>
                <input
                  type="text"
                  {...register("marca", {
                    required: "La marca es requerida.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.marca ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.marca && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.marca.message}
                  </p>
                )}
              </div>

              {/* Campo Modelo */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Modelo
                </label>
                <input
                  type="text"
                  {...register("modelo", {
                    required: "El modelo es requerido.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.modelo ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.modelo && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.modelo.message}
                  </p>
                )}
              </div>

              {/* Campo Año de Fabricación */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Año de Fabricación
                </label>
                <input
                  type="number"
                  {...register("anioFabricacion", {
                    required: "El año es requerido.",
                    min: { value: 1900, message: "Año inválido." },
                    max: {
                      value: new Date().getFullYear(),
                      message: "Año no puede ser futuro.",
                    },
                  })}
                  className={`p-2 border rounded-md ${
                    errors.anioFabricacion
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                {errors.anioFabricacion && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.anioFabricacion.message}
                  </p>
                )}
              </div>

              {/* Campo Placa */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Placa
                </label>
                <input
                  type="text"
                  {...register("placa", {
                    required: "La placa es requerida.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.placa ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.placa && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.placa.message}
                  </p>
                )}
              </div>

              {/* Campo Color */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Color
                </label>
                <input
                  type="text"
                  {...register("color", {
                    required: "El color es requerido.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.color ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.color && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.color.message}
                  </p>
                )}
              </div>

              {/* Campo Tipo de Vehículo */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Tipo de Vehículo
                </label>
                <input
                  type="text"
                  {...register("tipoVehiculo", {
                    required: "El tipo de vehículo es requerido.",
                  })}
                  className={`p-2 border rounded-md ${
                    errors.tipoVehiculo ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.tipoVehiculo && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.tipoVehiculo.message}
                  </p>
                )}
              </div>

              {/* Campo Kilometraje */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Kilometraje
                </label>
                <input
                  type="number"
                  {...register("kilometraje", {
                    required: "El kilometraje es requerido.",
                    min: {
                      value: 0,
                      message: "El kilometraje debe ser positivo.",
                    },
                  })}
                  className={`p-2 border rounded-md ${
                    errors.kilometraje ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.kilometraje && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.kilometraje.message}
                  </p>
                )}
              </div>

              {/* Campo Descripción */}
              <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  {...register("descripcion")}
                  rows="3"
                  className="p-2 border border-gray-300 rounded-md"
                ></textarea>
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

      {/* Tabla de Vehículos */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Marca
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Modelo
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Año
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Placa
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Color
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Kilometraje
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {vehiculos.map((vehiculo) => (
              <tr key={vehiculo.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {vehiculo.marca}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {vehiculo.modelo}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {vehiculo.anioFabricacion}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {vehiculo.placa}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {vehiculo.color}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {vehiculo.tipoVehiculo}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {vehiculo.kilometraje}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(vehiculo)}
                      className="text-blue-600 hover:text-blue-900 transition-colors"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(vehiculo.id)}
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
                ¿Estás seguro de que quieres eliminar este vehículo?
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
