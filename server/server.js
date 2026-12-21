
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authroute = require("./routes/authroute");
const sessionroute = require("./routes/sessionroute");
const errorMiddleware = require("./middleware/errormiddleware");

const app = express();

app.use(cors({origin: "http://localhost:5173"}));
app.use(express.json());

// Routes
app.use("/api/auth", authroute);
app.use("/api/sessions", sessionroute);

// Error middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server connection failed", error.message);
    }
};

startServer();
