import {
  loadCoursewareList,
  COURSEWARE_CATALOG_TREE,
  LIBRARY_TAB_LIST
} from "./courseware-library-mock";

/**
 * 根据目录 id 获取目录名称
 * @param {string} categoryId - 目录 id
 */
function getCategoryLabel(categoryId) {
  let found = "";
  const walk = nodes => {
    (nodes || []).forEach(node => {
      if (node.id === categoryId) {
        found = node.label;
      }
      if (node.children) {
        walk(node.children);
      }
    });
  };
  walk(COURSEWARE_CATALOG_TREE);
  return found || "--";
}

/**
 * 获取课件库类型名称
 * @param {string} libraryType - 库类型
 */
function getLibraryTypeLabel(libraryType) {
  const item = LIBRARY_TAB_LIST.find(tab => tab.key === libraryType);
  return item ? item.label : "--";
}

/** 预览扩展信息（mock 文稿摘要） */
const PREVIEW_CONTENT_MAP = {
  MP4: {
    previewType: "video",
    summary: "视频课件，支持在线播放、进度记忆与全屏观看。"
  },
  PDF: {
    previewType: "pdf",
    summary: "文档课件，支持分页浏览与缩放查看。",
    pages: [
      {
        title: "第一章 安全生产方针",
        content:
          "安全第一、预防为主、综合治理。各单位应建立健全安全生产责任制，落实全员安全生产责任，持续开展风险辨识与隐患排查治理。"
      },
      {
        title: "第二章 岗位安全职责",
        content:
          "从业人员应严格遵守安全操作规程，正确佩戴劳动防护用品，发现事故隐患应立即报告并采取有效措施，不得违章指挥、违章作业。"
      },
      {
        title: "第三章 应急与处置",
        content:
          "发生突发事件时，应第一时间启动应急预案，组织人员疏散，控制危险源，保护现场，并按规定上报事故信息。"
      }
    ]
  },
  PPT: {
    previewType: "ppt",
    summary: "演示文稿课件，支持幻灯片切换预览。",
    slides: [
      "封面：安全生产教育培训",
      "目录：法律法规 / 岗位技能 / 案例分析",
      "核心内容：风险辨识与管控措施",
      "互动环节：典型违章行为辨析",
      "总结：培训考核与持续改进"
    ]
  },
  DOC: {
    previewType: "doc",
    summary: "Word 文档课件，支持在线阅读预览。",
    paragraphs: [
      "一、培训目的",
      "通过系统学习，使参训人员掌握本岗位安全操作规程和应急处置要点，提升安全意识与风险防范能力。",
      "二、培训对象",
      "新入职员工、转岗人员及年度复训人员。",
      "三、培训要求",
      "培训期间须完成签到，按规定时长学习，并通过课后测评。"
    ]
  }
};

/**
 * 根据 ID 获取课件预览数据
 * @param {string} id - 课件 ID
 */
export function getCoursewarePreviewById(id) {
  const list = loadCoursewareList();
  const item = list.find(row => String(row.id) === String(id));
  if (!item) {
    return null;
  }
  const format = (item.format || "PDF").toUpperCase();
  const extend = PREVIEW_CONTENT_MAP[format] || PREVIEW_CONTENT_MAP.PDF;
  return {
    ...item,
    format,
    categoryLabel: getCategoryLabel(item.categoryId),
    libraryTypeLabel: getLibraryTypeLabel(item.libraryType),
    previewType: extend.previewType,
    previewSummary: extend.summary,
    previewPages: extend.pages || [],
    previewSlides: extend.slides || [],
    previewParagraphs: extend.paragraphs || []
  };
}
