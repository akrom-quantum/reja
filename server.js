const http = require("http");
const app = require("./app");
// const mongodb = require("mongodb");

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
    console.log(`The server is running on port ${PORT}, http://localhost:${PORT}`);
});

// let db;
// const connectionString =
// "mongodb+srv://abdinabiyevakrom_db_user:tUiHWwg5LONBYFNB@cluster0.nkkmalj.mongodb.net/Reja?authSource=admin&replicaSet=atlas-1x0g5k-shard-0&readPreference=primary&appname=MongoDB%20Compass&ssl=true";

// mongodb.connect(
//     connectionString,
//     {
//         userNewUrlParser: true,
//         useUnifiedTopology: true,
//     },
//     (err, client) => {
//         if (err) console.log("ERROR on connecting to MongoDB:");
//         else {
//             console.log("MongoDB connection succeeded");
//             module.exports = client;

//             const app = require("./app");
//             const server = http.createServer(app);
//             let PORT = 3000;
//             server.listen(PORT, function () {
//                 console.log(
//                     `The server is running on port ${PORT}, http://localhost:${PORT}`
//                 );
//             });
//         }
//     }
// )