import React, { useState } from "react";
import style from "./login.module.css";
import loginService from "../../Api_Services/Login";
function Login() {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });
  // const [pass, setpass] = useState("")
  // console.log(pass)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };
  // console.log(input.email)
  // loginService(input);
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(input);

    if (!email) {
      alert("no data");

      //https://chapa.co/careers
      try {
      } catch (error) {}
    }
  };
  return (
    <div className={style.login}>
      <div className={style.innerLogin}>
        <h1>Login to your account</h1>
        <form onSubmit={handleSubmit} className={style.innerLogin_form}>
          <input
            type="email"
            name="email"
            value={input.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            type="password"
            placeholder="Password"
            onChange={handleChange}
            name="password"
            value={input.password}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
