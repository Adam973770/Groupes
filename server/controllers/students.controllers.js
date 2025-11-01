const sendFile = require('./util').sendFile;

const Students = require('../model/student.model').model;
const Groups = require('../model/group.model').model;

const home = (req,res) => sendFile(req, res, 'students.html');

const list = async (_, res) => {
    const allStudents = await Students.find();
    res.status(200).json(allStudents);
}

const create = async (req, res) => {
    const { name, firstName, student_number } = req.body;
    try {
        let aucunGroup = await Groups.findOne({group_number : 0});
        if (!aucunGroup){
            aucunGroup = await Groups.create({group_number : 0, students : []});
        }
        const newStudent = await Students.create({name, firstName, student_number, group : aucunGroup._id});
        aucunGroup.students.push(newStudent._id);
        await aucunGroup.save();
        res.status(201).json(newStudent);
    }
    catch (error){
        console.log(error);
        res.status(400).json(error.errmsg);
    }
}

const details = async (req,res) => {
    const student = await Students.findById(req.params.studentId);
    res.status(200).json(student);
}

const deleteStudent = async (req, res) => {
    const studentId = req.params.studentId;
    await Students.findByIdAndRemove(req.params.studentId);
    res.status(202).json(null);
}

const updateSTudent = async (req, res) => {
    const studentId = req.params.studentId;
    const {name,firstName,student_number } = req.body;
    try {
        const updated = await Students.findByIdAndUpdate(
            studentId,
            {name, firstName, student_number},
            {new : true }
        );
        if (!updated) {
            return res.status(404).json();
        }
        res.status(200).json(updated);
    }
    catch(error){
        console.log("Erreur mise à jour");
        res.status(400).json(error);
    }
}

module.exports.home = home;
module.exports.list = list;
module.exports.create = create;
module.exports.details = details;
module.exports.deleteStudent = deleteStudent;
module.exports.updateSTudent = updateSTudent;