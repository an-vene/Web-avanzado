import { useState } from 'react';
import useForm from '../hooks/useForm';

function FormExample() {
  const { values, handleChange, reset } = useForm({
    name: '',
    email: '',
    message: ''
  });


  // Guardar el envío y limpiar el formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', values);
    setSubmitted(values);
    reset();
  };

  // `submitted` contiene el último envío hasta que se resetea o se edita el formulario
  const [submitted, setSubmitted] = useState(null);

  // Al editar un campo, borramos el último envío mostrado
  const handleInputChange = (e) => {
    if (submitted) setSubmitted(null);
    handleChange(e);
  };

  const handleReset = () => {
    reset();
    setSubmitted(null);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleInputChange}
          placeholder="Name"
        />
      </div>
      <div>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleInputChange}
          placeholder="Email"
        />
      </div>
      <div>
        <textarea
          name="message"
          value={values.message}
          onChange={handleInputChange}
          placeholder="Message"
        />
      </div>
      <button type="submit">Submit</button>
      <button type="button" className="secondary" onClick={handleReset} aria-label="Reset form">Reset</button>
      </form>

      {/* Preview: muestra en vivo los valores del form */}
      <div className="preview card">
        <h3>Vista previa del formulario (valores en vivo)</h3>
        <p><strong>Nombre:</strong> {values.name || '—'}</p>
        <p><strong>Correo:</strong> {values.email || '—'}</p>
        <p><strong>Mensaje:</strong> {values.message || '—'}</p>
      </div>

      <div className="preview card">
        <h3>Último envío</h3>
        {submitted ? (
          <>
            <p><strong>Nombre:</strong> {submitted.name || '—'}</p>
            <p><strong>Correo:</strong> {submitted.email || '—'}</p>
            <p><strong>Mensaje:</strong> {submitted.message || '—'}</p>
          </>
        ) : (
          <p className="muted">Aún no hay envíos. Envía el formulario para ver los datos aquí.</p>
        )}
      </div>
    </>
  );
}

export default FormExample;