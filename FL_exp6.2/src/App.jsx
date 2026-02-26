import React, { useState } from "react";
import "./App.css";

const App = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {

    let newErrors = {};

    // Email validation
    // must contain @ and valid domain (.com, .in, .org, etc.)
    const emailPattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!email)
      newErrors.email = "Email is required";
    else if (!emailPattern.test(email))
      newErrors.email =
        "Email must contain @ and valid domain (.com, .in, etc.)";


    // Password validation
    // Conditions:
    // 1. Start with capital letter
    // 2. At least one number
    // 3. At least one special character
    // 4. Minimum 5 characters

    const passwordPattern =
      /^[A-Z](?=.*[0-9])(?=.*[!@#$%^&*]).{5,}$/;

    if (!password)
      newErrors.password = "Password is required";
    else if (!passwordPattern.test(password))
      newErrors.password =
        "Must start with capital letter, include number, special symbol, min 5 characters";

    return newErrors;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      setSuccess("Login Successful ✅");
    }
    else {
      setErrors(validationErrors);
      setSuccess("");
    }

  };

  return (

    <div className="container">

      <form className="form" onSubmit={handleSubmit}>

        <h2>Email & Password Validation</h2>

        {/* Email */}

        <div className="input-group">

          <label>Email ID</label>

          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <span>{errors.email}</span>

        </div>


        {/* Password */}

        <div className="input-group">

          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span>{errors.password}</span>

        </div>


        <button type="submit">Submit</button>

        <p className="success">{success}</p>

      </form>

    </div>

  );

};

export default App;