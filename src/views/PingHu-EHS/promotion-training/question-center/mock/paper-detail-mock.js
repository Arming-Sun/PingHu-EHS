import { getPaperById } from "./my-paper-mock";
import { loadQuestionList } from "./question-center-mock";

/**
 * 获取试卷详情（含完整试题）
 * @param {string} id - 试卷 ID
 */
export function getPaperDetailById(id) {
  const paper = getPaperById(id);
  if (!paper) {
    return null;
  }
  const allQuestions = loadQuestionList();
  const questionMap = {};
  allQuestions.forEach(q => {
    questionMap[q.id] = q;
  });
  const sorted = [...(paper.questions || [])].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
  const detailQuestions = sorted.map((item, index) => {
    const q = questionMap[item.questionId] || {};
    return {
      sortOrder: index + 1,
      questionId: item.questionId,
      questionType: q.questionType || "--",
      questionContent: q.questionContent || "（试题已删除）",
      options: q.options || [],
      correctAnswer: q.correctAnswer || "--",
      score: item.score || 0
    };
  });
  return {
    ...paper,
    questionCount: detailQuestions.length,
    totalScore: detailQuestions.reduce((s, q) => s + (Number(q.score) || 0), 0),
    detailQuestions
  };
}
