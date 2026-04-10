import React, { useState } from 'react';
import { useProjects } from '../Context/ProjectContext';

const ProjectForm = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const { addProject } = useProjects();

  const handleSubmit = (e) => {
    e.preventDefault();
    addProject({ name, description, deadline });
    setName('');
    setDescription('');
    setDeadline('');
  };

  return (
    <div className='project-form-container'>
      <h2>➕ Add New Project</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          required
        />
        <button type="submit">Add Project</button>
      </form>
    </div>
  );
};

export default ProjectForm;