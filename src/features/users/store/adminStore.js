import { create } from "zustand";
import { 
    getFields as getFieldsRequest,
    createField as createFieldRequest,
    updateField as updateFieldRequest,
    deleteField
} from "../../../shared/apis";

export const useFieldsStore = create((set, get) => ({
    fields: [],
    loading: false,
    error: null,

    // Método para obtener los campos
    getFields: async () => {
        try {
            set({ loading: true, error: null });
            const response = await getFieldsRequest();
            set({
                fields: response.data.fields,
                loading: false,
            });
        } catch (err) {
            set({
                error: err.response?.data?.message || "Error al cargar las canchas",
                loading: false,
            });
        }
    },

    // Método para crear un nuevo campo
    createFieldRequest: async (formData) => {  // Recibe `formData` como argumento
        try {
            set({ loading: true, error: null });

            const response = await createFieldRequest(formData);

            set({
                fields: [response.data.field, ...get().fields], // Corregido: usar `get().fields` correctamente
                loading: false,
            });

        } catch (err) {
            set({
                loading: false,
                error: err.response?.data?.message || "Error al crear la cancha",
            });
        }
    },

    // Método para actualizar un campo
    updateField: async (id, formData) => {  // Recibe `formData` como argumento
        try {
            set({ loading: true, error: null });

            const response = await updateFieldRequest(id, formData);

            set({
                fields: get().fields.map((field) =>
                    field._id === id ? response.data.field : field
                ),
                loading: false,
            });

        } catch (err) {
            set({
                loading: false,
                error: err.response?.data?.message || "Error al actualizar la cancha",
            });
        }
    },

    // Método para eliminar un campo
    deleteField: async (id) => {
        try {
            set({ loading: true, error: null });

            await deleteField(id);

            set({
                fields: get().fields.filter((field) => field._id !== id),
                loading: false,
            });
        } catch (err) {
            set({
                loading: false,
                error: err.response?.data?.message || "Error al eliminar la cancha",
            });
        }
    }
}));