import React from "react";
import './Registration.css';

function Registration() {
  return (
    <div class="register-container">
  <h2>Register</h2>
  <input type="text" placeholder="Full Name" />
  <input type="email" placeholder="Email" />
  <input type="password" placeholder="Password" />
  <input type="password" placeholder="Confirm Password" />
  <button>Sign Up</button>
    </div>
  );
}

export default Registration;