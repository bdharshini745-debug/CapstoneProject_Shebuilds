
import { useState } from "react";

export const Registration = () => {

    let [name, setName] = useState("");
    let [email, setEmail] = useState("");
    let [password, setPassword] = useState("");
    let [message, setMessage] = useState("");

    let registerUser = () => {

        fetch("http://localhost:3000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        })
        .then(res => res.json())
        .then(data => {
            setMessage(data.message);

            if (data.message === "User registered successfully") {
                setName("");
                setEmail("");
                setPassword("");
            }
        })
        .catch(error => {
            setMessage(error.message);
        });
    };

    return (
        <>
            <h1>Smart Study Planner Registration</h1>

            <div>Name</div>
            <div>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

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
                    value="Register"
                    onClick={registerUser}
                />
            </div>

            <p>{message}</p>
        </>
    );
};
