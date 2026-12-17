
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function SingleDoctor() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        const res = await axios.get(
          "http://localhost:3000/doctors"
        );

        const doctor = res.data.find(
          (d) => String(d.id) === String(id)
        );

        setData(doctor || null);
      } catch (error) {
        console.log(error);
        setData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (!data) return <h2>Doctor not found</h2>;

  return (
    <div style={{ textAlign: "left" }}>
      <h1>Doctor Card</h1>
      <h2>Doctor Name: {data.name}</h2>
      <h2>Specialization: {data.specialization}</h2>
      <h2>Salary: {data.salary}</h2>
      <h2>Age: {data.age}</h2>
      <h2>Gender: {data.gender}</h2>
    </div>
  );
}

export default SingleDoctor;
