import './Card.css';

const Card = ({
    children,
    title,
    subtitle,
    className = '',
    hover = true,
    glass = false
}) => {
    const cardClass = `card-component ${glass ? 'glass-card' : ''} ${hover ? 'card-hover' : ''} ${className}`;

    return (
        <div className={cardClass}>
            {(title || subtitle) && (
                <div className="card-header">
                    {title && <h3 className="card-title">{title}</h3>}
                    {subtitle && <p className="card-subtitle">{subtitle}</p>}
                </div>
            )}
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};

export default Card;
