import { createRouter, createWebHistory } from '@ionic/vue-router';
import EstimacionPage from '../views/EstimacionPage.vue';

const routes = [
  {
    path: '/',
    redirect: '/estimacion',
  },
  {
    path: '/estimacion',
    name: 'Estimacion',
    component: EstimacionPage,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;