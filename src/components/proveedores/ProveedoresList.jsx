import { useState } from 'react';
import { useInventario } from '../../hooks/useInventario';
import Button from '../common/Button';
import Table from '../common/Table';
import Modal from '../common/Modal';
import ProveedorForm from './ProveedorForm';
import { formatearFechaCorta } from '../../utils/formatters';

const ProveedoresList = () => {
    const { proveedores, eliminarProveedor } = useInventario();
    const [modalAbierto, setModalAbierto] = useState(false);
    const [proveedorEditar, setProveedorEditar] = useState(null);
    const [busqueda, setBusqueda] = useState('');

    const handleNuevoProveedor = () => {
        setProveedorEditar(null);
        setModalAbierto(true);
    };

    const handleEditarProveedor = (proveedor) => {
        setProveedorEditar(proveedor);
        setModalAbierto(true);
    };

    const handleEliminarProveedor = (id) => {
        if (window.confirm('¿Estás seguro de eliminar este proveedor?')) {
            eliminarProveedor(id);
        }
    };

    const handleCerrarModal = () => {
        setModalAbierto(false);
        setProveedorEditar(null);
    };

    const proveedoresFiltrados = proveedores.filter((proveedor) =>
        proveedor.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        (proveedor.contacto && proveedor.contacto.toLowerCase().includes(busqueda.toLowerCase()))
    );

    const columns = [
        {
            header: 'Nombre',
            accessor: 'nombre',
        },
        {
            header: 'Contacto',
            accessor: 'contacto',
        },
        {
            header: 'Teléfono',
            accessor: 'telefono',
        },
        {
            header: 'Email',
            accessor: 'email',
        },
        {
            header: 'Acciones',
            render: (row) => (
                <div className="acciones-cell">
                    <Button
                        variant="secondary"
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleEditarProveedor(row);
                        }}
                    >
                        ✏️ Editar
                    </Button>
                    <Button
                        variant="danger"
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleEliminarProveedor(row.id);
                        }}
                    >
                        🗑️ Eliminar
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="proveedores-list">
            <div className="page-header">
                <div>
                    <h1>Proveedores</h1>
                    <p className="text-muted">Gestión de proveedores</p>
                </div>
                <Button variant="primary" onClick={handleNuevoProveedor}>
                    ➕ Nuevo Proveedor
                </Button>
            </div>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Buscar por nombre o contacto..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="search-input"
                />
            </div>

            <Table
                columns={columns}
                data={proveedoresFiltrados}
                emptyMessage="No hay proveedores registrados"
            />

            <Modal
                isOpen={modalAbierto}
                onClose={handleCerrarModal}
                title={proveedorEditar ? 'Editar Proveedor' : 'Nuevo Proveedor'}
                size="medium"
            >
                <ProveedorForm
                    proveedor={proveedorEditar}
                    onClose={handleCerrarModal}
                />
            </Modal>
        </div>
    );
};

export default ProveedoresList;
