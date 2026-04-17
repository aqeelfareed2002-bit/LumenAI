const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({

    userName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    userMessage: {
        type: String,
        required:true,
    },


}, { timestamps: true });




module.exports = mongoose.model('Contactus', messageSchema);