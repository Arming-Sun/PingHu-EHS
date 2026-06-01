<template>
  <el-container class="app-wrapper">
    <el-aside width="200px" class="sidebar-container">
      <el-menu
        :default-active="$route.path"
        class="el-menu-vertical"
        background-color="#304156"
        text-color="#fff"
        active-text-color="#409EFF"
        router
        unique-opened
      >
        <template v-for="route in routes">
          <!-- 单层路由 -->
          <el-menu-item
            v-if="isSimpleRoute(route) && !isHidden(route)"
            :key="route.path + '/index'"
            :index="route.path"
          >
            <i :class="route.children[0].meta.icon || 'el-icon-menu'"></i>
            <span slot="title">{{ route.children[0].meta.title }}</span>
          </el-menu-item>

          <!-- 多层路由（含分组菜单） -->
          <el-submenu
            v-else-if="hasVisibleChildren(route)"
            :key="route.path"
            :index="route.path"
          >
            <template slot="title">
              <i :class="route.meta.icon || 'el-icon-menu'"></i>
              <span>{{ route.meta.title }}</span>
            </template>
            <template
              v-if="route.meta.menuGroups && route.meta.menuGroups.length"
            >
              <!-- 分组子菜单（如课程管理、考试管理） -->
              <el-submenu
                v-for="group in route.meta.menuGroups"
                :key="route.path + '-group-' + group.title"
                :index="route.path + '-group-' + group.title"
              >
                <template slot="title">
                  <i :class="group.icon || 'el-icon-menu'"></i>
                  <span>{{ group.title }}</span>
                </template>
                <el-menu-item
                  v-for="child in getGroupChildren(route, group.paths)"
                  :key="route.path + '/' + child.path"
                  :index="child.redirect || route.path + '/' + child.path"
                >
                  <i :class="child.meta.icon || 'el-icon-menu'"></i>
                  <span slot="title">{{ child.meta.title }}</span>
                </el-menu-item>
              </el-submenu>
              <!-- 非分组直接子菜单 -->
              <el-menu-item
                v-for="child in getDirectChildren(route)"
                :key="route.path + '/' + child.path"
                :index="child.redirect || route.path + '/' + child.path"
              >
                <i :class="child.meta.icon || 'el-icon-menu'"></i>
                <span slot="title">{{ child.meta.title }}</span>
              </el-menu-item>
            </template>
            <template v-else>
              <sidebar-menu-node
                v-for="child in getVisibleChildren(route)"
                :key="route.path + '/' + child.path"
                :route="child"
                :base-path="route.path"
              />
            </template>
          </el-submenu>
        </template>
      </el-menu>
    </el-aside>
    <el-container class="main-container">
      <el-header height="50px" class="header">
        <div class="header-left">
          <span class="header-title">思倍云</span>
        </div>
        <div class="header-right">
          <el-dropdown>
            <span class="el-dropdown-link">
              管理员<i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item @click.native="handleUserInfo"
                >个人信息</el-dropdown-item
              >
              <el-dropdown-item @click.native="handleLogout"
                >退出登录</el-dropdown-item
              >
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import SidebarMenuNode from "./components/SidebarMenuNode.vue";

export default {
  name: "Layout",
  components: {
    SidebarMenuNode
  },
  computed: {
    routes() {
      return this.$router.options.routes.filter(
        route => route.meta && !route.meta.hidden
      );
    }
  },
  methods: {
    // 判断是否为单层路由
    isSimpleRoute(route) {
      return route.children && route.children.length === 1 && !route.meta;
    },
    // 判断路由是否隐藏
    isHidden(route) {
      return (
        route.meta?.hidden ||
        (route.children && route.children[0]?.meta?.hidden)
      );
    },
    // 判断是否有可见的子路由
    hasVisibleChildren(route) {
      if (!route.children || route.children.length === 0) {
        return false;
      }
      return route.children.some(child => !this.isHidden(child));
    },
    // 获取可见的子路由
    getVisibleChildren(route) {
      if (!route.children) {
        return [];
      }
      return route.children.filter(child => !this.isHidden(child));
    },
    /**
     * 获取分组内的子路由（用于课程管理、考试管理等三级菜单）
     * @param {Object} route - 父级路由
     * @param {Array} paths - 分组包含的 path 列表
     */
    getGroupChildren(route, paths) {
      if (!route.children || !paths || !paths.length) {
        return [];
      }
      return route.children.filter(
        child =>
          !this.isHidden(child) &&
          paths.includes(child.path) &&
          !child.path.includes("/")
      );
    },
    /**
     * 获取非分组直接子路由（不属于任何 menuGroup 的菜单项）
     */
    getDirectChildren(route) {
      if (!route.children || !route.meta.menuGroups) {
        return [];
      }
      const groupPaths = route.meta.menuGroups.reduce(
        (acc, g) => acc.concat(g.paths || []),
        []
      );
      return route.children.filter(
        child =>
          !this.isHidden(child) &&
          !groupPaths.includes(child.path) &&
          !child.meta?.hidden
      );
    },
    /**
     * 处理个人信息点击
     */
    handleUserInfo() {
      this.$message.info("个人信息功能待开发");
    },
    /**
     * 处理退出登录
     */
    handleLogout() {
      // 跳转到智慧化工管理门户页面
      this.$router.push("/system-portal");
    }
  }
};
</script>

<style lang="scss" scoped>
.app-wrapper {
  height: 100vh;
  display: flex;

  .sidebar-container {
    background-color: #304156;
    height: 100%;
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    overflow-y: auto;

    .el-menu {
      border-right: none;
      height: 100%;
    }
  }

  .main-container {
    flex: 1;
    margin-left: 200px;
    display: flex;
    flex-direction: column;
    min-height: 100vh;

    .header {
      background-color: #fff;
      box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 15px;
      height: 50px;
      position: fixed;
      top: 0;
      right: 0;
      left: 200px;
      z-index: 1000;

      .header-left {
        .header-title {
          font-size: 18px;
          color: #333;
        }
      }

      .header-right {
        .el-dropdown-link {
          cursor: pointer;
          color: #333;

          &:hover {
            color: #409eff;
          }
        }
      }
    }

    .el-main {
      padding: 60px 10px 10px;
      background-color: #f0f2f5;
      flex: 1;
      overflow-y: auto;
    }
  }
}

// 菜单样式优化
.el-menu-vertical {
  .el-submenu__title {
    &:hover {
      background-color: #263445 !important;
    }
  }

  .el-menu-item {
    &:hover,
    &.is-active {
      background-color: #263445 !important;
    }
  }
}
</style>
