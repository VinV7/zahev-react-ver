// =-= Main Imports =-= //
import express from 'express';
import session from 'express-session';

// =-= Middleware Imports =-= // 
import cookieParser from 'cookie-parser';

// =-= Server Setup =-= //
const app = express();
const PORT =  process.env.PORT || 5000;

// =-= Middlewares =-= //
app.use(cookieParser());
app.use(express.json());
app.use(session)

// =-= Server Start =-= // 
app.listen(PORT, () => {
    console.log(`Server Running on | http://localhost:${PORT}`)
})