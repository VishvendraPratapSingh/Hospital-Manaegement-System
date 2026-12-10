import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Context } from "../main";
import { Navigate } from "react-router-dom";

const departmentsArray = [
  "Pediatrics",
  "Orthopedics",
  "Cardiology",
  "Neurology",
  "Oncology",
  "Radiology",
  "Physical Therapy",
  "Dermatology",
  "ENT",
];

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nic, setNic] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [doctorDepartment, setDoctorDepartment] = useState("");
  const [password, setPassword] = useState("");
  const [docAvatar, setDocAvatar] = useState(null);
  const [docAvatarPreview, setDocAvatarPreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { isAuthenticated } = useContext(Context);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get(
          "/api/v1/user/doctors",
          { withCredentials: true }
        );
        setDoctors(data.doctors);
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to load doctors");
      }
    };
    fetchDoctors();
  }, []);

  const openEditModal = (doctor) => {
    setEditingDoctor(doctor);
    setFirstName(doctor.firstName || "");
    setLastName(doctor.lastName || "");
    setEmail(doctor.email || "");
    setPhone(doctor.phone || "");
    setNic(doctor.nic || "");
    setDob(doctor.dob ? doctor.dob.substring(0, 10) : "");
    setGender(doctor.gender || "");
    setDoctorDepartment(doctor.doctorDepartment || "");
    setPassword("");
    setDocAvatar(null);
    setDocAvatarPreview(doctor.docAvatar?.url || "/admin/docHolder.jpg");
  };

  const closeEditModal = () => {
    setEditingDoctor(null);
    setDocAvatar(null);
    setPassword("");
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setDocAvatarPreview(reader.result);
      setDocAvatar(file);
    };
  };

  const handleUpdateDoctor = async (e) => {
    e.preventDefault();
    if (!editingDoctor) return;
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("nic", nic);
      formData.append("dob", dob);
      formData.append("gender", gender);
      formData.append("doctorDepartment", doctorDepartment);
      if (password.trim()) {
        formData.append("password", password);
      }
      if (docAvatar) {
        formData.append("docAvatar", docAvatar);
      }

      const { data } = await axios.put(
        `/api/v1/user/doctor/update/${editingDoctor._id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setDoctors((prev) =>
        prev.map((doc) => (doc._id === editingDoctor._id ? data.doctor : doc))
      );
      toast.success(data.message);
      closeEditModal();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update doctor");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteDoctor = async (doctor) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Dr. ${doctor.firstName} ${doctor.lastName}?`
    );
    if (!confirmed) return;

    try {
      const { data } = await axios.delete(
        `/api/v1/user/doctor/delete/${doctor._id}`,
        { withCredentials: true }
      );
      setDoctors((prev) => prev.filter((doc) => doc._id !== doctor._id));
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete doctor");
    }
  };

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }
  return (
    <section className="page doctors">
      <h1>DOCTORS</h1>
      <div className="banner">
        {doctors && doctors.length > 0 ? (
          doctors.map((element) => {
            return (
              <div className="card" key={element._id}>
                <img
                  src={element.docAvatar && element.docAvatar.url}
                  alt="doctor avatar"
                />
                <h4>{`${element.firstName} ${element.lastName}`}</h4>
                <div className="details">
                  <p>
                    Email: <span>{element.email}</span>
                  </p>
                  <p>
                    Phone: <span>{element.phone}</span>
                  </p>
                  <p>
                    DOB: <span>{element.dob.substring(0, 10)}</span>
                  </p>
                  <p>
                    Department: <span>{element.doctorDepartment}</span>
                  </p>
                  <p>
                    Aadhaar: <span>{element.nic}</span>
                  </p>
                  <p>
                    Gender: <span>{element.gender}</span>
                  </p>
                </div>
                <div className="doctor-actions">
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => openEditModal(element)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDeleteDoctor(element)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <h1>No Registered Doctors Found!</h1>
        )}
      </div>

      {editingDoctor && (
        <div className="doctor-modal-overlay" onClick={closeEditModal}>
          <div className="doctor-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Doctor Profile</h2>
            <form onSubmit={handleUpdateDoctor}>
              <div className="modal-avatar-row">
                <img src={docAvatarPreview || "/admin/docHolder.jpg"} alt="Preview" />
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleAvatarChange}
                />
              </div>
              <div className="modal-grid">
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Mobile Number (10 digits)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Aadhaar Number (12 digits)"
                  value={nic}
                  onChange={(e) => setNic(e.target.value)}
                  required
                />
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                />
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                <select
                  value={doctorDepartment}
                  onChange={(e) => setDoctorDepartment(e.target.value)}
                  required
                >
                  <option value="">Select Department</option>
                  {departmentsArray.map((depart) => (
                    <option value={depart} key={depart}>
                      {depart}
                    </option>
                  ))}
                </select>
                <input
                  type="password"
                  placeholder="New Password (optional)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeEditModal}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="save-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Doctors;
