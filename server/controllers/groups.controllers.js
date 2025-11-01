const sendFile = require('./util').sendFile;

const Students = require('../model/student.model').model;
const Groups = require('../model/group.model').model;

const home = (req,res) => sendFile(req, res, 'groups.html');

const showGroups = async(req, res) => {
    const groupNumber = req.params.groupNumber;
    try{
        const group = await Groups.findOne({group_number : groupNumber}).populate('students');
        if (group){
            res.status(203).json(group.students);
        }
        else {
            console.log('il est ou le groupe');
            res.status(404).json();
        }
    }
    catch(error){
        console.log(`probléme affichage groups : ${error}`);
        res.status(400).json(error.errmsg);
    }
}

const removeStudentGroups = async (req, res) => {
    const studentId =req.params.studentId;
    try {
        const student = await Students.findById(studentId);
        if (!student){
            return res.status(404).json({error : `C'est qui cette étudiant`});
        } 
        const group = await Groups.findById(student.group);
        if (group){
            group.students = group.students.filter(id => id.toString() !== studentId);
            await group.save();
        }
        const newGroup = await Groups.findOne({group_number : 0});
        newGroup.students.push(studentId);
        await newGroup.save();
        student.group = newGroup._id;
        await student.save();
        res.status(201).json(student);
    }
    catch(error){
        console.log(`j'arrive pas a enlever l'etudiant`);
        res.status(400).json(error.errmsg);
    }
}

const showGroupsStudentsWIthNoGroup= async (req, res) => {
    try{
        const students = await Students.find({group: null});
        res.status(200).json(students);
    }
    catch (error){
        console.log(`j'arrive pas a afficher les étudiant qui ont pas de groupe`);
        res.status(400).json(error.errmsg);
    }
}

const newGroup = async (req, res) => {
    const {group_number} = req.body;
    //const group_number = req.body;
    try {
        const newGroup = await Groups.create({group_number, students : []});
        res.status(201).json();
    }
    catch (error){
        res.status(400).json();
    }
}

const assignToANewGroup = async(req, res) => {
    const {studentId} = req.params;
    const {group_number} = req.body;
    console.log("Données reçues :", {
        studentId: req.params.studentId,
        group_number: req.body.group_number
    });
    try {
        const student = await Students.findById(studentId);
        if (!student) {
            console.log("cet étudiant n'existe pas");
            res.status(404).json();
        }
        const group = await Groups.findOne({students: studentId});
        if (!group) {
            console.log("cet étudiant n'est dans aucun groupe");
            res.status(404).json();
        }
        if(group){
            group.students = group.students.filter(id => id.toString() !== studentId);
            await group.save();
        }
        let newGroup = await Groups.findOne({group_number});
        if (!newGroup) {
            newGroup = await Groups.create({group_number, students : []});
        }
        student.group = newGroup._id;
        await student.save();
        newGroup.students.push(studentId);
        await newGroup.save();
        res.status(200).json();
    }
    catch (error){
        console.log("erreur dans l'assignation du nouveau groupe");
        res.status(400).json();
    }
}


module.exports.home = home;
module.exports.showGroups = showGroups;
module.exports.removeStudentGroups = removeStudentGroups;
module.exports.showGroupsStudentsWIthNoGroup = showGroupsStudentsWIthNoGroup;
module.exports.newGroup = newGroup;
module.exports.assignToANewGroup = assignToANewGroup;