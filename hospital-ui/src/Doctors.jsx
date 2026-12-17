import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Patients.css";

const API_URL = "http://localhost:3000/doctors";

const emptyForm = {
  name: "",
  salary: "",
  specialization: "",
  age: "",
  gender: "",
};

function Doctors() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function fetchDoctors() {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
    } catch (error) {
      console.error("Failed to fetch doctors:", error);
    }
  }

  useEffect(() => {
    fetchDoctors();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const doctorData = {
      ...formData,
      salary: Number(formData.salary),
      age: Number(formData.age),
    };

    try {
      if (editId !== null) {
        await axios.put(`${API_URL}/${editId}`, doctorData);
      } else {
        await axios.post(API_URL, doctorData);
      }

      await fetchDoctors();
      cancelEdit();
    } catch (error) {
      console.error(
        editId !== null ? "Failed to update doctor:" : "Failed to add doctor:",
        error
      );
    }
  }

  function handleEdit(doctor) {
    setEditId(doctor.id);
    setFormData({
      name: doctor.name ?? "",
      salary: doctor.salary ?? "",
      specialization: doctor.specialization ?? "",
      age: doctor.age ?? "",
      gender: doctor.gender ?? "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditId(null);
    setFormData({ ...emptyForm });
  }

  async function handleDelete(doctorId) {
    try {
      await axios.delete(`${API_URL}/${doctorId}`);
      await fetchDoctors();

      if (editId === doctorId) {
        cancelEdit();
      }
    } catch (error) {
      console.error("Failed to delete doctor:", error);
    }
  }

  const filteredDoctors = data.filter((doctor) =>
    doctor.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="doctors-page">
      <center>
        <h1>{editId !== null ? "Edit Doctor" : "Add Doctor"}</h1>

        <form className="doctor-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Doctor Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="specialization"
            placeholder="Specialization"
            value={formData.specialization}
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
            type="text"
            name="gender"
            placeholder="Gender"
            value={formData.gender}
            onChange={handleChange}
            required
          />

          <div className="form-actions">
            <button type="submit">
              {editId !== null ? "Update Doctor" : "Add Doctor"}
            </button>

            {editId !== null && (
              <button type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <h2>Search Doctors</h2>

        <input
          className="doctor-search"
          type="text"
          placeholder="Search doctor by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </center>

      {data.length === 0 ? (
        <h1 className="empty-message">No doctors available</h1>
      ) : filteredDoctors.length === 0 ? (
        <h1 className="empty-message">No doctors match your search</h1>
      ) : (
        <>
          <h1 className="doctors-heading">Doctors Data</h1>

          <div className="patients-container">
            {filteredDoctors.map((doctor) => (
              <div className="Card" key={doctor.id}>
                <h2>{doctor.name}</h2>
                <h3>{doctor.specialization}</h3>
                <h4>Salary: {doctor.salary}</h4>
                <h4>Age: {doctor.age}</h4>
                <h4>Gender: {doctor.gender}</h4>

                <div className="doctor-actions">
                  <Link
                    className="doctor-link"
                    to={`/doctors/${doctor.id}`}
                  >
                    View Doctor
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleEdit(doctor)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDelete(doctor.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Doctors;