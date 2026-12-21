
import { useState, useContext } from "react";
import { UserContext } from "../App";

export const AddSession = () => {

    let { token } = useContext(UserContext);

    let [subject, setSubject] = useState("");
    let [topic, setTopic] = useState("");
    let [studyDate, setStudyDate] = useState("");
    let [duration, setDuration] = useState("");
    let [reminderTime, setReminderTime] = useState("");
    let [msg, setMsg] = useState("");

    // GET TODAY'S DATE
    let getToday = () => {
        let today = new Date();

        let year = today.getFullYear();
        let month = String(today.getMonth() + 1).padStart(2, "0");
        let day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    // ADD SESSION
    let addSession = async () => {

        // CHECK EMPTY FIELDS
        if (!subject.trim() || !topic.trim() || !studyDate || !duration || !reminderTime) {
            alert("Please fill all fields");
            return;
        }

        // CHECK VALID DATE FORMAT
        if (!/^\d{4}-\d{2}-\d{2}$/.test(studyDate)) {
            alert("Please enter a valid date");
            return;
        }

        // CHECK WHETHER THE DATE EXISTS
        let [year, month, day] = studyDate.split("-").map(Number);

        let selectedDate = new Date(year, month - 1, day);

        if (
            selectedDate.getFullYear() !== year ||
            selectedDate.getMonth() !== month - 1 ||
            selectedDate.getDate() !== day
        ) {
            alert("Please enter a valid date");
            return;
        }

        // PREVENT PREVIOUS DATES
        if (studyDate < getToday()) {
            alert("Previous dates are not allowed. Please select today or a future date.");
            return;
        }

        // CHECK DURATION
        if (Number(duration) <= 0 || !Number.isFinite(Number(duration))) {
            alert("Duration must be greater than 0");
            return;
        }

        let jsonSession = {
            subject,
            topic,
            studyDate,
            duration: Number(duration),
            reminderTime
        };

        try {

            let response = await fetch("http://localhost:3000/api/sessions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(jsonSession)
            });

            let data = await response.json();
            setMsg(data.message);

            if (response.ok) {
                setSubject("");
                setTopic("");
                setStudyDate("");
                setDuration("");
                setReminderTime("");
            }

        } catch (error) {
            setMsg(error.message);
        }
    };

    return (
        <>
            <section className="p-3 m-2 bg-warning">

                <h3>Add Study Session</h3>

                <div>{msg}</div>

                <div>Subject</div>
                <div>
                    <input
                        type="text"
                        value={subject}
                        onChange={e => setSubject(e.target.value)}
                    />
                </div>

                <div>Topic</div>
                <div>
                    <input
                        type="text"
                        value={topic}
                        onChange={e => setTopic(e.target.value)}
                    />
                </div>

                <div>Study Date</div>
                <div>
                    <input
                        type="date"
                        min={getToday()}
                        value={studyDate}
                        onChange={e => setStudyDate(e.target.value)}
                    />
                </div>

                <div>Duration (minutes)</div>
                <div>
                    <input
                        type="number"
                        min="1"
                        value={duration}
                        onChange={e => setDuration(e.target.value)}
                    />
                </div>

                <div>Reminder Time</div>
                <div>
                    <input
                        type="time"
                        value={reminderTime}
                        onChange={e => setReminderTime(e.target.value)}
                    />
                </div>

                <div className="mt-2">
                    <input
                        type="button"
                        value="Add Session"
                        onClick={addSession}
                    />
                </div>

            </section>
        </>
    );
};
