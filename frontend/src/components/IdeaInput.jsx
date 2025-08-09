import { useState } from 'react';
import axios from 'axios';

const IdeaInput = () => {
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt) return;

    await axios.post('BACKENDURL', { prompt, category });
    setPrompt('');
    setCategory('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Enter your idea prompt" />
      <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Enter category" />
      <button type="submit">Generate</button>
    </form>
  );
};

export default IdeaInput;
