exports.createUser = (req, res)=>{
        req.on('data' , chunk=>{
            console.log('chuck revieed');
            console.log(chunk.toString());
        })

        res.on("end" , ()=>{
            console.log('data incoming closed');
        } )
}

exports.getUser = (req, res)=>{
    console.log(req.url);
    res.end();

}

exports.updateUser = (req, res)=>{

}
exports.deleteUser = (req, res)=>{

}
    