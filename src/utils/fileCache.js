/**
 * 文件缓存工具
 * 用于将上传的文件缓存到本地存储，以便后续回显和使用
 */

const CACHE_PREFIX = "target_question_files_";
const BASE_PATH = "/产品设计/众和培训平台视图文件/";

/**
 * 生成文件缓存键
 * @param {String} targetQuestionId - 目标问题ID
 * @param {String} fileType - 文件类型：video（视频）或 material（课件）
 * @returns {String} 缓存键
 */
function getCacheKey(targetQuestionId, fileType) {
  return `${CACHE_PREFIX}${targetQuestionId}_${fileType}`;
}

/**
 * 保存文件到缓存
 * @param {String} targetQuestionId - 目标问题ID（如果还没有ID，可以使用临时ID）
 * @param {String} fileType - 文件类型：video（视频）或 material（课件）
 * @param {Object} fileInfo - 文件信息对象
 * @param {String} fileInfo.name - 文件名
 * @param {String} fileInfo.url - 文件URL（blob URL或实际URL）
 * @param {String} fileInfo.size - 文件大小
 * @param {String} fileInfo.type - 文件MIME类型
 * @param {String} fileInfo.path - 文件路径（相对于BASE_PATH）
 */
export function saveFileToCache(targetQuestionId, fileType, fileInfo) {
  try {
    const cacheKey = getCacheKey(targetQuestionId, fileType);
    const filePath = fileInfo.path || `${BASE_PATH}${fileInfo.name}`;

    const cacheData = {
      name: fileInfo.name,
      url: fileInfo.url,
      path: filePath,
      size: fileInfo.size,
      type: fileInfo.type,
      uploadTime: new Date().toISOString()
    };

    // 如果是课件（支持多个），需要保存为数组
    if (fileType === "material") {
      const existingData = getFileFromCache(targetQuestionId, fileType);
      const fileList = existingData
        ? Array.isArray(existingData)
          ? existingData
          : [existingData]
        : [];

      // 检查是否已存在同名文件
      const existingIndex = fileList.findIndex(f => f.name === fileInfo.name);
      if (existingIndex >= 0) {
        fileList[existingIndex] = cacheData;
      } else {
        fileList.push(cacheData);
      }

      localStorage.setItem(cacheKey, JSON.stringify(fileList));
    } else {
      // 视频文件（单个）
      localStorage.setItem(cacheKey, JSON.stringify(cacheData));
    }

    return cacheData;
  } catch (error) {
    console.error("保存文件到缓存失败:", error);
    return null;
  }
}

/**
 * 从缓存获取文件
 * @param {String} targetQuestionId - 目标问题ID
 * @param {String} fileType - 文件类型：video（视频）或 material（课件）
 * @returns {Object|Array|null} 文件信息对象或文件列表
 */
export function getFileFromCache(targetQuestionId, fileType) {
  try {
    const cacheKey = getCacheKey(targetQuestionId, fileType);
    const cacheData = localStorage.getItem(cacheKey);

    if (!cacheData) {
      return null;
    }

    return JSON.parse(cacheData);
  } catch (error) {
    console.error("从缓存获取文件失败:", error);
    return null;
  }
}

/**
 * 从缓存删除文件
 * @param {String} targetQuestionId - 目标问题ID
 * @param {String} fileType - 文件类型：video（视频）或 material（课件）
 * @param {String} fileName - 文件名（仅课件类型需要，用于删除指定文件）
 */
export function removeFileFromCache(targetQuestionId, fileType, fileName) {
  try {
    const cacheKey = getCacheKey(targetQuestionId, fileType);

    if (fileType === "material" && fileName) {
      // 课件类型：从数组中删除指定文件
      const existingData = getFileFromCache(targetQuestionId, fileType);
      if (existingData && Array.isArray(existingData)) {
        const fileList = existingData.filter(f => f.name !== fileName);
        if (fileList.length > 0) {
          localStorage.setItem(cacheKey, JSON.stringify(fileList));
        } else {
          localStorage.removeItem(cacheKey);
        }
      }
    } else {
      // 视频类型：直接删除
      localStorage.removeItem(cacheKey);
    }
  } catch (error) {
    console.error("从缓存删除文件失败:", error);
  }
}

/**
 * 清空目标问题的所有文件缓存
 * @param {String} targetQuestionId - 目标问题ID
 */
export function clearTargetQuestionCache(targetQuestionId) {
  try {
    const videoKey = getCacheKey(targetQuestionId, "video");
    const materialKey = getCacheKey(targetQuestionId, "material");
    localStorage.removeItem(videoKey);
    localStorage.removeItem(materialKey);
  } catch (error) {
    console.error("清空文件缓存失败:", error);
  }
}

/**
 * 生成文件路径（用于课件学习时调用）
 * @param {String} fileName - 文件名
 * @returns {String} 文件路径
 */
export function generateFilePath(fileName) {
  return `${BASE_PATH}${fileName}`;
}

/**
 * 获取所有缓存的目标问题ID列表
 * @returns {Array} 目标问题ID列表
 */
export function getAllCachedTargetQuestionIds() {
  try {
    const ids = new Set();
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(CACHE_PREFIX)) {
        const parts = key.replace(CACHE_PREFIX, "").split("_");
        if (parts.length >= 2) {
          ids.add(parts[0]);
        }
      }
    }
    return Array.from(ids);
  } catch (error) {
    console.error("获取缓存的目标问题ID列表失败:", error);
    return [];
  }
}

/**
 * 获取目标问题的视频文件路径（用于课件学习）
 * @param {String} targetQuestionId - 目标问题ID
 * @returns {String|null} 视频文件路径
 */
export function getTargetQuestionVideoPath(targetQuestionId) {
  const videoCache = getFileFromCache(targetQuestionId, "video");
  return videoCache ? videoCache.path : null;
}

/**
 * 获取目标问题的课件文件列表（用于课件学习）
 * @param {String} targetQuestionId - 目标问题ID
 * @returns {Array} 课件文件列表，每个文件包含 {name, path, url}
 */
export function getTargetQuestionMaterials(targetQuestionId) {
  const materialCache = getFileFromCache(targetQuestionId, "material");
  if (!materialCache) {
    return [];
  }

  const materialList = Array.isArray(materialCache)
    ? materialCache
    : [materialCache];
  return materialList.map(m => ({
    name: m.name,
    path: m.path,
    url: m.url || m.path
  }));
}
