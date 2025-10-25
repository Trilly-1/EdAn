import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    country: "Uganda",
    phoneCode: "+256",
    phoneNumber: "",
  });

  const countries = [
    { name: "Uganda", code: "+256" },
    { name: "Kenya", code: "+254" },
    { name: "Tanzania", code: "+255" },
    { name: "Rwanda", code: "+250" },
    { name: "Burundi", code: "+257" },
    { name: "South Sudan", code: "+211" },
    { name: "Ethiopia", code: "+251" },
    { name: "Somalia", code: "+252" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "country") {
      const selected = countries.find((c) => c.name === value);
      setFormData({
        ...formData,
        country: selected.name,
        phoneCode: selected.code,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleContinue = () => {
    const { fullName, username, email, password, phoneNumber } = formData;
    if (!fullName || !username || !email || !password || !phoneNumber) {
      alert("Please fill in all fields before continuing.");
      return;
    }

    // You can save user data to localStorage or context here if needed
    localStorage.setItem("userData", JSON.stringify(formData));

    navigate("/wallet");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Create EdAn Wallet Account</h2>
        <p>Fill in your details to get started</p>

        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter full name"
            value={formData.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Country</label>
          <select name="country" value={formData.country} onChange={handleChange}>
            {countries.map((c, i) => (
              <option key={i} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <div className="phone-input">
            <span className="phone-code">{formData.phoneCode}</span>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Enter phone number"
              value={formData.phoneNumber}
              onChange={handleChange}
            />
          </div>
        </div>

        <button className="continue-btn" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default Login;
