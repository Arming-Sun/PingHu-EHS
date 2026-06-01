import themes from "@/style/theme.json";
const obj = themes["portal"];
// html添加主题
for (const key in obj) {
  document.documentElement.style.setProperty(key, obj[key]);
}
