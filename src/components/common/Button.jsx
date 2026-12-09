import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary: 'ff-btn-primary',
  secondary: 'ff-btn-secondary',
  ghost: 'ff-btn-ghost',
};

const SIZE_CLASSES = {
  sm: 'ff-btn-sm',
  md: '',
  lg: 'ff-btn-lg',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className = '',
  onClick,
  disabled = false,
  ...rest
}) {
  const composedClassName = [
    'btn ff-btn',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={composedClassName} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={composedClassName} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={composedClassName}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
