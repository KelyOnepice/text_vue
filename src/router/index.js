import { createRouter, createWebHistory,createWebHashHistory  } from 'vue-router'

import Text from '../views/text.vue'
import ProjectReport from '../views/ProjectReport.vue'
const router = createRouter({
  // history: createWebHistory(import.meta.env.BASE_URL),
   history: createWebHashHistory(import.meta.env.BASE_URL),  // 替换 createWebHistory
  routes: [
    // {
    //   path: '/',
    //   name: 'Text',
    //   component: Text
    // },
    {
      path: '/',
      name: 'ProjectReport',
      component: ProjectReport,
    },
  ],
})

export default router
