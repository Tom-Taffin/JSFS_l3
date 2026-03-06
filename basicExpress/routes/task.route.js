var express = require('express');
var router = express.Router();

const taskController = require('../controllers/task.controller');

router.get('/', taskController.list );
router.post('/', taskController.createTask );
router.delete('/:some_task_id', taskController.deleteTask );

module.exports = router;