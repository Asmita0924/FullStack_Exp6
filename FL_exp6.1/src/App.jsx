import React, { useState } from "react";
import "./App.css";

const App = () => {

  const maxDateTime = new Date().toISOString().slice(0, 16);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    address: "",
    state: "",
    skills: []
  });

  const states = [
    "Select State",
    "Madhya Pradesh",
    "Uttar Pradesh",
    "Delhi",
    "Maharashtra",
    "Gujarat"
  ];

  const skillsList = [
    "Java",
    "Python",
    "C++",
    "React",
    "SQL"
  ];

  // Handle input change
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle checkbox change
  const handleSkillChange = (e) => {

    const { value, checked } = e.target;

    if (checked) {
      setFormData({
        ...formData,
        skills: [...formData.skills, value]
      });
    }
    else {
      setFormData({
        ...formData,
        skills: formData.skills.filter(skill => skill !== value)
      });
    }
  };

  // Calculate age
  const calculateAge = (dob) => {

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  // Submit form
  const handleSubmit = (e) => {

    e.preventDefault();

    if (new Date(formData.dob) > new Date()) {
      alert("Future DOB is not allowed!");
      return;
    }

    const age = calculateAge(formData.dob);

    alert(
      "First Name: " + formData.firstName +
      "\nLast Name: " + formData.lastName +
      "\nDOB: " + formData.dob +
      "\nAge: " + age +
      "\nGender: " + formData.gender +
      "\nAddress: " + formData.address +
      "\nState: " + formData.state +
      "\nSkills: " + formData.skills.join(", ")
    );
  };

  // Cancel form
  const handleCancel = () => {

    setFormData({
      firstName: "",
      lastName: "",
      dob: "",
      gender: "",
      address: "",
      state: "",
      skills: []
    });
  };

  return (

    <div className="main-container">

      <form className="form-container" onSubmit={handleSubmit}>

        <h2>User Registration Form</h2>

        {/* First Name */}
        <label>First Name</label>
        <input
          type="text"
          name="firstName"
          placeholder="Enter First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        {/* Last Name */}
        <label>Last Name</label>
        <input
          type="text"
          name="lastName"
          placeholder="Enter Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
        />

        {/* DOB */}
        <label>Date of Birth</label>
        <input
          type="datetime-local"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          max={maxDateTime}
          required
        />

        {/* Gender */}
        <label>Gender</label>
        <div className="radio-group">

          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={handleChange}
              required
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={handleChange}
            />
            Female
          </label>

        </div>

        {/* Address */}
        <label>Address</label>
        <textarea
          name="address"
          placeholder="Enter Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        {/* State */}
        <label>State</label>
        <select
          name="state"
          value={formData.state}
          onChange={handleChange}
          required
        >
          {states.map((state, index) => (
            <option key={index} value={state}>
              {state}
            </option>
          ))}
        </select>

        {/* Skills */}
        <label>Skills</label>
        <div className="checkbox-group">

          {skillsList.map((skill, index) => (

            <label key={index}>

              <input
                type="checkbox"
                value={skill}
                onChange={handleSkillChange}
              />

              {skill}

            </label>

          ))}

        </div>

        {/* Buttons */}
        <div className="button-group">

          <button
            type="button"
            className="cancel-btn"
            onClick={handleCancel}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="submit-btn"
          >
            Submit
          </button>

        </div>

      </form>

    </div>
  );
};

export default App;