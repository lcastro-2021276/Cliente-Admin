import { create } from "zustand";

export const useUIStore = create((set) => ({
    modal: null,

    openModal: (title, message, onClose) => //Esta función abre un modal con un título, mensaje y una función de cierre.
        set({
            modal: {
                title,
                message,
                onClose
            }
        }),

    closeModal: () => set({ modal: null }),

    openConfirm: (title, message, onConfirm, onCancel) => //Esta función abre una confirmación con un título, mensaje, una función de confirmación y una función de cancelación.
        set({
            confirm: {
                title,
                message,
                onConfirm,
                onCancel
            }
        }),

    closeConfirm: () => set({ confirm: null }),

}));

//Esta clase lo que hace es manejar el estado de los modales y confirmaciones en la aplicación.
//Tiene funciones para abrir y cerrar modales y confirmaciones, y el estado se almacena en la propiedad modal y confirm respectivamente.