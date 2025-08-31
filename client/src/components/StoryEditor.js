import React, { useState } from 'react';
import axios from 'axios';

function StoryEditor() {
    const [title, setTitle] = useState('');
    const [nodes, setNodes] = useState([{ nodeText: '', choices: [{ optionText: '', nextNodeId: null }] }]);

    const handleAddNode = () => {
        setNodes([...nodes, { nodeText: '', choices: [{ optionText: '', nextNodeId: null }] }]);
    };

    const handleNodeChange = (index, field, value) => {
        const newNodes = [...nodes];
        newNodes[index][field] = value;
        setNodes(newNodes);
    };

    const handleCreateStory = async () => {
        try {
            const author = 'author_id_placeholder'; // Replace with actual author id
            await axios.post('/api/stories/create', { title, nodes, author });
        } catch (error) {
            console.error('Error creating story:', error);
        }
    };

    return (
        <div>
            <h2>Create a New Story</h2>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Story Title" />
            {nodes.map((node, index) => (
                <div key={index}>
                    <textarea
                        value={node.nodeText}
                        onChange={e => handleNodeChange(index, 'nodeText', e.target.value)}
                        placeholder="Node text"
                    />
                    {node.choices.map((choice, cIndex) => (
                        <input
                            key={cIndex}
                            type="text"
                            value={choice.optionText}
                            onChange={e => handleNodeChange(index, 'choices', e.target.value)}
                            placeholder="Choice text"
                        />
                    ))}
                </div>
            ))}
            <button onClick={handleAddNode}>Add Node</button>
            <button onClick={handleCreateStory}>Create Story</button>
        </div>
    );
}

export default StoryEditor;