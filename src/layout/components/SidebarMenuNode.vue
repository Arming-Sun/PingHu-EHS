<template>
  <el-submenu v-if="hasNestedMenu" :index="menuIndex">
    <template slot="title">
      <i :class="route.meta.icon || 'el-icon-menu'"></i>
      <span>{{ route.meta.title }}</span>
    </template>
    <sidebar-menu-node
      v-for="child in visibleChildren"
      :key="resolveNodeKey(child)"
      :route="child"
      :base-path="fullPath"
    />
  </el-submenu>
  <el-menu-item v-else :index="menuIndex">
    <i :class="route.meta.icon || 'el-icon-menu'"></i>
    <span slot="title">{{ route.meta.title }}</span>
  </el-menu-item>
</template>

<script>
/**
 * 侧栏递归菜单节点（支持三级、四级及更深层级）
 */
export default {
  name: "SidebarMenuNode",
  props: {
    /** 当前路由节点 */
    route: {
      type: Object,
      required: true
    },
    /** 父级完整路径 */
    basePath: {
      type: String,
      required: true
    }
  },
  computed: {
    fullPath() {
      return `${this.basePath}/${this.route.path}`.replace(/\/+/g, "/");
    },
    menuIndex() {
      if (this.route.redirect && typeof this.route.redirect === "string") {
        return this.route.redirect;
      }
      return this.fullPath;
    },
    visibleChildren() {
      if (!this.route.children) {
        return [];
      }
      return this.route.children.filter(child => !this.isHidden(child));
    },
    hasNestedMenu() {
      return this.visibleChildren.length > 0;
    }
  },
  methods: {
    /**
     * 判断路由是否在菜单中隐藏
     * @param {Object} routeItem - 路由项
     */
    isHidden(routeItem) {
      return routeItem.meta && routeItem.meta.hidden;
    },
    /**
     * 生成菜单节点 key
     * @param {Object} child - 子路由
     */
    resolveNodeKey(child) {
      return `${this.fullPath}/${child.path}`;
    }
  }
};
</script>
