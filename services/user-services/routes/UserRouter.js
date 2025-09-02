const userControllers=  require("../controller/userController");
const  Router  = require("../../../Router");


const userRouter = new Router();

userRouter.get(userControllers.getUser);
userRouter.post(userControllers.createUser);
userRouter.delete(userControllers.deleteUser);
userRouter.patch(userControllers.updateUser)


module.exports = userRouter;