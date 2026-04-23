import Project from '@/components/Project.vue'
import ProjectsList from '@/components/ProjectsList.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ProjectsList,
    },
    {
      path: '/projects/:id',
      name: 'project-details',
      component: Project,
      props: true,
    },
  ],
})

export default router
