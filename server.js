const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
"mongodb+srv://abdinabiyevakrom_db_user:tUiHWwg5LONBYFNB@cluster0.nkkmalj.mongodb.net/Reja";

mongodb.connect(
    connectionString,
    {
        userNewUrlParser: true,
        useUnifiedTopology: true,
    }, (err, client) => {
        if (err) {
            console.error("Error connecting to MongoDB:", err);
        } else {
            console.log("Connected to MongoDB");
            module.exports = client;
            
            const app = require("./app");
            const server = http.createServer(app);
            let PORT = 3000;
            server.listen(PORT, function () {
                console.log(`The server is running on port ${PORT}, http://localhost:${PORT}`);
            });
        }
    }
);