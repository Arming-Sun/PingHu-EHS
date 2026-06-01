/** 文档分类 */
export const DOC_CATEGORY_LIST = [
  { key: "law", label: "法律法规", icon: "el-icon-s-check" },
  { key: "standard", label: "标准规范", icon: "el-icon-edit-outline" },
  { key: "rules", label: "规章制度", icon: "el-icon-notebook-2" },
  { key: "procedure", label: "操作规程", icon: "el-icon-setting" },
  { key: "manual", label: "操作手册", icon: "el-icon-document" }
];

/** 分类名称 */
export const CATEGORY_LABEL = {
  law: "法律法规",
  standard: "标准规范",
  rules: "规章制度",
  procedure: "操作规程",
  manual: "操作手册"
};

/** 分类最新动态标题 */
export const CATEGORY_SECTION_TITLE = {
  law: "法律法规最新动态",
  standard: "标准规范最新动态",
  rules: "规章制度最新动态",
  procedure: "操作规程最新动态",
  manual: "操作手册最新动态"
};

/** 更多页标题 */
export const CATEGORY_MORE_PAGE_TITLE = {
  law: "法律法规文档",
  standard: "标准规范文档",
  rules: "规章制度文档",
  procedure: "操作规程文档",
  manual: "操作手册文档"
};

/** 文档列表 mock（按分类） */
export const MOCK_DOC_MAP = {
  law: [
    {
      id: 101,
      title: "中华人民共和国安全生产法（2021修正）",
      publishDate: "2026-02-24",
      isNew: true,
      docNo: "主席令第八十八号"
    },
    {
      id: 102,
      title: "安全生产违法行为行政处罚办法新版",
      publishDate: "2025-11-24",
      isNew: false,
      docNo: "应急管理部令第15号"
    },
    {
      id: 103,
      title: "冷库管理规范",
      publishDate: "2025-11-01",
      isNew: false,
      docNo: "GB 51456-2023"
    },
    {
      id: 104,
      title: "焊接与切割安全",
      publishDate: "2025-08-01",
      isNew: false,
      docNo: "GB 9448-2025"
    },
    {
      id: 105,
      title: "安全色与安全标志",
      publishDate: "2025-05-30",
      isNew: false,
      docNo: "GB 2893-2025"
    },
    {
      id: 106,
      title: "生产经营单位安全培训规定",
      publishDate: "2025-04-18",
      isNew: false,
      docNo: "应急管理部令第3号"
    },
    {
      id: 107,
      title: "生产安全事故应急条例",
      publishDate: "2025-03-10",
      isNew: false,
      docNo: "国务院令第708号"
    }
  ],
  standard: [
    {
      id: 201,
      title: "化工企业安全风险隐患排查治理导则",
      publishDate: "2026-01-18",
      isNew: true,
      docNo: "应急〔2026〕12号"
    },
    {
      id: 202,
      title: "危险化学品企业特殊作业安全规范",
      publishDate: "2025-10-15",
      isNew: false,
      docNo: "GB 30871-2022"
    },
    {
      id: 203,
      title: "个体防护装备配备规范",
      publishDate: "2025-09-20",
      isNew: false,
      docNo: "GB 39800-2020"
    },
    {
      id: 204,
      title: "重大危险源辨识标准",
      publishDate: "2025-08-05",
      isNew: false,
      docNo: "GB 18218-2018"
    },
    {
      id: 205,
      title: "企业安全生产标准化基本规范",
      publishDate: "2025-06-22",
      isNew: false,
      docNo: "AQ/T 9006-2010"
    }
  ],
  rules: [
    {
      id: 301,
      title: "园区安全生产责任制实施细则",
      publishDate: "2026-03-01",
      isNew: true,
      docNo: "平湖园区〔2026〕3号"
    },
    {
      id: 302,
      title: "承租方安全管理制度汇编",
      publishDate: "2025-12-10",
      isNew: false,
      docNo: "园区安〔2025〕28号"
    },
    {
      id: 303,
      title: "隐患排查治理管理办法",
      publishDate: "2025-08-22",
      isNew: false,
      docNo: "园区安〔2025〕15号"
    },
    {
      id: 304,
      title: "相关方安全准入与考核制度",
      publishDate: "2025-07-15",
      isNew: false,
      docNo: "园区安〔2025〕12号"
    },
    {
      id: 305,
      title: "特种设备安全管理制度",
      publishDate: "2025-05-08",
      isNew: false,
      docNo: "园区安〔2025〕8号"
    }
  ],
  procedure: [
    {
      id: 401,
      title: "动火作业安全操作规程",
      publishDate: "2025-11-08",
      isNew: false,
      docNo: "园区规程-动火-001"
    },
    {
      id: 402,
      title: "受限空间作业安全操作规程",
      publishDate: "2025-10-30",
      isNew: false,
      docNo: "园区规程-受限-002"
    },
    {
      id: 403,
      title: "高处作业安全操作规程",
      publishDate: "2025-09-12",
      isNew: false,
      docNo: "园区规程-高处-003"
    },
    {
      id: 404,
      title: "临时用电安全操作规程",
      publishDate: "2025-08-28",
      isNew: false,
      docNo: "园区规程-用电-004"
    },
    {
      id: 405,
      title: "吊装作业安全操作规程",
      publishDate: "2025-07-06",
      isNew: false,
      docNo: "园区规程-吊装-005"
    }
  ],
  manual: [
    {
      id: 501,
      title: "园区应急疏散操作手册",
      publishDate: "2026-02-05",
      isNew: true,
      docNo: "手册-YJ-2026-01"
    },
    {
      id: 502,
      title: "消防器材使用操作手册",
      publishDate: "2025-07-18",
      isNew: false,
      docNo: "手册-XF-2025-02"
    },
    {
      id: 503,
      title: "个人防护用品穿戴操作手册",
      publishDate: "2025-06-10",
      isNew: false,
      docNo: "手册-PPE-2025-03"
    },
    {
      id: 504,
      title: "叉车安全驾驶操作手册",
      publishDate: "2025-04-25",
      isNew: false,
      docNo: "手册-CC-2025-04"
    }
  ]
};

/**
 * 获取分类文档列表
 * @param {string} categoryKey - 分类 key
 * @param {string} [keyword] - 搜索关键词
 */
export function getDocListByCategory(categoryKey, keyword) {
  const list = (MOCK_DOC_MAP[categoryKey] || []).map(item => ({ ...item }));
  const kw = (keyword || "").trim().toLowerCase();
  if (!kw) {
    return list;
  }
  return list.filter(
    item =>
      item.title.toLowerCase().includes(kw) ||
      (item.docNo && item.docNo.toLowerCase().includes(kw))
  );
}

/**
 * 获取全部文档（更多页用）
 * @param {string} categoryKey - 分类 key
 */
export function getAllDocsByCategory(categoryKey) {
  return getDocListByCategory(categoryKey, "");
}
