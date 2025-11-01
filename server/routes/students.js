var express = require('express');
var router = express.Router();

const studentsController = require('../controllers/students.controllers');

router.get('/', studentsController.home);
router.get('/list', studentsController.list);
router.post('/', studentsController.create);
router.get('/:studentId', studentsController.details);
router.delete('/:studentId', studentsController.deleteStudent);
router.put('/:studentId', studentsController.updateSTudent);

module.exports = router;