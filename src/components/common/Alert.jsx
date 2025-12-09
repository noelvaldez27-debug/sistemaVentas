import './Alert.css';

const Alert = ({
    type = 'info', // info, success, warning, danger
    message,
    onClose,
    dismissible = false
}) => {
    const icons = {
        info: 'ℹ️',
        success: '✓',
        warning: '⚠️',
        danger: '✕'
    };

    return (
        <div className={`alert alert-${type}`}>
            <span className="alert-icon">{icons[type]}</span>
            <span className="alert-message">{message}</span>
            {dismissible && (
                <button className="alert-close" onClick={onClose} aria-label="Cerrar">
                    ✕
                </button>
            )}
        </div>
    );
};

export default Alert;
