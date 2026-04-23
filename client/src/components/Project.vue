<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { projectService } from '../services/ProjectService';
import { TaskStatus, type Task } from '../../../server/src/types/Task';

const props = defineProps<{
  id: string;
  name?: string;
}>();

const tasks = ref<Task[]>([]);
const allowedStatuses = ref<TaskStatus[]>(Object.values(TaskStatus));
const loading = ref(true);
const error = ref<string | null>(null);

const initProjectData = async () => {
  loading.value = true;
  error.value = null;

  try {
    const [taskData] = await Promise.all([
      projectService.fetchTasks(props.id),
    ]);

    tasks.value = taskData;
    // allowedStatuses.value = metaData.taskStatuses;
  } catch (err) {
    error.value = "Could not load project details.";
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const getNextStatus = (currentStatus: TaskStatus): TaskStatus => {
  const index = allowedStatuses.value.indexOf(currentStatus);
  const nextIndex = (index + 1) % allowedStatuses.value.length;
  return allowedStatuses.value[nextIndex] ?? TaskStatus.TODO;
};

const handleStatusClick = async (task: Task) => {
  const nextStatus = getNextStatus(task.status);

  try {
    const updatedTask = await projectService.updateTaskStatus(task.id, nextStatus);

    tasks.value = tasks.value.map(t =>
      t.id === task.id ? { ...t, status: updatedTask.status } : t
    );

  } catch (error) {
    alert("Failed to update status. Please try again.");
  }
};

const newTaskTitle = ref('');
const isCreating = ref(false);

const handleAddTask = async () => {
  if (!newTaskTitle.value.trim()) return;

  isCreating.value = true;
  try {
    const newTask = await projectService.createTask(props.id, newTaskTitle.value);

    tasks.value.push(newTask);

    newTaskTitle.value = '';
  } catch (error) {
    alert("Could not create task. Please try again.");
  } finally {
    isCreating.value = false;
  }
};

watch(() => props.id, initProjectData);

onMounted(initProjectData);
</script>

<template>
  <div class="project-details">
    <RouterLink to="/" class="back-btn">← Back to Projects</RouterLink>

    <div v-if="loading" class="state">Loading project tasks...</div>

    <div v-else-if="error" class="state error">{{ error }}</div>

    <div v-else>
      <h2>Tasks for Project #{{ id }}</h2>

      <div class="add-task-form">
        <input
          v-model="newTaskTitle"
          @keyup.enter="handleAddTask"
          placeholder="What needs to be done?"
          :disabled="isCreating"
        />
        <button @click="handleAddTask" :disabled="isCreating || !newTaskTitle">
          {{ isCreating ? 'Adding...' : 'Add Task' }}
        </button>
      </div>

      <div class="project-view">
        <ul class="task-list">
          <li v-for="task in tasks" :key="task.id" class="task-item">
            <span>{{ task.title }}</span>

            <button
              @click="handleStatusClick(task)"
              :class="['status-badge', task.status]"
              title="Click to change status"
            >
              {{ task.status.replace('_', ' ') }}
            </button>
          </li>
        </ul>
      </div>

      <p v-if="tasks.length === 0">No tasks found for this project.</p>
    </div>
  </div>
</template>

<style scoped>
.project-details { padding: 20px; }
.back-btn { color: #42b883; text-decoration: none; font-weight: bold; }

.task-list { list-style: none; padding: 0; margin-top: 20px; }
.task-item {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background: #fff;
  border: 1px solid #eee;
  margin-bottom: 8px;
  border-radius: 6px;
}

.status-badge {
  font-size: 0.7rem;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: bold;
  text-transform: uppercase;
  cursor: pointer;
  border: none;
  transition: opacity 0.2s, transform 0.1s;

}

.status-badge:hover {
  opacity: 0.8;
}

.status-badge:active {
  transform: scale(0.95);
}

.todo { background: #eee; color: #666; }
.in_progress { background: #e3f2fd; color: #1976d2; }
.done { background: #e8f5e9; color: #2e7d32; }

.error { color: red; }

.add-task-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  padding: 15px;
  background: #f0fdf4;
  border-radius: 8px;
}

input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 8px 16px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background-color: #a8d5c2;
  cursor: not-allowed;
}
</style>
