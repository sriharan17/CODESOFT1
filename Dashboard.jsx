import React from 'react';
import { useAuth } from '../Context/AuthContext';
import { useProjects } from '../Context/ProjectContext';
import ProjectList from './ProjectList';
import ProjectForm from './ProjectForm';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { projects } = useProjects();

  return (
    <div className='dashboard-container'>
      <div className='dashboard-content'>
        <div className='dashboard-header'>
          <h1>Welcome, {user.username}!</h1>
          <button onClick={logout}>Logout</button>
        </div>
        <ProjectForm />
        <ProjectList projects={projects} />
      </div>
    </div>
  );
};

export default Dashboard;