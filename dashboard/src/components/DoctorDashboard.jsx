import React, { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { GoCheckCircleFill } from "react-icons/go";
import { AiFillCloseCircle } from "react-icons/ai";
import { Context } from "../main";

const DoctorDashboard = () => {
  const { isDoctorAuthenticated, setIsDoctorAuthenticated, doctor, setDoctor } =
    useContext(Context);
  const [appointments, setAppointments] = useState([]);
  const navigateTo = useNavigate();

  useEffect(() => {
    if (!isDoctorAuthenticated) return;
    const fetchDoctorAppointments = async () => {
      try {
        const { data } = await axios.get(
          "/api/v1/appointment/doctor/my",
          { withCredentials: true }
        );
        setAppointments(data.appointments);
      } catch (error) {
        setAppointments([]);
      }
    };
    fetchDoctorAppointments();
  }, [isDoctorAuthenticated]);

  const handleUpdateStatus = async (appointmentId, status) => {
    try {
      const { data } = await axios.put(
        `/api/v1/appointment/doctor/update/${appointmentId}`,
        { status },
        { withCredentials: true }
      );
      setAppointments((prev) =>
        prev.map((a) => (a._id === appointmentId ? { ...a, status } : a))
      );
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update status");
    }
  };

  const handleToggleVisited = async (appointmentId, currentVisited) => {
    try {
      const nextVisited = !currentVisited;
      await axios.put(
        `/api/v1/appointment/doctor/update/${appointmentId}`,
        { hasVisited: nextVisited },
        { withCredentials: true }
      );
      setAppointments((prev) =>
        prev.map((a) =>
          a._id === appointmentId ? { ...a, hasVisited: nextVisited } : a
        )
      );
      toast.success(
        nextVisited ? "Marked as Visited!" : "Marked as Not Visited!"
      );
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update visit");
    }
  };

  const handleLogout = async () => {
    try {
      const { data } = await axios.get(
        "/api/v1/user/doctor/logout",
        { withCredentials: true }
      );
      toast.success(data.message);
      setIsDoctorAuthenticated(false);
      setDoctor({});
      navigateTo("/doctor/login");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout failed");
    }
  };

  if (!isDoctorAuthenticated) {
    return <Navigate to={"/doctor/login"} />;
  }

  return (
    <section className="dashboard doctor-portal page">
      <div className="banner">
        <div className="firstBox">
          <img
            src={doctor?.docAvatar?.url || "/admin/doc.png"}
            alt="doctorImg"
            style={{ borderRadius: "50%", objectFit: "cover", objectPosition: "top" }}
          />
          <div className="content">
            <div>
              <p>Welcome ,</p>
              <h5>
                {doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : ""}
              </h5>
            </div>
            <p>
              Department: <strong>{doctor?.doctorDepartment}</strong> | Email:{" "}
              {doctor?.email}
            </p>
            <button
              type="button"
              className="doctor-logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
        <div className="secondBox">
          <p>My Appointments</p>
          <h3>{appointments.length}</h3>
        </div>
      </div>

      <div className="banner">
        <h5>My Patient Appointments</h5>
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Status</th>
              <th>Visited</th>
            </tr>
          </thead>
          <tbody>
            {appointments && appointments.length > 0 ? (
              appointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td>{`${appointment.firstName} ${appointment.lastName}`}</td>
                  <td>{appointment.phone}</td>
                  <td>{appointment.appointment_date.substring(0, 16)}</td>
                  <td>
                    <select
                      className={
                        appointment.status === "Pending"
                          ? "value-pending"
                          : appointment.status === "Accepted"
                          ? "value-accepted"
                          : "value-rejected"
                      }
                      value={appointment.status}
                      onChange={(e) =>
                        handleUpdateStatus(appointment._id, e.target.value)
                      }
                    >
                      <option value="Pending" className="value-pending">
                        Pending
                      </option>
                      <option value="Accepted" className="value-accepted">
                        Accepted
                      </option>
                      <option value="Rejected" className="value-rejected">
                        Rejected
                      </option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="visited-toggle-btn"
                      title={
                        appointment.hasVisited
                          ? "Visited — click to mark Not Visited"
                          : "Not Visited — click to mark Visited"
                      }
                      onClick={() =>
                        handleToggleVisited(
                          appointment._id,
                          appointment.hasVisited
                        )
                      }
                    >
                      {appointment.hasVisited === true ? (
                        <GoCheckCircleFill className="green" />
                      ) : (
                        <AiFillCloseCircle className="red" />
                      )}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No Appointments Found!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DoctorDashboard;
