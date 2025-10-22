<template>
  <div class="report-container">
    <div class="report-header">填报 <i class="el-icon-close" @click="dialogVisible = false"></i></div>
    <el-tabs v-model="activeTab" type="card" class="report-tabs">
      <el-tab-pane label="项目信息" name="info">
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="100px"
          class="project-form"
        >
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="*项目名称" prop="name">
                <el-input v-model="form.name" placeholder="请输入项目名称" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="*项目负责人" prop="leader">
                <el-input v-model="form.leader" placeholder="千小兔" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="*所属科室" prop="department">
                <el-input v-model="form.department" placeholder="千图团队" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="*项目编码" prop="code">
                <el-input v-model="form.code" placeholder="请输入项目编码" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="*项目级别" prop="level">
                <el-select v-model="form.level" placeholder="请选择项目级别">
                  <el-option label="国家级" value="national" />
                  <el-option label="省级" value="provincial" />
                  <el-option label="市级" value="municipal" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="*项目来源" prop="source">
                <el-select v-model="form.source" placeholder="请选择项目来源">
                  <el-option label="自主研发" value="self" />
                  <el-option label="合作开发" value="cooperation" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="*职能科室" prop="office">
                <el-input v-model="form.office" placeholder="请输入职能科室" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="*所属学科" prop="subject">
                <el-select v-model="form.subject" placeholder="请选择所属学科">
                  <el-option label="计算机科学" value="computer" />
                  <el-option label="人工智能" value="ai" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="*项目类型" prop="type">
                <el-select v-model="form.type" placeholder="请选择项目类型">
                  <el-option label="科研" value="research" />
                  <el-option label="开发" value="development" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="*开始时间" prop="startTime">
                <el-date-picker
                  v-model="form.startTime"
                  type="date"
                  placeholder="请选择开始时间"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="*结束时间" prop="endTime">
                <el-date-picker
                  v-model="form.endTime"
                  type="date"
                  placeholder="请选择结束时间"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="*经费" prop="fund">
                <el-input v-model.number="form.fund" placeholder="请输入经费" suffix="万元" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="*手机号" prop="phone">
                <el-input v-model="form.phone" placeholder="请输入手机号码" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="项目简介" prop="intro">
                <el-input
                  v-model="form.intro"
                  type="textarea"
                  rows="4"
                  placeholder="请输入项目简介"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="20">
              <el-form-item label="资料上传" prop="file">
                <el-input disabled placeholder="请上传文件" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-button type="success">上传文件</el-button>
            </el-col>
          </el-row>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="年度预算" name="budget">
        1212121221
      </el-tab-pane>
      <el-tab-pane label="年度任务" name="task">
        546645545456
      </el-tab-pane>
    </el-tabs>
    <div class="form-footer">
      <el-button type="primary">保存</el-button>
      <el-button type="primary" style="margin: 0 10px;">提交申请</el-button>
      <el-button type="danger">取消</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';

const dialogVisible = ref(true);
const activeTab = ref('info');
const formRef = ref(null);

const form = reactive({
  name: '',
  leader: '千小兔',
  department: '千图团队',
  code: '',
  level: '',
  source: '',
  office: '',
  subject: '',
  type: '',
  startTime: '',
  endTime: '',
  fund: '',
  phone: '',
  intro: '',
  file: '',
});

const rules = {
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入项目编码', trigger: 'blur' }],
  level: [{ required: true, message: '请选择项目级别', trigger: 'change' }],
  source: [{ required: true, message: '请选择项目来源', trigger: 'change' }],
  office: [{ required: true, message: '请输入职能科室', trigger: 'blur' }],
  subject: [{ required: true, message: '请选择所属学科', trigger: 'change' }],
  type: [{ required: true, message: '请选择项目类型', trigger: 'change' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
  fund: [{ required: true, message: '请输入经费', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入手机号码', trigger: 'blur' }],
};

const handleSave = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('保存成功');
    }
  });
};

const handleSubmit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('提交申请成功');
      dialogVisible.value = false;
    }
  });
};
</script>

<style scoped>
.report-container {
  border: 1px dashed #409EFF;
  border-radius: 4px;
  padding: 20px;
  margin: 20px;
}
.report-header {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.report-tabs {
  margin-bottom: 20px;
}
:deep(.el-tabs__nav) {
  background-color: #fff !important;
}
:deep(.el-tabs__tab.is-active) {
  color: #409EFF !important;
}
.form-footer {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
}
.project-form {
  margin-bottom: 0;
}
</style>