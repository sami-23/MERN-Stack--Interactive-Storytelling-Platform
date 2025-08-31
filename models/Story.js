const mongoose = require('mongoose');

const StorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    nodes: [{
        nodeText: String,
        choices: [{ optionText: String, nextNodeId: mongoose.Schema.Types.ObjectId }]
    }],
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    created_at: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Story', StorySchema);