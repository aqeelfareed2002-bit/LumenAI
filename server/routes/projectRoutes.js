const express = require('express');
const router = express.Router();
const {
    createProject,
    getProjects,
    deleteProject,
    updateProject
} = require('../controllers/projectController');

const upload = require('../midleware/upload');

router.post('/create', upload.single('image'), createProject);
router.get('/all', getProjects);
router.delete('/:id', deleteProject);
router.put('/update/:id', upload.single('image'), updateProject);

module.exports = router;