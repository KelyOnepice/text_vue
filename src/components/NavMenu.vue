<template>
  <el-menu
    default-active="project-report"
    class="nav-menu"
    mode="vertical"
    background-color="#304156"
    text-color="#bfcbd9"
    active-text-color="#409EFF"
  >
    <el-menu-item index="project-application">
      <el-icon><folder-opened /></el-icon>
      <span>内部项目申报</span>
    </el-menu-item>
    <el-sub-menu index="project-approval">
      <template #title>
        <el-icon><document /></el-icon>
        <span>项目立项</span>
      </template>
      <el-menu-item index="project-report">项目填报</el-menu-item>
      <el-menu-item index="project-management">项目管理</el-menu-item>
    </el-sub-menu>
    <el-menu-item index="project-change">
      <el-icon><edit /></el-icon>
      <span>项目变更</span>
    </el-menu-item>
    <el-menu-item index="project-research">
      <el-icon><data-analysis /></el-icon>
      <span>项目在研</span>
    </el-menu-item>
    <el-menu-item index="project-conclusion">
      <el-icon><folder-remove /></el-icon>
      <span>项目结项</span>
    </el-menu-item>
  </el-menu>
</template>

<script setup>
import {
  FolderOpened,
  Document,
  Edit,
  DataAnalysis,
  FolderRemove,
} from '@element-plus/icons-vue';
</script>

<style scoped>
.nav-menu {
  border-right: none;
  height: 100vh;
  box-sizing: border-box;
}
:deep(.el-menu) {
  border-right: none;
}
</style>