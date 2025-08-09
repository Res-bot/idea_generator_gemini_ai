import { useEffect, useState } from 'react';
import axios from 'axios';

const IdeaList = () => {
  const [ideas, setIdeas] = useState([]);

  useEffect(() => {
    axios.get('BACKENDURL').then(res => {
      setIdeas(res.data);
    });
  }, []);

  return (
    <div>
      <h2>Generated Ideas</h2>
      {ideas.map((idea) => (
        <div key={idea._id}>
          <strong>Prompt:</strong> {idea.prompt} <br />
          <strong>Response:</strong> {idea.aiResponse} <br />
          <strong>Category:</strong> {idea.category} <hr />
        </div>
      ))}
    </div>
  );
};

export default IdeaList;
