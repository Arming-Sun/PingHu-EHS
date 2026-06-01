import request from "@/utils/request";

// Mock数据生成函数
function generateMockData(count = 30) {
  const projectPrefixes = ["砂之加", "碧桂园", "恒大", "万科", "保利"];
  const citySuffixes = [
    "北京",
    "上海",
    "广州",
    "深圳",
    "重庆",
    "成都",
    "武汉",
    "杭州",
    "南京",
    "西安"
  ];
  const data = [];

  for (let i = 0; i < count; i++) {
    const projectPrefix =
      projectPrefixes[Math.floor(Math.random() * projectPrefixes.length)];
    const citySuffix =
      citySuffixes[Math.floor(Math.random() * citySuffixes.length)];
    const totalCount = Math.floor(Math.random() * 500) + 200; // 200-700之间
    const completedCount = Math.floor(Math.random() * totalCount);
    const completedInTimeCount = Math.floor(Math.random() * completedCount);
    const ongoingCount = totalCount - completedCount;
    const ongoingInTimeCount = Math.floor(Math.random() * ongoingCount);
    const waitingCount = Math.floor(Math.random() * 20);
    const closedCount = Math.floor(Math.random() * 10);
    const pendingCount = Math.floor(Math.random() * 10);

    const completionRate = ((completedCount / totalCount) * 100).toFixed(1);
    const inTimeRate = ((completedInTimeCount / totalCount) * 100).toFixed(1);

    data.push({
      totalTaskCount: totalCount,
      completedTaskCount: completedCount,
      completedTaskInTimeCount: completedInTimeCount,
      completedTaskOutTimeCount: completedCount - completedInTimeCount,
      ongoingTaskCount: ongoingCount,
      ongoingTaskInTimeCount: ongoingInTimeCount,
      ongoingTaskOutTimeCount: ongoingCount - ongoingInTimeCount,
      waitingTaskCount: waitingCount,
      closedTaskCount: closedCount,
      pendingTaskCount: pendingCount,
      averageCompletionRate: `${completionRate}%`,
      averageCompletionInTimeRate: `${inTimeRate}%`,
      taskDate: "2024-01-01~2024-01-31",
      projectCode: `P${String(i + 1).padStart(3, "0")}`,
      projectName: `${projectPrefix}${citySuffix}`,
      statisticsTypeName: "项目统计",
      statisticsType: "1"
    });
  }
  return data;
}

// 查询项目巡检任务统计
export function queryInspectionCount(data) {
  // 返回mock数据
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        data: generateMockData(30),
        returnCode: "0",
        returnMsg: "success"
      });
    }, 500); // 模拟500ms延迟
  });

  // 真实接口调用（暂时注释）
  /*return request({
        url: '/estate/inspection/report/queryInspectionCount',
        method: 'post',
        data
    })*/
}
