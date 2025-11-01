var express = require('express');
var router = express.Router();

const groupsController = require('../controllers/groups.controllers');

router.get('/', groupsController.home);
router.post('/create', groupsController.newGroup);
router.get('/students/withNoGroup', groupsController.showGroupsStudentsWIthNoGroup);
router.get('/:groupNumber/students', groupsController.showGroups);
router.put('/:studentId/remove', groupsController.removeStudentGroups);
router.put('/:studentId/assign', groupsController.assignToANewGroup);

module.exports = router;