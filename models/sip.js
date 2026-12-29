const mongoose = require('mongoose')

//Embedded schema
const commentSchema = new mongoose.Schema({
    text : {
        type: String,
        required: true
    },
    author : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    addedAt : {
        type: Date
        }
},{timestamps: true})


const sipSchema = new mongoose.Schema({
    drinkName : {
        type: String,
        required: true
    },
    cafeName : {
        type: String,
        required: true
    },
    rating : {
        type: Number,
        required: true,
        min: 1,
        max: 5

    },
    price : {
        type: Number,
        min: 0
    },
    note : {
        type: String,
        required: true
    },
    image : {
        type: String
        //default: '/'
    },
    createdAt : { 
        type: Date
    },
    owner : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true 
    },
    wishlistedBy : [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    comments : [commentSchema]
    
},{timestamps: true})

const Sip = mongoose.model('Sip', sipSchema)

module.exports = Sip