/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ProjectContext = createContext();

export const useProjects = () => useContext(ProjectContext);

export const ProjectProvider = ({ children }) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (user) {
      const storedProjects = localStorage.getItem(`projects_${user.username}`);
      if (storedProjects) {
        setProjects(JSON.parse(storedProjects)); // eslint-disable-line react-hooks/set-state-in-effect
      }
    }
  }, [user]);

  const addProject = (project) => {
    const newProjects = [...projects, { ...project, id: Date.now(), completed: false }];
    setProjects(newProjects);
    localStorage.setItem(`projects_${user.username}`, JSON.stringify(newProjects));
  };

  const updateProject = (id, updatedProject) => {
    const newProjects = projects.map(p => p.id === id ? { ...p, ...updatedProject } : p);
    setProjects(newProjects);
    localStorage.setItem(`projects_${user.username}`, JSON.stringify(newProjects));
  };

  const deleteProject = (id) => {
    const newProjects = projects.filter(p => p.id !== id);
    setProjects(newProjects);
    localStorage.setItem(`projects_${user.username}`, JSON.stringify(newProjects));
  };

  const toggleComplete = (id) => {
    const newProjects = projects.map(p => p.id === id ? { ...p, completed: !p.completed } : p);
    setProjects(newProjects);
    localStorage.setItem(`projects_${user.username}`, JSON.stringify(newProjects));
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, updateProject, deleteProject, toggleComplete }}>
      {children}
    </ProjectContext.Provider>
  );
};