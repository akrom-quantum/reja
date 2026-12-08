console.log("Web Serverni boshlash");

const express = require("express");
const res = require("express/lib/response");
const app = express();

// MongoDB connect

// 1: Kirish (Introductory) code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// 2: Session code
// 3: Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4: Routing code
app.post("/create-item", (req, res) => {
    // TODO: code with DB here

});

app.get("/", function (req, res) {
    res.render("Reja");
});


// app.get("/", function (req, res) {
//     db.collection("plans")
//     .find()
//     .toArray((err, data) => {
//         if (err) {
//             console.log(err);
//             res.send("Something went wrong");
//         } else {
//             console.log(data);
//             res.render("reja");
//       }
//     });
// });

// app.get('/author', (req, res) => {
//     res.render("author", {user: user});
// });

// const server = http.createServer(app);
// let PORT = 3000;
// server.listen(PORT, function () {
//     console.log(`The server is running on port ${PORT}, http://localhost:${PORT}`);
// });

module.exports = app;