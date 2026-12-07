const express = require('express');
const path = require('path');
const User = require('./Schema/record');
const bcrypt = require('bcryptjs');
const router = express.Router();
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    }
});


// ==================================
// PAGE ROUTES
// ==================================

router.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, "login.html"));
});

router.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, "signup.html"));
});


router.get('/levels', (req, res) => {
    res.sendFile(path.join(__dirname, "levelwise.html"));
});

router.get('/level-1', (req, res) => {
    res.sendFile(path.join(__dirname, "level1.html"));
});

router.get('/level-2', (req, res) => {
    res.sendFile(path.join(__dirname, "level2.html"));
});

router.get('/level-3', (req, res) => {
    res.sendFile(path.join(__dirname, "level3.html"));
});

router.get('/level-4', (req, res) => {
    res.sendFile(path.join(__dirname, "level4.html"));
});

router.get('/level-4ext', (req, res) => {
    res.sendFile(path.join(__dirname, "level4ext.html"));
});

router.get('/level-5', (req, res) => {
    res.sendFile(path.join(__dirname, "level5.html"));
});

router.get('/settings', (req, res) => {
    res.sendFile(path.join(__dirname, "settings.html"));
});


// ==================================
// ACCOUNT PAGE
// ==================================

router.get('/account', async (req, res) => {

    if (!req.session.userId) {
        return res.redirect('/login');
    }

    try {

        const user = await User.findById(req.session.userId)
            .select('-password');

        if (!user) {
            return req.session.destroy(() => {
                res.redirect('/login');
            });
        }

        res.sendFile(path.join(__dirname, "account.html"));

    } catch (err) {

        console.log(err);
        res.status(500).send("Server error");

    }

});
router.post('/logout', (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            success: true
        });

    });

});

// ==================================
// ACCOUNT INFORMATION API
// ==================================


router.get('/api/account', async (req, res) => {

    if (!req.session.userId) {
        return res.status(401).json({
            message: "Please login first."
        });
    }

    try {

        const user = await User.findById(req.session.userId)
            .select('-password -resetCodeHash -resetCodeExpires -resetCodeVerified');

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.json(user);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server error."
        });

    }

});

router.post('/api/progress', async (req, res) => {

    if (!req.session.userId) {
        return res.status(401).json({
            message: "Please login first."
        });
    }

    try {

        const level = Number(req.body.highestUnlocked);

        if (!Number.isInteger(level) || level < 1 || level > 5) {
            return res.status(400).json({
                message: "Invalid level."
            });
        }

        const user = await User.findByIdAndUpdate(
            req.session.userId,
            {
                $max: {
                    highestUnlocked: level
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.json({
            success: true,
            highestUnlocked: user.highestUnlocked
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Progress update failed."
        });

    }

});

// RESET PROGRESS

router.post('/api/reset-progress', async (req, res) => {

    if (!req.session.userId) {
        return res.status(401).json({
            message: "Please login first."
        });
    }

    try {

        const user = await User.findByIdAndUpdate(
            req.session.userId,
            {
                $set: {
                    highestUnlocked: 1
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.json({
            success: true,
            message: "Progress reset successfully.",
            highestUnlocked: user.highestUnlocked
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Progress reset failed."
        });

    }

});

router.post('/api/delete-account', async (req, res) => {

    if (!req.session.userId) {
        return res.status(403).json({
            message: "Please login first."
        });
    }

    try {

        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                message: "Password is required."
            });
        }

        const user = await User.findById(req.session.userId);

        if (!user) {
            return res.status(404).json({
                message: "Account not found."
            });
        }

        // Verify password

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Incorrect password."
            });
        }

        // Delete user from MongoDB

        await User.findByIdAndDelete(user._id);

        // Destroy session

        req.session.destroy((err) => {

            res.clearCookie('connect.sid', {
                path: '/'
            });

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Account deleted. Session cleanup failed."
                });
            }

            res.json({
                success: true,
                message: "Account deleted successfully."
            });

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Account deletion failed."
        });

    }

});


// ==================================
// SIGNUP
// ==================================

router.post('/signup', async (req, res) => {

    try {

        const {
            firstname,
            lastname,
            username,
            email,
            phone,
            password
        } = req.body;

        const existingUser = await User.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'Username or email already exists.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstname: firstname,
            lastname: lastname,
            username: username,
            email: email,
            phone: phone,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "User created successfully!"
        });

    } catch (err) {

        console.error("SIGNUP ERROR:", err);

        res.status(500).json({
            message: err.message
        });

    }

});


// ==================================
// LOGIN
// ==================================

router.post('/login', async (req, res) => {

    try {

        const { username, password } = req.body;

        const existingUser = await User.findOne({
            $or: [
                { username: username },
                { email: username }
            ]
        });

        if (!existingUser) {
            return res.status(401).json({
                message: "Invalid username/email or password."
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid username/email or password."
            });
        }

        req.session.regenerate((err) => {

            if (err) {
                return res.status(500).json({
                    message: "Session creation failed."
                });
            }

            req.session.userId = existingUser._id.toString();
            req.session.username = existingUser.username;

            req.session.save((err) => {

                if (err) {
                    return res.status(500).json({
                        message: "Session save failed."
                    });
                }

                res.status(200).json({
                    message: "Login successful!"
                });

            });

        });

    } catch (err) {

        console.error("LOGIN ERROR:", err);

        res.status(500).json({
            message: "Something went wrong."
        });

    }

});


// ==================================
// AUTH STATUS
// ==================================

router.get('/auth-status', (req, res) => {

    if (req.session.userId) {
        return res.json({
            loggedIn: true,
            username: req.session.username
        });
    }

    res.json({
        loggedIn: false
    });

});


// ==================================
// LOGOUT
// ==================================

router.post('/logout', (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.status(500).json({
                message: "Logout failed."
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            message: "Logged out successfully!"
        });

    });

});


module.exports = router;
