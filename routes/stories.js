const express = require('express');
const router = express.Router();
const Story = require('../models/Story');

router.post('/create', async (req, res) => {
    const { title, nodes, author } = req.body;
    try {
        const newStory = new Story({ title, nodes, author });
        await newStory.save();
        res.status(201).json(newStory);
    } catch (error) {
        res.status(400).json({ error: 'Error creating story' });
    }
});

router.get('/explore', async (req, res) => {
    try {
        const stories = await Story.find().populate('author', 'username');
        res.json(stories);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching stories' });
    }
});

module.exports = router;