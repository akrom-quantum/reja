console.log("Web Serverni boshlash");

const express = require("express");
const app = express();
const http = require("http");

// 1: Kirish (Introductory) code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// 2: Session code

// 3: Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4: Routing code
app.get("/hello", function (req, res) {
    // res.end("HELLO WORLD!");
    res.end("<h1>HELLO WORLD!</h1> <h2>Bu bizning birinchi loyihamiz</h2>");
});
app.get("/gift", function (req, res) {
    res.end("<h1>Siz sovg'alar bo'limidasiz</h1>");
});


const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
    console.log(`The server is running on port ${PORT}`);
});
