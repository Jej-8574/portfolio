import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function validate() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Le nom est obligatoire.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "L'email n'est pas valide.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Le message est obligatoire.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Formulaire valide, données :", formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    } else {
      setSubmitted(false);
    }
  }

  return (
    <section id="contact" className="section container">
      <h2>Contact</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nom</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Votre nom"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="votre@email.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Votre message..."
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          {errors.message && (
            <span className="error-message">{errors.message}</span>
          )}
        </div>

        <button type="submit" className="btn">
          Envoyer
        </button>

        {submitted && (
          <p className="success-message">Votre message a bien été envoyé !</p>
        )}
      </form>

      <p>
        Vous pouvez me contacter par email :{" "}
        <a href="mailto:j.catoire60@gmail.com">j.catoire60@gmail.com</a>
      </p>
      <p>
        Ou me retrouver sur{" "}
        <a
          href="https://github.com/Jej-8574"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>{" "}
        et{" "}
        <a
          href="https://www.linkedin.com/in/j%C3%A9r%C3%A9my-catoire-47b946369/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        .
      </p>
    </section>
  );
}

export default Contact;
