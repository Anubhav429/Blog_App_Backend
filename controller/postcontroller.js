
const Post = require("../model/post")
exports.createPost = async(req, res)=>{
    try{
        const{title, body} = req.body;
        // for crating post we can directly use create methode
        // or ya fhr mai object bna kr savw kr duy db me

        // ceating a document
        // const post = new Post({
        //     title, body  
        // })
        // const savepost = await post.save();

        //  or
        const savepost = await Post.create({title, body})

        return res.status(200).json({
            success:true,
            message:"Post created Successfully",
            data:savepost
        })
        
    }
    catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"Error While  Creating post",
            Error:err.message
        })

    }
}

exports.getAllpost = async(req, res)=>{
    try{
        const post = await Post.find()
        .populate("likes").populate("Comments").exec();
        return res.status(200).json({
            success:true,
            message:"All Post Fetch Successfully",
            data:post
        })

    }
    catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"Error While getting post",
            Error:err.message
        })

    }
}