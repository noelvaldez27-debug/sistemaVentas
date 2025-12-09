import { useContext } from 'react';
import { InventarioContext } from '../context/InventarioContext';

export const useInventario = () => {
    const context = useContext(InventarioContext);

    if (!context) {
        throw new Error('useInventario debe ser usado dentro de un InventarioProvider');
    }

    return context;
};
