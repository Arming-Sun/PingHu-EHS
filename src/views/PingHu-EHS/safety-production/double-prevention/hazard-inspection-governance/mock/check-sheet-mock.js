const BASE = [
  {
    sheetCode: "JCB-2026-0001",
    sheetName: "1号仓库日常安全检查表",
    sheetType: "日常检查",
    applyRiskType: "部位场所",
    createType: "自动生成",
    itemCount: 12,
    status: "已生效",
    version: 3,
    creator: "张三",
    relatedRiskPoints: "FXD009,FXD010"
  },
  {
    sheetCode: "JCB-2026-0002",
    sheetName: "配电间电气专项检查表",
    sheetType: "专项检查",
    applyRiskType: "设备设施",
    createType: "手动创建",
    itemCount: 18,
    status: "已生效",
    version: 1,
    creator: "李四",
    relatedRiskPoints: "FXD012"
  },
  {
    sheetCode: "JCB-2026-0003",
    sheetName: "液氨装卸站应急检查表",
    sheetType: "专项检查",
    applyRiskType: "作业活动",
    createType: "自动生成",
    itemCount: 15,
    status: "待审核",
    version: 2,
    creator: "王五",
    relatedRiskPoints: "FXD020"
  },
  {
    sheetCode: "JCB-2026-0004",
    sheetName: "消防设施设备检查表",
    sheetType: "季节性检查",
    applyRiskType: "通用",
    createType: "手动创建",
    itemCount: 22,
    status: "草稿",
    version: 1,
    creator: "赵六",
    relatedRiskPoints: ""
  }
];

export const CHECK_SHEET_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "日常检查", value: "日常检查" },
  { label: "专项检查", value: "专项检查" },
  { label: "季节性检查", value: "季节性检查" },
  { label: "复工检查", value: "复工检查" },
  { label: "自定义", value: "自定义" }
];

export const MOCK_CHECK_SHEET_LIST = (function build() {
  const list = [];
  for (let i = 0; i < 20; i++) {
    const src = BASE[i % BASE.length];
    list.push({
      id: String(i + 1),
      ...src,
      sheetCode: `JCB-2026-${String(i + 1).padStart(4, "0")}`,
      createTime: "2026-05-01 10:00:00",
      updateTime: "2026-05-15 14:30:00"
    });
  }
  return list;
})();
