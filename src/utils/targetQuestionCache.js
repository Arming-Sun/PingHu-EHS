/**
 * 目标问题数据缓存工具
 * 用于将添加的目标问题数据缓存到本地存储，以便列表页面显示
 */

const DATA_CACHE_PREFIX = "target_question_data_";

/**
 * 生成数据缓存键
 * @param {String} positionId - 岗位ID
 * @returns {String} 缓存键
 */
function getDataCacheKey(positionId) {
  return `${DATA_CACHE_PREFIX}${positionId}`;
}

/**
 * 保存目标问题数据到缓存
 * @param {String} positionId - 岗位ID
 * @param {Object} targetQuestionData - 目标问题数据对象
 */
export function saveTargetQuestionToCache(positionId, targetQuestionData) {
  try {
    const cacheKey = getDataCacheKey(positionId);
    const existingData = getTargetQuestionsFromCache(positionId);
    const questionList = existingData || [];

    // 检查是否已存在相同ID的数据
    const existingIndex = questionList.findIndex(
      item =>
        item.id === targetQuestionData.id ||
        item.questionCode === targetQuestionData.questionCode
    );
    if (existingIndex >= 0) {
      // 更新现有数据
      questionList[existingIndex] = {
        ...questionList[existingIndex],
        ...targetQuestionData
      };
    } else {
      // 添加新数据到列表开头
      questionList.unshift(targetQuestionData);
    }

    localStorage.setItem(cacheKey, JSON.stringify(questionList));
    return questionList;
  } catch (error) {
    console.error("保存目标问题到缓存失败:", error);
    return [];
  }
}

/**
 * 从缓存获取目标问题列表
 * @param {String} positionId - 岗位ID
 * @returns {Array} 目标问题列表
 */
export function getTargetQuestionsFromCache(positionId) {
  try {
    const cacheKey = getDataCacheKey(positionId);
    const cacheData = localStorage.getItem(cacheKey);

    if (!cacheData) {
      return [];
    }

    return JSON.parse(cacheData);
  } catch (error) {
    console.error("从缓存获取目标问题列表失败:", error);
    return [];
  }
}

/**
 * 从缓存删除目标问题
 * @param {String} positionId - 岗位ID
 * @param {String|Number} targetQuestionId - 目标问题ID或编号
 */
export function removeTargetQuestionFromCache(positionId, targetQuestionId) {
  try {
    const cacheKey = getDataCacheKey(positionId);
    const questionList = getTargetQuestionsFromCache(positionId);

    const filteredList = questionList.filter(
      item =>
        item.id !== targetQuestionId && item.questionCode !== targetQuestionId
    );

    if (filteredList.length > 0) {
      localStorage.setItem(cacheKey, JSON.stringify(filteredList));
    } else {
      localStorage.removeItem(cacheKey);
    }
  } catch (error) {
    console.error("从缓存删除目标问题失败:", error);
  }
}

/**
 * 清空岗位的所有目标问题缓存
 * @param {String} positionId - 岗位ID
 */
export function clearTargetQuestionsCache(positionId) {
  try {
    const cacheKey = getDataCacheKey(positionId);
    localStorage.removeItem(cacheKey);
  } catch (error) {
    console.error("清空目标问题缓存失败:", error);
  }
}

/**
 * 更新缓存中的目标问题数据
 * @param {String} positionId - 岗位ID
 * @param {String|Number} targetQuestionId - 目标问题ID或编号
 * @param {Object} updateData - 要更新的数据
 */
export function updateTargetQuestionInCache(
  positionId,
  targetQuestionId,
  updateData
) {
  try {
    const cacheKey = getDataCacheKey(positionId);
    const questionList = getTargetQuestionsFromCache(positionId);

    const index = questionList.findIndex(
      item =>
        item.id === targetQuestionId || item.questionCode === targetQuestionId
    );

    if (index >= 0) {
      questionList[index] = {
        ...questionList[index],
        ...updateData
      };
      localStorage.setItem(cacheKey, JSON.stringify(questionList));
      return questionList[index];
    }

    return null;
  } catch (error) {
    console.error("更新缓存中的目标问题失败:", error);
    return null;
  }
}
