
import { useEffect, useState, useContext } from "react";
import { UserContext } from "../App";

export const Dashboard = () => {
    let { token, user } = useContext(UserContext);
    let [slist, setSlist] = useState([]);
    let [msg, setMsg] = useState("");

    let today = new Date().toLocaleDateString("en-CA");

    // VIEW SESSIONS
    let viewSessions = () => {
        fetch("http://localhost:3000/api/sessions", {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => {
            if (!res.ok) throw new Error("Unable to load sessions");
            return res.json();
        })
        .then(data => {
            if (Array.isArray(data)) setSlist(data);
            else setMsg(data.message);
        })
        .catch(error => setMsg(error.message));
    };

    useEffect(() => {
        if (token) viewSessions();
    }, [token]);

    // REMINDER STATUS
    let getReminder = (s) => {
        if (s.status === "Completed") return "Completed";

        let date = new Date(s.studyDate);
        let [h, m] = (s.reminderTime || "00:00").split(":");
        date.setHours(Number(h), Number(m), 0, 0);

        let diff = date.getTime() - new Date().getTime();

        if (diff < 0) return "Overdue";
        if (diff <= 15 * 60 * 1000) return "Due Now";
        return "Upcoming";
    };

    // REMINDER BADGE
    let reminderBadge = (s) => {
        let status = getReminder(s);
        let color = {
            Upcoming: "bg-info",
            "Due Now": "bg-warning text-dark",
            Overdue: "bg-danger",
            Completed: "bg-success"
        };

        return <span className={`badge ${color[status]}`}>{status}</span>;
    };

    // SESSION FILTERS
    let todaySessions = slist.filter(s =>
        new Date(s.studyDate).toLocaleDateString("en-CA") === today
    );

    // CORRECT OVERDUE FILTER
    let overdueSessions = slist.filter(s =>
        s.status === "Pending" && getReminder(s) === "Overdue"
    );

    let completed = todaySessions.filter(s => s.status === "Completed").length;
    let pending = todaySessions.filter(s => s.status === "Pending").length;

    let progress = todaySessions.length
        ? Math.round(completed / todaySessions.length * 100)
        : 0;

    // EDIT SESSION
    let changeEditState = (id) => {
        setSlist(slist.map(s =>
            s._id === id ? { ...s, editable: !s.editable } : s
        ));
    };

    let saveChanges = (id, field, value) => {
        setSlist(slist.map(s =>
            s._id === id ? { ...s, [field]: value } : s
        ));
    };

    // UPDATE SESSION
    let updateSession = async (id, status) => {
        let s = slist.find(item => item._id === id);

        let session = {
            subject: s.subject,
            topic: s.topic,
            studyDate: s.studyDate,
            duration: Number(s.duration),
            reminderTime: s.reminderTime,
            status: status || s.status
        };

        try {
            let response = await fetch(`http://localhost:3000/api/sessions/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(session)
            });

            let data = await response.json();
            setMsg(data.message);

            if (response.ok) {
                setSlist(slist.map(item =>
                    item._id === id
                        ? { ...item, ...session, editable: false }
                        : item
                ));
            }
        } catch (error) {
            setMsg(error.message);
        }
    };

    // DELETE SESSION
    let deleteSession = async (id) => {
        try {
            let response = await fetch(`http://localhost:3000/api/sessions/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });

            let data = await response.json();
            setMsg(data.message);

            if (response.ok) {
                setSlist(slist.filter(s => s._id !== id));
            }
        } catch (error) {
            setMsg(error.message);
        }
    };

    return (
        <>
            {/* DASHBOARD SUMMARY */}
            <section className="p-3 m-2 bg-warning">
                <h2>Smart Study Planner Dashboard</h2>
                <h5>Welcome {user?.name}</h5>
                <div>{msg}</div>
                <hr />

                <h4>Daily Progress Summary</h4>
                <p>Total Sessions: {todaySessions.length}</p>
                <p>Completed: {completed}</p>
                <p>Pending: {pending}</p>
                <p>Overdue: {overdueSessions.length}</p>

                <h5>Today's Progress: {progress}%</h5>
                <div className="progress">
                    <div className="progress-bar bg-success"
                        style={{ width: progress + "%" }}>
                        {progress}%
                    </div>
                </div>
            </section>

            {/* TODAY'S SESSIONS */}
            <section className="p-2 m-2 bg-warning">
                <h3>Today's Study Sessions</h3>
            </section>

            <div className="table-responsive">
                <table className="table table-warning table-striped table-bordered">
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Topic</th>
                            <th>Study Date</th>
                            <th>Duration</th>
                            <th>Reminder</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {todaySessions.map(s => (
                            <tr key={s._id}>
                                <td>{s.subject}</td>
                                <td>{s.topic}</td>
                                <td>{new Date(s.studyDate).toLocaleDateString()}</td>
                                <td>{s.duration} minutes</td>
                                <td>{reminderBadge(s)}</td>
                                <td>{s.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {!todaySessions.length &&
                <p className="m-3 text-center">No study sessions scheduled for today.</p>
            }

            {/* ALL SESSIONS */}
            <section className="p-2 m-2 bg-warning">
                <h3>All Study Sessions</h3>
            </section>

            <div className="table-responsive">
                <table className="table table-bordered table-striped study-table">
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Topic</th>
                            <th>Study Date</th>
                            <th>Duration</th>
                            <th>Reminder Time</th>
                            <th>Reminder Status</th>
                            <th>Status</th>
                            <th className="action-column">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {slist.map(s => (
                            <tr key={s._id}>
                                <td>
                                    {s.editable
                                        ? <input value={s.subject}
                                            onChange={e => saveChanges(s._id, "subject", e.target.value)} />
                                        : s.subject}
                                </td>
                                <td>
                                    {s.editable
                                        ? <input value={s.topic}
                                            onChange={e => saveChanges(s._id, "topic", e.target.value)} />
                                        : s.topic}
                                </td>
                                <td>
                                    {s.editable
                                        ? <input type="date" value={s.studyDate?.split("T")[0]}
                                            onChange={e => saveChanges(s._id, "studyDate", e.target.value)} />
                                        : new Date(s.studyDate).toLocaleDateString()}
                                </td>
                                <td>
                                    {s.editable
                                        ? <input type="number" value={s.duration}
                                            onChange={e => saveChanges(s._id, "duration", e.target.value)} />
                                        : s.duration + " minutes"}
                                </td>
                                <td>
                                    {s.editable
                                        ? <input type="time" value={s.reminderTime}
                                            onChange={e => saveChanges(s._id, "reminderTime", e.target.value)} />
                                        : s.reminderTime}
                                </td>
                                <td>{reminderBadge(s)}</td>
                                <td>
                                    <span className={`badge ${s.status === "Completed" ? "bg-success" : "bg-warning text-dark"}`}>
                                        {s.status}
                                    </span>
                                </td>
                                <td className="action-column">
                                    {s.status === "Pending" ? (
                                        <div className="action-buttons">
                                            <button className="btn btn-primary btn-sm"
                                                onClick={() => s.editable
                                                    ? updateSession(s._id)
                                                    : changeEditState(s._id)}>
                                                {s.editable ? "Save" : "Edit"}
                                            </button>
                                            <button className="btn btn-success btn-sm"
                                                onClick={() => updateSession(s._id, "Completed")}>
                                                Complete
                                            </button>
                                            <button className="btn btn-danger btn-sm"
                                                onClick={() => deleteSession(s._id)}>
                                                Delete
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="text-success fw-bold">Finished</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {!slist.length &&
                <p className="m-3 text-center">No study sessions available.</p>
            }

            {/* OVERDUE SESSIONS */}
            <section className="p-2 m-2 bg-danger text-white">
                <h3>Overdue Sessions ({overdueSessions.length})</h3>
            </section>

            <div className="table-responsive">
                <table className="table table-danger table-striped table-bordered">
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Topic</th>
                            <th>Study Date</th>
                            <th>Duration</th>
                            <th>Reminder</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {overdueSessions.map(s => (
                            <tr key={s._id}>
                                <td>{s.subject}</td>
                                <td>{s.topic}</td>
                                <td>{new Date(s.studyDate).toLocaleDateString()}</td>
                                <td>{s.duration} minutes</td>
                                <td>{reminderBadge(s)}</td>
                                <td>{s.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {!overdueSessions.length &&
                <p className="m-3 text-center">No overdue sessions.</p>
            }
        </>
    );
};
