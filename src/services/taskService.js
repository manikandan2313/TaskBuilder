import axios from 'axios';

const API_BASE_URL = '/api/tasks';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  // Get all tasks
  getAllTasks: async () => {
    try {
      const response = await api.get('');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch tasks: ${error.message}`);
    }
  },

  // Create a new task
  createTask: async (taskData) => {
    try {
      const response = await api.post('', taskData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create task: ${error.message}`);
    }
  },

  // Update a task
  updateTask: async (id, taskData) => {
    try {
      const response = await api.put(`/${id}`, taskData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update task: ${error.message}`);
    }
  },

  // Delete a task (soft delete)
  deleteTask: async (id) => {
    try {
      await api.delete(`/${id}`);
    } catch (error) {
      throw new Error(`Failed to delete task: ${error.message}`);
    }
  },

  // Get task activities
  getTaskActivities: async () => {
    try {
      const response = await api.get('/activities');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch activities: ${error.message}`);
    }
  },
};
