const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/User');

// Register page
router.get('/register', (req, res) => {
  res.render('register');
});

// Register user
router.post('/register', async (req, res) => {
  try {
    const { email, address, password, password_confirm } = req.body;
    
    if (password !== password_confirm) {
      return res.render('register', { message: 'Passwords do not match' });
    }
    
    let user = await User.findOne({ email });
    if (user) {
      return res.render('register', { message: 'Email already registered' });
    }
    
    user = new User({ email, address });
    await user.save();
    
    return res.render('register', { message: 'User registered' });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Login page
router.get('/login', (req, res) => {
  res.render('login');
});

// Login user
router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.render('login', { message: info.message });
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      return res.redirect('/blogs');
    });
  })(req, res, next);
});

// Logout
router.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).send(err.message);
    }
    res.redirect('/login');
  });
});

module.exports = router;
