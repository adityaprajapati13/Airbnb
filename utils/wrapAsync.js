// Try catch ko likha na ka sahi tarika hai wrapAsync
module.exports =(fn)=>{
    return (req,res,next)=>{
        fn(req,res,next).catch(next);
    }
}