import { useInventario } from '../../hooks/useInventario';
import Card from '../common/Card';
import Alert from '../common/Alert';
import Table from '../common/Table';
import { formatearMoneda, formatearNumero } from '../../utils/formatters';
import './Dashboard.css';

const Dashboard = () => {
    const { obtenerEstadisticas, obtenerProductosStockBajo, productos } = useInventario();
    const stats = obtenerEstadisticas();
    const productosStockBajo = obtenerProductosStockBajo();

    const statsCards = [
        {
            title: 'Total Productos',
            value: formatearNumero(stats.totalProductos),
            icon: '📦',
            color: 'primary',
        },
        {
            title: 'Valor Inventario',
            value: formatearMoneda(stats.valorInventario),
            icon: '💰',
            color: 'success',
        },
        {
            title: 'Proveedores',
            value: formatearNumero(stats.totalProveedores),
            icon: '🏢',
            color: 'info',
        },
        {
            title: 'Stock Bajo',
            value: formatearNumero(stats.productosStockBajo),
            icon: '⚠️',
            color: 'warning',
        },
    ];

    const movimientosCards = [
        {
            title: 'Entradas (Mes)',
            value: formatearNumero(stats.entradasMes),
            icon: '📥',
            color: 'success',
        },
        {
            title: 'Salidas (Mes)',
            value: formatearNumero(stats.salidasMes),
            icon: '📤',
            color: 'danger',
        },
    ];

    const columnsStockBajo = [
        {
            header: 'Código',
            accessor: 'codigo',
        },
        {
            header: 'Producto',
            accessor: 'nombre',
        },
        {
            header: 'Stock Actual',
            render: (row) => (
                <span className="badge badge-warning">
                    {formatearNumero(row.stockActual)}
                </span>
            ),
        },
        {
            header: 'Stock Mínimo',
            render: (row) => formatearNumero(row.stockMinimo),
        },
    ];

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Dashboard</h1>
                <p className="text-muted">Resumen general del inventario</p>
            </div>

            {productosStockBajo.length > 0 && (
                <Alert
                    type="warning"
                    message={`Hay ${productosStockBajo.length} producto(s) con stock bajo. Revisa la tabla a continuación.`}
                />
            )}

            <div className="dashboard-section">
                <h2 className="section-title">Estadísticas Generales</h2>
                <div className="stats-grid">
                    {statsCards.map((stat, index) => (
                        <Card key={index} className={`stat-card stat-card-${stat.color}`} hover={false}>
                            <div className="stat-content">
                                <div className="stat-icon">{stat.icon}</div>
                                <div className="stat-info">
                                    <p className="stat-label">{stat.title}</p>
                                    <p className="stat-value">{stat.value}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            <div className="dashboard-section">
                <h2 className="section-title">Movimientos del Mes</h2>
                <div className="movimientos-grid">
                    {movimientosCards.map((stat, index) => (
                        <Card key={index} className={`stat-card stat-card-${stat.color}`} hover={false}>
                            <div className="stat-content">
                                <div className="stat-icon">{stat.icon}</div>
                                <div className="stat-info">
                                    <p className="stat-label">{stat.title}</p>
                                    <p className="stat-value">{stat.value}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {productosStockBajo.length > 0 && (
                <div className="dashboard-section">
                    <h2 className="section-title">⚠️ Productos con Stock Bajo</h2>
                    <Table
                        columns={columnsStockBajo}
                        data={productosStockBajo}
                        emptyMessage="No hay productos con stock bajo"
                    />
                </div>
            )}

            {productos.length === 0 && (
                <Card className="empty-state">
                    <div className="empty-state-content">
                        <div className="empty-state-icon">📦</div>
                        <h3>No hay productos registrados</h3>
                        <p className="text-muted">
                            Comienza agregando productos desde la sección de Productos
                        </p>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default Dashboard;
