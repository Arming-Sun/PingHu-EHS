import { MOCK_CHECK_SHEET_LIST } from "../../mock/check-sheet-mock";

/** 巡检点类型（表单，不含「全部」） */
export const POINT_TYPE_FORM_OPTIONS = [
  { label: "设备设施", value: "设备设施" },
  { label: "部位场所", value: "部位场所" },
  { label: "作业活动", value: "作业活动" },
  { label: "其他", value: "其他" }
];

/** 所属单位 */
export const ORG_OPTIONS = [
  { label: "万筑集团", value: "万筑集团" },
  { label: "平湖分公司", value: "平湖分公司" }
];

/** 排查频次 */
export const INSPECT_FREQUENCY_OPTIONS = [
  { label: "每日", value: "每日" },
  { label: "每周", value: "每周" },
  { label: "每月", value: "每月" },
  { label: "每季度", value: "每季度" },
  { label: "不定期", value: "不定期" }
];

/** 状态 */
export const POINT_STATUS_OPTIONS = [
  { label: "启用", value: "启用" },
  { label: "停用", value: "停用" }
];

/** 可选关联风险点 */
export const RELATED_RISK_OPTIONS = [
  { label: "FXD009 - 1号仓库叉车作业区", value: "FXD009" },
  { label: "FXD012 - 总配电房", value: "FXD012" },
  { label: "FXD020 - 液氨装卸站", value: "FXD020" }
];

/** 所属区域级联（园区-建筑-楼层-区域） */
export const AREA_TREE_OPTIONS = [
  {
    value: "park",
    label: "园区",
    children: [
      {
        value: "north-gate",
        label: "北门",
        children: [
          { value: "gate-area", label: "岗亭至主干道", leafLabel: "园区-北门" }
        ]
      },
      {
        value: "logistics",
        label: "物流园区",
        children: [
          {
            value: "warehouse-a",
            label: "A库",
            children: [
              {
                value: "floor-1",
                label: "1层",
                children: [
                  {
                    value: "zone-1",
                    label: "作业区",
                    leafLabel: "物流园区-A库-1层"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        value: "rd-center",
        label: "研发中心",
        children: [
          {
            value: "lab",
            label: "实验室",
            children: [
              {
                value: "floor-3",
                label: "3楼",
                children: [
                  {
                    value: "hood",
                    label: "通风柜区",
                    leafLabel: "研发中心-实验室"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

/** 可关联检查表（已生效） */
export const CHECK_SHEET_SELECT_OPTIONS = MOCK_CHECK_SHEET_LIST.filter(
  item => item.status === "已生效"
).map(item => ({
  value: item.sheetCode,
  label: `${item.sheetName}（${item.sheetCode}）`,
  sheetCode: item.sheetCode,
  sheetName: item.sheetName,
  sheetType: item.sheetType
}));
