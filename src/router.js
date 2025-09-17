import { createRouter, createWebHistory } from 'vue-router';
import Home from './pages/Home.vue';
import FormPage from './pages/FormPage.vue';
import ApiPage from './pages/ApiPage.vue';
import AboutPage from './pages/AboutPage.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/form', component: FormPage },
  { path: '/api', component: ApiPage },
  { path: '/about', component: AboutPage},
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
