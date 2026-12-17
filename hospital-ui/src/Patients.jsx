
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Patients.css";

function Patients() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    disease: "",
    gender: "",
    email: "",
    age: "",
    weight: "",
    doctorId: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function fetchPatients() {
    try {
      const res = await axios.get(
        "http://localhost:3000/patients"
      );

      console.log(res.data);
      setData(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      console.log("At the end patients");
    }
  }

  useEffect(() => {
    fetchPatients();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/patients",
        {
          ...formData,
          age: Number(formData.age),
          weight: Number(formData.weight),
          doctorId: Number(formData.doctorId)
        }
      );

      console.log(res.data);
      await fetchPatients();

      setFormData({
        name: "",
        disease: "",
        gender: "",
        email: "",
        age: "",
        weight: "",
        doctorId: ""
      });

      alert("Patient added successfully");

    } catch (error) {
      console.log(error);
      alert("Failed to add patient");
    } finally {
      console.log("At end of Patients");
    }
  }

  function handleSearch(e) {
    setSearch(e.target.value);
  }

  const filteredPatients = data.filter((patient) => {
    return (patient.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  return (
    <div>
      <center>
        <h1>Add Patient</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Patient Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="disease"
            placeholder="Disease"
            value={formData.disease}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="gender"
            placeholder="Gender"
            value={formData.gender}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="weight"
            placeholder="Weight"
            value={formData.weight}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="doctorId"
            placeholder="Doctor ID"
            value={formData.doctorId}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Add Patient
          </button>

        </form>

        <h2>Search Patients</h2>

        <input
          type="text"
          placeholder="Search patient by name"
          value={search}
          name="search"
          onChange={handleSearch}
        />
      </center>

      {data.length === 0 ? (
        <h1>No patients available</h1>
      ) : (
        <>
          <h1 style={{ textAlign: "center" }}>
            Patients Data
          </h1>

          <div className="patients-container">
            {filteredPatients.map((v) => (
              <div className="Card" key={v.id}>
                <h2>{v.name}</h2>
                <h3>Disease: {v.disease}</h3>
                <h4>Age: {v.age}</h4>
                <h4>Gender: {v.gender}</h4>
                <h4>Weight: {v.weight}</h4>
                <h4>Email: {v.email}</h4>
                <h4>Doctor: {v.doctor?.name}</h4>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Patients;
