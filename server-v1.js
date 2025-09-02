process.env.NODE_ENV = "development";

const mysql2 = require("mysql2");
const http = require("http"); //common js
const fs = require("fs");
// const {postHandler , getHandler , deleteHandler , updateHandler} = require("./controller");
const controller = require("./services/user-services/controller/userController");
const userRouter = require("./services/user-services/routes/UserRouter");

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




class App{
    #routes = [];
    
    constructor(){}




    route(path , Router){
        this.#routes.push({
            path ,
            router : Router,
        })
    }

    handleRequest(router){
        switch(req.method){
        case "POST":
            router.postHandler(req, res);
            return;
        case "GET":
            router.getHandler(req, res);
            return;
        case "PATCH":
            router.updateHandler(req ,res);
            return;
        case "DELETE":
            router.deleteHandler(req, res);
            return;

        }
    }
    server(){

        
        server = http.createServer(function (req, res){




            
            
            // if(req.url == "/user") app.handleRequest(userRouter);
            
            // console.log("route not found");
            
            
            // res.writeHead(404 , {"content-type" : "text/html"} )
            // res.write("<h1>:( 404 not found</h1>");
            // res.end();
            
            
            
            // if(process.env.NODE_ENV === "development"){
            //     console.log(`${req.method} ${req.url}`);
            //     // console.log(req);
            // }
            
            
            // const params = {}
            // req.url.replace("/?" , "").split("&").forEach(el=>{
            //     const [name ,value] = el.split("=");
            //     params[name] = value;
            // });
            
            
            
            //////////////////////////////////////
            //// CREATE OPERATION
            
            // if(conn){
                //     conn.query(
                    //         `insert into users(name) values("${params.name}")`,
                    //         (error , results , fields)=>{
                        //             if(error){
                            //                 console.log(error);
                            //             }
                            
                            //             console.log("data inserted successfully")
                            //         }
                            //     )
                            // }
                            
        })
                        
                        
    }

}    

const app = new App();
app.route("/" , controller);
app.route("/users" , controller);







//start server
server.listen(8080 , "localhost" , ()=>{
    console.log(`server staring at http://localhost:8080`);
})