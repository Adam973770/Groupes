const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        set : name => name.trim().toUpperCase()
    },
    firstName : {
        type : [String],
        required : true,
        validate : {
            validator : function (v) {
                return v.length > 0 && v.length <= 2;
            }
        },
        set : firstNames => firstNames.map(fn => fn.trim().charAt(0).toUpperCase() + fn.trim().slice(1).toLowerCase())
    },
    student_number : {
        type : Number,
        required : true,
        unique : true
    },
    group: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Group',
        required: false
    }
});

module.exports = studentSchema;

const dbConnection = require('../controllers/db.controller');
const Students = dbConnection.model('Student',studentSchema);

module.exports.model = Students;
