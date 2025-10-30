import useToggle from '../hooks/useToggle';

function ToggleExample() {
  const [isVisible, toggle] = useToggle(false);

  return (
    <div>
      <button className="btn" onClick={toggle} aria-pressed={isVisible}>
        {isVisible ? 'Ocultar detalles' : 'Mostrar detalles'}
      </button>
      {isVisible && (
        <div className="details">
          Andrea ha estado aquí!
        </div>
      )}
    </div>
  );
}

export default ToggleExample;