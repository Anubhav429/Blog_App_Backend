const Post = require("../model/post")
const Comment = require("../model/commentmodel")

exports.CommentPost = async(req, res)=>{
    // debugger;
    try{
        const {user, body, post} = req.body;
        // const comments = new Comment({
        //     body,user, post
        // })
        // comment create ho gya haoi ab ise hmkopost me dalna hai ya puh krnahai
        // const CommentPost = await comments.save()
        const comments = await Comment.create({user, body, post});

        const updatedPost = await Post.findByIdAndUpdate(post, {$push:{Comment:comments._id}}, {new:true})
        .populate("Comments").exec()
        return res.status(200).json({
            success:true,
            message:"Comment write Successfully",
            data:updatedPost
        })

    }
    catch(err)
    {
        return res.status(400).json({
            success:false,
            message:"Error while Comment the Post",
            Error:err.message
        })

    }

}