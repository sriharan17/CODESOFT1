import React from 'react';
import { useProjects } from '../Context/ProjectContext';

const ProjectList = () => {
  const { projects, deleteProject, toggleComplete } = useProjects();

  const activeProjects = projects.filter(p => !p.completed);
  const completedProjects = projects.filter(p => p.completed);

  return (
    <>
      <div className='projects-section'>
        <h2>📋 Active Projects</h2>
        {activeProjects.length === 0 ? (
          <div className='empty-state'>
            <p>No active projects. Create one to get started!</p>
          </div>
        ) : (
          <ul className='projects-list'>
            {activeProjects.map(project => (
              <li key={project.id} className='project-item'>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <p><strong>Deadline:</strong> {new Date(project.deadline).toLocaleDateString()}</p>
                <div className='project-item-actions'>
                  <button className='btn-complete' onClick={() => toggleComplete(project.id)}>✓ Mark Complete</button>
                  <button className='btn-delete' onClick={() => deleteProject(project.id)}>🗑️ Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className='projects-section'>
        <h2>✅ Completed Projects</h2>
        {completedProjects.length === 0 ? (
          <div className='empty-state'>
            <p>No completed projects yet.</p>
          </div>
        ) : (
          <ul className='projects-list'>
            {completedProjects.map(project => (
              <li key={project.id} className='project-item completed'>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <p><strong>Deadline:</strong> {new Date(project.deadline).toLocaleDateString()}</p>
                <div className='project-item-actions'>
                  <button className='btn-complete' onClick={() => toggleComplete(project.id)}>↩️ Mark Incomplete</button>
                  <button className='btn-delete' onClick={() => deleteProject(project.id)}>🗑️ Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default ProjectList;