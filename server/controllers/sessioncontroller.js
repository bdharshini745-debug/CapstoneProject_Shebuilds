
const User = require("../models/loginmodel");
const Study = require("../models/sessionmodel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER USER
const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        next(error);
    }
};


// LOGIN USER
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        next(error);
    }
};


// ADD STUDY SESSION
const addSession = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const {
            email,
            subject,
            topic,
            studyDate,
            duration,
            reminderTime
        } = req.body;

        const session = await Study.create({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            email: user.email,
            status: "Pending"
        });

        res.status(201).json({
            message: "Study session added successfully",
            session
        });

    } catch (error) {
        next(error);
    }
};


// VIEW ALL STUDY SESSIONS
const viewSessions = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const sessions = await Study.find({
            email: user.email
        }).sort({ studyDate: 1 });

        res.status(200).json(sessions);

    } catch (error) {
        next(error);
    }
};


// VIEW SINGLE STUDY SESSION
const viewSessionByEmail = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const session = await Study.findOne({
            _id: req.params.id,
            email: user.email
        });

        if (!session) {
            return res.status(404).json({
                message: "Session not found"
            });
        }

        res.status(200).json(session);

    } catch (error) {
        next(error);
    }
};


// UPDATE STUDY SESSION AND STATUS

let updateSession = async (req, res, next) => {
    let id = req.params.id;

    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            return next(error);
        }

        const session = await Study.findOneAndUpdate(
            { _id: id, email: user.email },
            {
                "$set": {
                    subject: req.body.subject,
                    topic: req.body.topic,
                    studyDate: req.body.studyDate,
                    duration: req.body.duration,
                    reminderTime: req.body.reminderTime,
                    status: req.body.status
                }
            },
            { new: true, runValidators: true }
        );

        if (!session) {
            const error = new Error("Study session not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            message: "Study session updated successfully",
            data: session
        });

    } catch (err) {
        const error = new Error(err.message);
        error.statusCode = 400;
        next(error);
    }
};



// DELETE STUDY SESSION
const deleteSession = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const session = await Study.findOneAndDelete({
            _id: req.params.id,
            email: user.email
        });

        if (!session) {
            return res.status(404).json({
                message: "Session not found"
            });
        }

        res.status(200).json({
            message: "Study session deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// EXPORT ALL FUNCTIONS
module.exports = {
    registerUser,
    loginUser,
    addSession,
    viewSessions,
    viewSessionByEmail,
    updateSession,
    deleteSession
};
