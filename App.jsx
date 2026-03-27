import { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    city: "",
    state: "",
    country: "",
    zip: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Required";

    if (!form.email) err.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      err.email = "Invalid Email";

    if (!form.phone) err.phone = "Required";

    if (!form.password) err.password = "Required";

    if (form.confirmPassword !== form.password)
      err.confirmPassword = "Passwords not match";

    if (!form.city) err.city = "Required";
    if (!form.state) err.state = "Required";
    if (!form.country) err.country = "Required";
    if (!form.zip) err.zip = "Required";

    if (!form.agree) err.agree = "Accept terms";

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);

    if (Object.keys(err).length === 0) {
      alert("✅ Registered Successfully");
    }
  };

  return (
    <div className="bg">
      <div className="wrapper">

        {/* LEFT SIDE */}
        <div className="left">
          <h1>Register Form UI</h1>
          <p>Create your account with modern UI</p>
        </div>

        {/* RIGHT FORM */}
        <form className="card" onSubmit={handleSubmit}>
          <h2>Personal Details</h2>

          <div className="row">
            <div className="field">
              <input name="name" placeholder="Full Name" onChange={handleChange} />
              <span>{errors.name}</span>
            </div>

            <div className="field">
              <input name="email" placeholder="Email" onChange={handleChange} />
              <span>{errors.email}</span>
            </div>
          </div>

          <div className="row">
            <div className="field">
              <input name="phone" placeholder="Phone" onChange={handleChange} />
              <span>{errors.phone}</span>
            </div>

            <div className="field">
              <input type="password" name="password" placeholder="Password" onChange={handleChange} />
              <span>{errors.password}</span>
            </div>
          </div>

          <div className="row">
            <div className="field">
              <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} />
              <span>{errors.confirmPassword}</span>
            </div>

            <div className="field">
              <input name="city" placeholder="City" onChange={handleChange} />
              <span>{errors.city}</span>
            </div>
          </div>

          <div className="row">
            <div className="field">
              <input name="state" placeholder="State" onChange={handleChange} />
              <span>{errors.state}</span>
            </div>

            <div className="field">
              <input name="country" placeholder="Country" onChange={handleChange} />
              <span>{errors.country}</span>
            </div>
          </div>

          <div className="row">
            <div className="field full">
              <input name="zip" placeholder="Zip Code" onChange={handleChange} />
              <span>{errors.zip}</span>
            </div>
          </div>

          <label className="check">
            <input type="checkbox" name="agree" onChange={handleChange} />
            Accept Terms
          </label>
          <span className="err">{errors.agree}</span>

          <button type="submit">NEXT</button>
        </form>
      </div>
    </div>
  );
}
