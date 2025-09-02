process.env.NODE_ENV = "development";

const mysql2 = require("mysql2");
const fs = require("fs");
// const {postHandler , getHandler , deleteHandler , updateHandler} = require("./controller");
const controller = require("./services/user-services/controller/userController");
const userRouter = require("./services/user-services/routes/UserRouter");
const  App  = require("./App");

// import http from "http" // es6


const indexPage = fs.readFileSync("./index.html" , {
    encoding:"utf-8",
})

const conn = mysql2.createConnection({
    host:"localhost",
    user:"root",
    database :'test'
})

conn.connect((error)=>{
    try{

        if(error) {
            console.log(error);
            throw error
        };
        
        console.log("db connection is successful"); 
        
        
        // conn.query(
        //     "create table users(name varchar(50) , id int primary key auto_increment)",
        //     (err , results , fields)=>{
        //         if(err){
        //             console.log(error);
        //             throw err;
        //         }
                
        //         console.log({
        //             results,
        //             fields
        //         });
        //         console.log(fields);
        //     }
            
        // );
    }catch(error){
        console.log("error with db connection");
    }
});




const app = App.getInstance();


app.route("/" , controller);
app.route("/users" , controller);








