const Tasks = require('../models/tasks.model').model;

const list = async (_, res) => {
  const allTasks = await Tasks.find();
  res.status(200).json(allTasks);
}

const createTask =
  async (req, res, _) => {
    const newTaskData = { ...req.body };    // extract object from body using '...' operator and pattern matching
    try {
      const createdTask = await Tasks.create(newTaskData);
      res.status(200).json(createdTask);
    }
    catch (error) {
      res.status(400).json(error);
    }
  }

const deleteTask =
  async (req, res) => {
    try {
      await Tasks.findByIdAndDelete(req.params.some_task_id);
      console.log(`--> book ${req.params.some_task_id} deleted`);
      res.status(200).end(null);
    }
    catch (error) {
      throw error;
    }
  }

module.exports.list = list;
module.exports.createTask = createTask;
module.exports.deleteTask = deleteTask;