import home from '../components/one/home.vue'
import start from '../components/one/start.vue'
import chat from '../components/one/chat.vue'
import own from '../components/one/own.vue'
import post from '../components/one/post.vue'
import ownjob from '../components/one/own/ownJob.vue'
import teach from '../components/one/job/teach.vue'
import run from '../components/one/job/run.vue'
import replace from '../components/one/job/replace.vue'
import layout from '@/components/one/job/layout.vue'
import { createRouter, createWebHistory } from 'vue-router'
import room from '../components/one/room.vue'

const routes = [
 {
    path: '/',
    redirect: '/start'  // 默认重定向到 start
  },
  {
    path: '/home',
    name: 'home',
    component: home
  },
  {
    path:'/start',
    name:'start',
    component: start
  },
  {
    path:'/chat',
    name:'chat',
    component:chat
  },
  {
    path:'/own',
    name:'own',
    component:own
  },
  {
    path:'/post',
    name:'post',
    component:post
  },
  {
    path:'/ownjob',
    name:'ownjob',
    component:ownjob
    
  },
  {
    path:'/teach',
    name:'teach',
    component:teach
  },
  {
    path:'/run',
    name:'run',
    component:run
  },
  {
    path:'/replace',
    name:'/replace',
    component:replace
  },
  {
    path:'/layout',
    name:'layout',
    component:layout
  },
  {
    path:'/room',
    name:'room',
    component:room
  }
]
const router = createRouter({
  history: createWebHistory(),
  routes
})

router
.onError((error) => {
  console
.log('路由错误:', error)
})

export default router