import { useState } from "react";

function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = () => {
if (email && password) {
alert("Login Successful ✅");
} else {
alert("Please enter Email and Password");
}
};

return (
<div
style={{
maxWidth: "400px",
margin: "50px auto",
padding: "20px",
border: "1px solid #ddd",
borderRadius: "10px",
textAlign: "center",
}}
> <h1>🔐 Login</h1>

```
  <input
    type="email"
    placeholder="Enter Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    style={{
      width: "100%",
      padding: "10px",
      marginBottom: "10px",
    }}
  />

  <input
    type="password"
    placeholder="Enter Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    style={{
      width: "100%",
      padding: "10px",
      marginBottom: "10px",
    }}
  />

  <button
    onClick={handleLogin}
    style={{
      background: "#2563eb",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    Login
  </button>
</div>
```

);
}

export default Login;
