
import { useState, useContext } from "react";
import { UserContext } from "../App";
import { useNavigate } from "react-router-dom";

export const Login = () => {

    let [email, setEmail] = useState("");
    let [password, setPassword] = useState("");

    let { setToken, setUser } = useContext(UserContext);

    let navigate = useNavigate();

    let [errMsg, setErrMsg] = useState("");

    let doLogin = () => {

        let data = { email, password };

        fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Login failed");
            }
            return response.json();
        })
        .then(data => {
            console.log(data);

            setToken(data.token);
            setUser(data.user);

            setErrMsg("");
            navigate("/dashboard");
        })
        .catch(error => {
            console.log("Error:", error);

            setToken("");
            setUser("");
            setErrMsg("Invalid Credentials");
        });
    };

    return (
        <>
            <h1>Login Component</h1>

            {errMsg && <div className="alert alert-danger">{errMsg}</div>}

            <div>Email</div>
            <div>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div>Password</div>
            <div>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <div>
                <input
                    type="button"
                    value="Login"
                    onClick={doLogin}
                />
            </div>
        </>
    );
};
