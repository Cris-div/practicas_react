import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const err = {};
    if (!form.name) err.name = "El nombre es obligatorio";
    if (!form.email) err.email = "El email es obligatorio";
    if (!form.message) err.message = "El mensaje es obligatorio";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);

    if (Object.keys(v).length === 0) {
      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="col-md-6 mx-auto">
      <h2 className="mb-4">Contacto</h2>

      {success && (
        <div className="alert alert-success">
          Mensaje enviado correctamente ✅
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <input
            className="form-control"
            name="name"
            placeholder="Nombre"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && (
            <small className="text-danger">{errors.name}</small>
          )}
        </div>

        <div className="mb-3">
          <input
            className="form-control"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && (
            <small className="text-danger">{errors.email}</small>
          )}
        </div>

        <div className="mb-3">
          <textarea
            className="form-control"
            name="message"
            placeholder="Mensaje"
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && (
            <small className="text-danger">{errors.message}</small>
          )}
        </div>

        <button className="btn btn-primary w-100">Enviar</button>
      </form>
    </div>
  );
};

export default Contact;
