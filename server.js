const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookie_parser = require("cookie-parser");

const connect_db = require("./config/db");
const auth_routes = require("./routes/auth.routes");

dotenv.config();
const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true // Replace with your frontend URL
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookie_parser());


app.use("/api/auth", auth_routes);

app.get("/",(req, res)=>{
    res.status(200).json({
        message: "Welcome to the Authentication API"
    });
});

const PORT = process.env.PORT || 5000;

const start_server = async () => {
    await connect_db();
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

start_server();