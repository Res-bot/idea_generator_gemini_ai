import React from 'react';
import IdeaInput from './components/IdeaInput';
import IdeaList from './components/IdeaList';

const App = () => {
  return (
    <div className="container">
      <h1>AI Idea Generator</h1>
      <IdeaInput />
      <IdeaList />
    </div>
  );
};

export default App;
