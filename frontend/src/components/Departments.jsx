import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const Departments = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const navigateTo = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get(
          "/api/v1/user/doctors",
          { withCredentials: true }
        );
        setDoctors(data.doctors || []);
      } catch (error) {
        setDoctors([]);
      }
    };
    fetchDoctors();
  }, []);
  const departmentsArray = [
    {
      name: "Pediatrics",
      imageUrl: "/departments/pedia.jpg",
    },
    {
      name: "Orthopedics",
      imageUrl: "/departments/ortho.jpg",
    },
    {
      name: "Cardiology",
      imageUrl: "/departments/cardio.jpg",
    },
    {
      name: "Neurology",
      imageUrl: "/departments/neuro.jpg",
    },
    {
      name: "Oncology",
      imageUrl: "/departments/onco.jpg",
    },
    {
      name: "Radiology",
      imageUrl: "/departments/radio.jpg",
    },
    {
      name: "Physical Therapy",
      imageUrl: "/departments/therapy.jpg",
    },
    {
      name: "Dermatology",
      imageUrl: "/departments/derma.jpg",
    },
    {
      name: "ENT",
      imageUrl: "/departments/ent.jpg",
    },
  ];

  const responsive = {
    extraLarge: {
      breakpoint: { max: 3000, min: 1324 },
      items: 4,
      slidesToSlide: 1, // optional, default to 1.
    },
    large: {
      breakpoint: { max: 1324, min: 1005 },
      items: 3,
      slidesToSlide: 1, // optional, default to 1.
    },
    medium: {
      breakpoint: { max: 1005, min: 700 },
      items: 2,
      slidesToSlide: 1, // optional, default to 1.
    },
    small: {
      breakpoint: { max: 700, min: 0 },
      items: 1,
      slidesToSlide: 1, // optional, default to 1.
    },
  };

  const filteredDoctors = selectedDepartment
    ? doctors.filter((doc) => doc.doctorDepartment === selectedDepartment)
    : [];

  return (
    <>
      <div className="container departments">
        <h2>Departments</h2>
        <Carousel
          responsive={responsive}
          removeArrowOnDeviceType={[
            // "superLargeDesktop",
            // "desktop",
            "tablet",
            "mobile",
          ]}
        >
          {departmentsArray.map((depart, index) => {
            return (
              <div
                key={index}
                className={`card ${
                  selectedDepartment === depart.name ? "active-depart" : ""
                }`}
                onClick={() =>
                  setSelectedDepartment((prev) =>
                    prev === depart.name ? "" : depart.name
                  )
                }
              >
                <div className="depart-name">{depart.name}</div>
                <img src={depart.imageUrl} alt="Department" />
              </div>
            );
          })}
        </Carousel>

        {selectedDepartment && (
          <div className="depart-doctors-panel">
            <div className="depart-doctors-header">
              <h3>Doctors in {selectedDepartment}</h3>
              <button
                type="button"
                className="close-depart-btn"
                onClick={() => setSelectedDepartment("")}
              >
                Close
              </button>
            </div>

            {filteredDoctors.length > 0 ? (
              <div className="depart-doctors-grid">
                {filteredDoctors.map((doc) => (
                  <div className="depart-doctor-card" key={doc._id}>
                    <img
                      src={doc.docAvatar?.url || "/admin/docHolder.jpg"}
                      alt={`${doc.firstName} ${doc.lastName}`}
                    />
                    <h4>{`Dr. ${doc.firstName} ${doc.lastName}`}</h4>
                    <p>{doc.doctorDepartment}</p>
                    <p className="depart-doc-meta">{doc.gender}</p>
                    <button
                      type="button"
                      className="book-depart-btn"
                      onClick={() => navigateTo("/appointment")}
                    >
                      Book Appointment
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-depart-doctors">
                No doctors currently listed in {selectedDepartment}.
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Departments;
