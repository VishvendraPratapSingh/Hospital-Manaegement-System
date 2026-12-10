import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Context } from "../main";
import axios from "axios";

const DoctorLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { isDoctorAuthenticated, setIsDoctorAuthenticated } =
    useContext(Context);
  const navigateTo = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "/api/v1/user/login",
        { email, password, confirmPassword, role: "Doctor" },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      toast.success(res.data.message);
      setIsDoctorAuthenticated(true);
      navigateTo("/doctor/dashboard");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Doctor login failed");
    }
  };

  if (isDoctorAuthenticated) {
    return <Navigate to={"/doctor/dashboard"} />;
  }

  return (
    <section className="container form-component">
      <img src="/admin/logo.png" alt="logo" className="logo" />
      <h1 className="form-title">DOCTOR PORTAL LOGIN</h1>
      <p>Sign in with your Doctor email and password to manage your appointments.</p>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Doctor Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <div
          style={{
            gap: "16px",
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <a
            href="/"
            style={{ textDecoration: "none", color: "#4b5563", fontWeight: 600 }}
          >
            ← Patient Website
          </a>
          <Link
            to={"/login"}
            style={{ textDecoration: "none", color: "#271776ca", fontWeight: 600 }}
          >
            Admin Login?
          </Link>
        </div>
        <div style={{ justifyContent: "center", alignItems: "center" }}>
          <button type="submit">Login as Doctor</button>
        </div>
      </form>
    </section>
  );
};

export default DoctorLogin;
