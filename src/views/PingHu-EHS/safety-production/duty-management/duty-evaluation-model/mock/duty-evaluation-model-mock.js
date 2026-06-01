/** 评估角色列表 */
export const MOCK_EVAL_ROLES = [
  {
    id: 1,
    name: "安全管理人员",
    dimensionScores: [85, 78, 82, 75, 88],
    objects: [
      { id: 101, name: "王建国", dept: "安全生产部", selectedCount: 1 },
      { id: 102, name: "李秀英", dept: "设备管理部", selectedCount: 1 },
      { id: 103, name: "陈伟", dept: "工程技术部", selectedCount: 1 }
    ],
    indicators: [
      {
        dimension: "法律合规",
        totalScore: 100,
        defaultValue: 60,
        items: [
          {
            standard: "资格证书定期复审",
            method: "动态评估",
            indicator: "已过期证书数",
            rule: ">0",
            score: -10
          },
          {
            standard: "持相关证件情况",
            method: "动态评估",
            indicator: "持证证书数",
            rule: ">0",
            score: 20
          },
          {
            standard: "定期开展风险识别工作",
            method: "动态评估",
            indicator: "超期未更新风险数",
            rule: "<=0",
            score: 10
          },
          {
            standard: "定期开展风险识别工作",
            method: "人工评估",
            indicator: "测试",
            rule: "自定义",
            score: 10
          }
        ]
      },
      {
        dimension: "应急管理",
        totalScore: 100,
        defaultValue: 60,
        items: [
          {
            standard: "应急预案演练完成率",
            method: "动态评估",
            indicator: "演练完成率",
            rule: ">=90%",
            score: 15
          },
          {
            standard: "应急物资检查",
            method: "人工评估",
            indicator: "物资完好率",
            rule: "自定义",
            score: 10
          }
        ]
      },
      {
        dimension: "培训提升",
        totalScore: 100,
        defaultValue: 60,
        items: [
          {
            standard: "年度培训计划完成",
            method: "动态评估",
            indicator: "培训完成率",
            rule: ">=95%",
            score: 20
          }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "生产操作人员",
    dimensionScores: [72, 80, 68, 85, 70],
    objects: [
      { id: 201, name: "赵强", dept: "生产车间A", selectedCount: 1 },
      { id: 202, name: "刘芳", dept: "生产车间B", selectedCount: 1 }
    ],
    indicators: [
      {
        dimension: "风险管控",
        totalScore: 100,
        defaultValue: 60,
        items: [
          {
            standard: "作业票合规率",
            method: "动态评估",
            indicator: "不合规作业票数",
            rule: "=0",
            score: 20
          },
          {
            standard: "隐患排查整改",
            method: "动态评估",
            indicator: "超期未整改数",
            rule: "<=0",
            score: 15
          }
        ]
      },
      {
        dimension: "技术应用",
        totalScore: 100,
        defaultValue: 60,
        items: [
          {
            standard: "设备点检执行",
            method: "动态评估",
            indicator: "点检完成率",
            rule: ">=98%",
            score: 15
          }
        ]
      }
    ]
  }
];

/** 雷达图维度名称 */
export const EVAL_DIMENSION_NAMES = [
  "法律合规",
  "应急管理",
  "培训提升",
  "技术应用",
  "风险管控"
];

/**
 * 将指标配置展平为表格行
 * @param {Array} indicators - 维度指标配置
 */
export function flattenIndicatorRows(indicators) {
  const rows = [];
  (indicators || []).forEach(dim => {
    const itemCount = dim.items.length;
    dim.items.forEach((item, index) => {
      rows.push({
        dimension: dim.dimension,
        totalScore: dim.totalScore,
        defaultValue: dim.defaultValue,
        standard: item.standard,
        method: item.method,
        indicator: item.indicator,
        rule: item.rule,
        score: item.score,
        _dimRowspan: index === 0 ? itemCount : 0,
        _dimColspan: index === 0 ? 1 : 0
      });
    });
  });
  return rows;
}
