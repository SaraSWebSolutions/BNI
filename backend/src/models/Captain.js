const mongoose = require("mongoose");

const captainSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    mobile: { 
        type: String, 
        required: true 
    }

});
module.exports = mongoose.model("Captain", captainSchema);