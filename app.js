console.log("Web Serverni boshlash");

const express = require("express");
const res = require("express/lib/response");
const app = express();

// MongoDB connect
const db = require("./server").db();
const mongodb = require("mongodb");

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

app.post("/delete-item", (req, res) => {
    const id = req.body.id;
    console.log(id);
    db.collection("plans").deleteOne({_id: new mongodb.ObjectId(id)}, function(err, data) {
        res.json({state: "success"});
    }
    );
});

app.post("/edit-item", (req, res) => {
    const data = req.body
    console.log(data);
    db.collection("plans").findOneAndUpdate({_id: new mongodb.ObjectId(data.id)}, {$set: {reja: data.new_input}}, 
    function (err, data) {
        res.json({ state: "success"});
    });
    // res.end("done"); 
})

// Delete all items
app.post("/delete-all", (req, res) => {
    if (req.body.delete_all) {
        db.collection("plans").deleteMany({}, function (err) { // {} = match everything
            if (err) return res.status(500).json({ state: "xatolik yuz berdi." });
            res.json({ state: "hamma rejalar öchirildi." });
        });
    } else {
        res.status(400).json({ state: "noto'g'ri so'rov." }); // otherwise the request hangs forever
    }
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

module.exports = app;