<template>
  <div>
    <div class="top-bar">
      <div class="user-info">
       
          <span class="notification">
            <el-icon :size="22"><User /> </el-icon>千小兔
          </span>
      

        <el-dropdown trigger="click">
          <span class="notification">
            <el-icon :size="22"
              ><Bell /><el-badge
                :badge-style="{
                  backgroundColor: '#f56c6c',
                  borderColor: '#f56c6c',
                  color: '#fff',
                  fontSize: '12px',
                  padding: '2px',
                  margin: '0',
                  paddingLeft: '4px',
                  paddingRight: '4px',
                }"
                :value="5"
                class="notification-badge"
              />
            </el-icon>

            通知
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>通知内容1</el-dropdown-item>
              <el-dropdown-item>通知内容2</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <!-- <el-button type="text" icon="el-icon-switch-button">退出</el-button> -->
         
          <span class="notification">
            <el-icon :size="22"><SwitchButton /> </el-icon> 退出
          </span>
         
      </div>
    </div>
    <el-container class="app-container">
      <!-- 左侧导航栏 -->
      <el-aside width="200px">
        <nav-menu />
      </el-aside>
      <!-- 主内容区 -->
      <el-container>
        <el-header height="60px">
          <div class="header-left">
            <el-menu
              :default-active="activeMenu"
              class="header-menu"
              mode="horizontal"
            >
              <el-menu-item index="1"> <el-icon><HomeFilled /></el-icon> 首页</el-menu-item>
              <el-menu-item index="2"> <el-icon><Folder /></el-icon> 项目管理</el-menu-item>
              <el-menu-item index="3"> <el-icon><Money /></el-icon> 经费管理</el-menu-item>
              <el-menu-item index="4"> <el-icon><DataAnalysis /></el-icon> 综合统计</el-menu-item>
              <el-menu-item index="5"> <el-icon><Star /></el-icon> 绩效考核</el-menu-item>
            </el-menu>
          </div>
        </el-header>
        <el-main style="padding: 0px;">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import NavMenu from "./components/NavMenu.vue";
import { ref } from "vue";
import { HomeFilled, Folder, Money, DataAnalysis, Star } from "@element-plus/icons-vue";
const activeMenu = ref("2"); // 默认激活“项目管理”

</script>

<style scoped>
.app-container {
  height: 100%;
  margin: 0;
  padding: 0;
}
.header-menu {
  border-bottom: none;
}
.header-left {
  /* float: left; */
}
.header-right {
  /* float: right; */
  width: 100%;
  text-align: right;
  gap: 10px;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 5px;
}
.top-bar {
  background-color: #2f5496;
  color: #fff;
  height: 60px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 20px;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}
.notification {
  display: flex;
  align-items: center;
  gap: 5px;
  position: relative;
  color: #fff !important;
  &:hover {
    cursor: pointer;
  }
}
.notification-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  color: #fff;
  size: 12px;
  line-height: none;
}
:deep(.el-badge) {
  --el-badge-font-size: 12px;
}
:deep(.el-button) {
  color: #fff;
}
</style>
