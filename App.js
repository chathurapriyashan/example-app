const http = require("http");

class App {
    #routes = [];
    server = undefined;
    name = undefined;
    static instance = undefined;

    constructor() {
        this.#server();
        this.#listen();
    }

    route(path, Router) {
        this.#routes.push({
            path,
            router: Router,
        });
    }

    #handleRequest(router) {
        switch (req.method) {
            case "POST":
                router.postHandler(req, res);
                return;
            case "GET":
                router.getHandler(req, res);
                return;
            case "PATCH":
                router.updateHandler(req, res);
                return;
            case "DELETE":
                router.deleteHandler(req, res);
                return;

        }
    }

    static getInstance(){
        if(!App.instance){
            App.instance = new App();
        }
        return App.instance;
    }


    #server() {
        this.server = http.createServer((req, res) => {
            this.#routes.forEach(route => {
                if (req.url == route.path) this.#handleRequest(route.router);
            });
        });
    }

    #listen() {
        //start server
        this.server.listen(8080, "localhost", () => {
            console.log(`server staring at http://localhost:8080`);
        });
    }

}
module.exports = App;
