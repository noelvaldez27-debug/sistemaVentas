import './Input.css';

const Input = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    error,
    required = false,
    disabled = false,
    min,
    max,
    step,
    options = [], // Para select
}) => {
    const inputId = `input-${name}`;

    const renderInput = () => {
        if (type === 'select') {
            return (
                <select
                    id={inputId}
                    name={name}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    required={required}
                    className={`input-field ${error ? 'input-error' : ''}`}
                >
                    <option value="">{placeholder || 'Seleccionar...'}</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            );
        }

        if (type === 'textarea') {
            return (
                <textarea
                    id={inputId}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    className={`input-field input-textarea ${error ? 'input-error' : ''}`}
                    rows={4}
                />
            );
        }

        return (
            <input
                id={inputId}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                required={required}
                min={min}
                max={max}
                step={step}
                className={`input-field ${error ? 'input-error' : ''}`}
            />
        );
    };

    return (
        <div className="input-container">
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}
            {renderInput()}
            {error && <span className="input-error-message">{error}</span>}
        </div>
    );
};

export default Input;
