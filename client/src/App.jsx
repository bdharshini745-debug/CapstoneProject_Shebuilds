
import { useState, createContext, useContext } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import {
    BrowserRouter,
    Link,
    Route,
    Routes,
    Navigate
} from "react-router-dom";

import { Login } from "./components/loginComponent";
import { Registration } from "./components/registerComponent";
import { Dashboard } from "./components/dashboardComponent";
import { AddSession } from "./components/addsessionComponent";

export const UserContext = createContext();


// PROTECTED ROUTE
export const ProtectedRoute = ({ children }) => {

    let { token } = useContext(UserContext);

    return token ? children : <Navigate to="/login" />;
};


function App() {

    let [token, setToken] = useState("");
    let [user, setUser] = useState("");

    return (
        <>
            <BrowserRouter>

                <UserContext.Provider value={{ token, setToken, user, setUser }}>

                    {/* HEADER */}
                    <header className="bg-primary text-white p-3">
                        <h1>Smart Study Planner</h1>

                        <div className="d-flex">

                            {!token && (
                                <>
                                    <Link to="/login" className="nav-link text-white m-2">
                                        Login
                                    </Link>

                                    <Link to="/register" className="nav-link text-white m-2">
                                        Register
                                    </Link>
                                </>
                            )}

                        </div>
                    </header>


                    {/* NAVIGATION */}
                    {token && (
    <nav className="d-flex align-items-center">
        <Link to="/dashboard" className="nav-link text-white">
            Dashboard
        </Link>

        <Link to="/addsession" className="nav-link text-white">
            Add Session
        </Link>

        <button
            className="logout-btn ms-auto"
            onClick={() => {
                setToken("");
                setUser("");
            }}
        >
            Logout
        </button>
    </nav>
)}



                    {/* ROUTES */}
                    <Routes>

                        <Route
                            path="/"
                            element={<Navigate to="/login" />}
                        />

                        <Route
                            path="/login"
                            element={
                                token ? <Navigate to="/dashboard" /> : <Login />
                            }
                        />

                        <Route
                            path="/register"
                            element={<Registration />}
                        />

                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/addsession"
                            element={
                                <ProtectedRoute>
                                    <AddSession />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="*"
                            element={<Navigate to="/login" />}
                        />

                    </Routes>

                </UserContext.Provider>

            </BrowserRouter>
        </>
    );
}

export default App;
