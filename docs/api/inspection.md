# 查询项目巡检任务统计接口文档

## 基本信息

-   **接口 URL**: `/estate/inspection/report/queryInspectionCount`
-   **请求方式**: POST
-   **接口描述**: 查询项目巡检任务的统计数据，包括任务完成情况、时效性等多维度统计信息

## 请求参数

### 请求体(InspectionCountDTO)

| 参数名             | 类型                    | 必填 | 说明                             |
| ------------------ | ----------------------- | ---- | -------------------------------- |
| statisticsTypeList | List<StatisticsTypeDTO> | 否   | 统计对象列表                     |
| statisticsType     | Integer                 | 否   | 统计方式（1：按项目，2：按人员） |
| startDate          | String                  | 否   | 统计开始日期，格式：yyyy-MM-dd   |
| endDate            | String                  | 否   | 统计结束日期，格式：yyyy-MM-dd   |
| projectList        | List<ProjectDTO>        | 否   | 项目列表                         |

## 响应参数

### 响应体(Re<List<InspectionCountVO>>)

| 参数名                      | 类型    | 说明                 |
| --------------------------- | ------- | -------------------- |
| totalTaskCount              | Integer | 巡检任务总数量       |
| completedTaskCount          | Integer | 已完成任务数量       |
| completedTaskInTimeCount    | Integer | 已完成（限期内）数量 |
| completedTaskOutTimeCount   | Integer | 已完成（逾期）数量   |
| ongoingTaskCount            | Integer | 未完成任务数量       |
| ongoingTaskInTimeCount      | Integer | 未完成（限期内）数量 |
| ongoingTaskOutTimeCount     | Integer | 未完成（逾期）数量   |
| waitingTaskCount            | Integer | 未接单数量           |
| closedTaskCount             | Integer | 关闭数量             |
| pendingTaskCount            | Integer | 挂起数量             |
| averageCompletionRate       | String  | 完成率               |
| averageCompletionInTimeRate | String  | 按时完成率           |
| taskDate                    | String  | 起止日期             |
| projectCode                 | String  | 统计项目 code        |
| projectName                 | String  | 项目名称             |
| statisticsTypeName          | String  | 统计对象名称         |
| statisticsType              | String  | 统计对象 code        |

## 响应示例

### 成功响应

```json
{
    "returnCode": "0",
    "returnMsg": "success",
    "data": [
        {
            "totalTaskCount": 100,
            "completedTaskCount": 80,
            "completedTaskInTimeCount": 70,
            "completedTaskOutTimeCount": 10,
            "ongoingTaskCount": 20,
            "ongoingTaskInTimeCount": 15,
            "ongoingTaskOutTimeCount": 5,
            "waitingTaskCount": 10,
            "closedTaskCount": 5,
            "pendingTaskCount": 5,
            "averageCompletionRate": "80%",
            "averageCompletionInTimeRate": "70%",
            "taskDate": "2024-01-01~2024-01-31",
            "projectCode": "P001",
            "projectName": "示例项目",
            "statisticsTypeName": "项目统计",
            "statisticsType": "1"
        }
    ]
}
```

### 失败响应

```json
{
    "returnCode": "-1",
    "returnMsg": "查询项目巡检任务统计异常",
    "data": null
}
```
