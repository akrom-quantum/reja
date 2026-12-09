console.log("Web Serverni boshlash");

const express = require("express");
const res = require("express/lib/response");
const app = express();

// MongoDB connect
const db = require("./server").db();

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
    console.log("User entered /create-item");
    const new_reja = req.body.reja;
    db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
        console.log(data.ops);
        res.json(data.ops[0]);
    });
});

app.get("/", function (req, res) {
    console.log("User entered /");
    db.collection("plans")
        .find()
        .toArray((err, data) => {
            if (err) {
                console.error("Error fetching data from MongoDB:", err);
                res.end("Something went wrong");
            } else {
                res.render("reja", { items: data });
            }
        });
});

// Delete all items
// app.post("/clean-all", (req, res) => {
//     // TODO: delete all documents from DB here
//     res.redirect("/");
// });

module.exports = app;