export function Card({
  children,
  interactive = false,
  subtle = false,
  className = '',
  as: Component = 'div',
  onClick,
  ...rest
}) {
  const baseClass = subtle ? 'ff-card-subtle' : 'ff-card';
  const interactiveClass = interactive ? 'ff-card-interactive' : '';

  return (
    <Component
      className={[baseClass, interactiveClass, className].filter(Boolean).join(' ')}
      onClick={onClick}
      {...rest}
    >
      {children}
    </Component>
  );
}
