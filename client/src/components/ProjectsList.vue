<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { projectService } from '../services/ProjectService';
import type { Project } from '../types/Project';

const projects = ref<Project[]>([]);
const loading = ref<boolean>(true);
const error = ref<string | null>(null);
const newProjectName = ref('');
const isCreating = ref(false);

const loadData = async (): Promise<void> => {
  loading.value = true;
  error.value = null;

  try {
    console.log()
    const data = await projectService.fetchAll();
    projects.value = data;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An unknown error occurred';
  } finally {
    loading.value = false;
  }


};

const handleCreateProject = async () => {
  if (!newProjectName.value.trim()) return;

  isCreating.value = true;
  try {
    const newProject = await projectService.createProject(newProjectName.value);

    projects.value.push(newProject);
    newProjectName.value = '';
  } catch (error) {
    alert("Error creating project.");
  } finally {
    isCreating.value = false;
  }
};

onMounted(loadData);
</script>

<template>
  <div class="container">
    <div class="create-project-box">
      <input
        v-model="newProjectName"
        placeholder="Enter new project name..."
        @keyup.enter="handleCreateProject"
        :disabled="isCreating"
      />
      <button
        @click="handleCreateProject"
        :disabled="isCreating || !newProjectName"
      >
        {{ isCreating ? 'Creating...' : 'New Project' }}
      </button>
    </div>

    <h2>Project List</h2>

    <div v-if="loading">Loading...</div>

    <div v-else-if="error" class="error-msg">
      {{ error }}
    </div>

    <ul v-else>
      <li v-for="project in projects" :key="project.id">
        <RouterLink
          :to="{ name: 'project-details', params: { id: project.id } }"
          class="project-link"
        >
          {{ project.name }}
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.error-msg { color: red; }
.badge {
  font-size: 0.7rem;
  background: #eee;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 10px;
}

.create-project-box {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  padding: 20px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
}

input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

button:disabled {
  background-color: #94a3b8;
}

.project-list {
  list-style: none;
  padding: 0;
}

.project-list li {
  margin-bottom: 10px;
}

.project-list a {
  text-decoration: none;
  color: #2c3e50;
  font-size: 1.1rem;
  padding: 10px;
  display: block;
  border: 1px solid #eee;
  border-radius: 6px;
  transition: 0.2s;
}

.project-list a:hover {
  border-color: #42b883;
  background: #f0fdf4;
}
</style>
