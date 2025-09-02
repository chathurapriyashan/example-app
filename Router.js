class Router {
    getHandler = undefined;
    postHandler = undefined;
    deleteHandler = undefined;
    updateHandler = undefined;


    constructor() { }

    get(func) {
        this.getHandler = func;
    }
    patch(func) {
        this.getHandler = func;
    }
    post(func) {
        this.getHandler = func;
    }
    delete(func) {
        this.getHandler = func;
    }
}

module.exports = Router;
