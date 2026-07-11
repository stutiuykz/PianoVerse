const mongoose = require("mongoose");
const SongSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title:{
        type:String,
        required:true
    },
    notes:[
        {
            note:String,
            delay:Number
        }
    ],
    createdAt:{
        type:Date,
        default:Date.now
    }
});
module.exports=mongoose.model("Song",SongSchema);