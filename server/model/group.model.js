const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
    group_number : {
        type : Number,
        required : true,
        validate : {
            validator : number => number >= 0 && number <= 6
        }
    },
    students: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',  
      }],    
});

module.exports = groupSchema;

const dbConnection = require('../controllers/db.controller');
const Groups = dbConnection.model('Group',groupSchema);

module.exports.model = Groups;
