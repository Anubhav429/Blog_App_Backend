const express = require("express")

const routes = express.Router()

// const {likecontroller} = require("../controller/likecontroller")
// const {commentcontroller} = require("../controller/commentcontroller")
const {createPost, getAllpost} = require("../controller/postcontroller")
const{LikePost} = require("../controller/likecontroller")
const {CommentPost}= require("../controller/commentcontroller")
routes.post("/createPost", createPost);
routes.get("/getAllpost", getAllpost);
routes.post("/LikePost", LikePost)
routes.post("/CommentPost", CommentPost)

module.exports = routes