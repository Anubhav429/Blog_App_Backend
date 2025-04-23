const Post = require("../model/post")
const Like = require("../model/Like")

exports.LikePost = async(req, res)=>{
    try{
        const{user,post}= req.body;
        const likes = new Like({
            user, post
        })
        const savedLiked = await likes.save();
        // ab database se save ho gyi hai hame ab like ko post me bhi toh add/push krna padega
       const updatedPost = await Post.findByIdAndUpdate(post, {$push:{likes: savedLiked._id}}, {new:true})
       .populate('likes').exec()

       return res.status(200).json({
        success:true,
        message:"Post Liked Successfully",
        data:updatedPost
       })
       

    }
    catch(err)
    {
        return res.status(400).json({
            success:false,
            message:"Error while Like the Post",
            Error:err.message
        })

    }

}