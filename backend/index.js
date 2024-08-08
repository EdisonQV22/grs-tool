const express = require('express');
const morgan = require('morgan');
const errors = require('http-errors');
const path = require('path');
const cookieParser = require('cookie-parser');
const cors = require('cors');

require('dotenv').config();

const app = express();
const mongoose = require('./database');
const allowedOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:3000';
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors(
    {
        origin: allowedOrigin,
        credentials: true
    
    }
));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// Routes
let route = process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test' ? '' : '/grs';

app.use(route + '/api/v1/projects', require('./routes/project.routes'));
app.use(route + '/api/v1/requirements', require('./routes/requirement.routes'));
app.use(route + '/api/v1/users', require('./routes/user.routes'));
app.use(route + '/api/v1/auth', require('./routes/auth.routes'));
app.use(route + '/api/v1/roles', require('./routes/role.routes'));
app.use(route + '/api/v1/profile', require('./routes/profile.routes'));
app.use(route + '/api/v1/project-roles', require('./routes/projectRole.routes'));
app.use(route + '/api/v1/members', require('./routes/member.routes'));
app.use(route + '/api/v1/invitations', require('./routes/invitation.routes'));
app.use(route + '/api/v1/reports', require('./routes/report.routes'));

app.use((req, res, next) => {
    next(errors.NotFound());
});
app.use((err, req, res, next) => {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};
    res.status(err.status || 500);
    res.json({ error: err.message });
});
mongoose
module.exports = app;