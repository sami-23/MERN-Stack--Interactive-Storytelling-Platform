import React, { useEffect, useState } from 'react';
import axios from 'axios';

function StoryExplorer() {
    const [stories, setStories] = useState([]);

    useEffect(() => {
        const fetchStories = async () => {
            try {
                const response = await axios.get('/api/stories/explore');
                setStories(response.data);
            } catch (error) {
                console.error('Error fetching stories:', error);
            }
        };

        fetchStories();
    }, []);

    return (
        <div>
            <h2>Explore Stories</h2>
            <ul>
                {stories.map(story => (
                    <li key={story._id}>
                        <h3>{story.title}</h3>
                        <p>by {story.author.username}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default StoryExplorer;