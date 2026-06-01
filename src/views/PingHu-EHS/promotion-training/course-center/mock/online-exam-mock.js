import { getPaperDetailById } from "../../question-center/mock/paper-detail-mock";

/**
 * 获取在线考试数据
 * @param {string} paperId - 试卷 ID
 * @param {Object} examMeta - 考试元信息
 */
export function getOnlineExamData(paperId, examMeta = {}) {
  const paper = getPaperDetailById(paperId);
  if (!paper) {
    return null;
  }
  return {
    paperId,
    examName: examMeta.examName || paper.paperName,
    courseName: examMeta.courseName || "",
    duration: examMeta.duration || 60,
    maxAttempts: examMeta.maxAttempts || 3,
    evaluateMethod: examMeta.evaluateMethod || "最高分",
    totalScore: paper.totalScore,
    questionCount: paper.questionCount,
    questions: (paper.detailQuestions || []).map((q, index) => ({
      ...q,
      sortOrder: index + 1,
      userAnswer: q.questionType === "多选题" ? [] : ""
    }))
  };
}
