import Layout from "@/layout";

/**
 * 平湖 EHS：四个一级菜单及二级子路由（页面位于 @/views/PingHu-EHS）
 */
export default [
  {
    path: "/pinghu-ehs/safety-production",
    component: Layout,
    redirect: "/pinghu-ehs/safety-production/workbench",
    name: "PingHuEhsSafetyProduction",
    meta: {
      title: "安全生产",
      icon: "el-icon-s-claim"
    },
    children: [
      {
        path: "workbench",
        name: "PingHuEhsSafetyWorkbench",
        component: () =>
          import("@/views/PingHu-EHS/safety-production/workbench/index.vue"),
        meta: { title: "工作台", icon: "el-icon-s-home" }
      },
      {
        path: "safety-one-map",
        name: "PingHuEhsSafetyOneMap",
        component: () =>
          import(
            "@/views/PingHu-EHS/safety-production/safety-one-map/index.vue"
          ),
        meta: { title: "安全生产一张图", icon: "el-icon-map-location" }
      },
      {
        path: "double-prevention",
        name: "PingHuEhsSafetyDoublePrevention",
        component: () => import("@/components/RouterParent.vue"),
        redirect:
          "/pinghu-ehs/safety-production/double-prevention/risk-classification-control/risk-point-division",
        meta: { title: "双重预防", icon: "el-icon-s-check" },
        children: [
          {
            path: "risk-classification-control",
            name: "PingHuEhsRiskClassificationControl",
            component: () => import("@/components/RouterParent.vue"),
            redirect:
              "/pinghu-ehs/safety-production/double-prevention/risk-classification-control/risk-point-division",
            meta: {
              title: "风险分级管控",
              icon: "el-icon-s-data"
            },
            children: [
              {
                path: "risk-point-division",
                name: "PingHuEhsRiskPointDivision",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/risk-classification-control/risk-point-division/index.vue"
                  ),
                meta: {
                  title: "风险点划分",
                  icon: "el-icon-location-outline"
                }
              },
              {
                path: "risk-point-division/detail/:id",
                name: "PingHuEhsRiskPointDivisionDetail",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/risk-classification-control/risk-point-division/detail.vue"
                  ),
                meta: {
                  title: "风险点详情",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/risk-classification-control/risk-point-division"
                }
              },
              {
                path: "risk-identification-control",
                name: "PingHuEhsRiskIdentificationControl",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/risk-classification-control/risk-identification-control/index.vue"
                  ),
                meta: {
                  title: "风险识别管控",
                  icon: "el-icon-s-marketing"
                }
              },
              {
                path: "risk-identification-info",
                name: "PingHuEhsRiskIdentificationInfo",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/risk-classification-control/risk-identification-info/index.vue"
                  ),
                meta: {
                  title: "风险辨识信息管理",
                  icon: "el-icon-document-checked"
                }
              },
              {
                path: "risk-notice-card-publicity",
                name: "PingHuEhsRiskNoticeCardPublicity",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/risk-classification-control/risk-notice-card-publicity/index.vue"
                  ),
                meta: {
                  title: "风险告知卡公示",
                  icon: "el-icon-postcard"
                }
              },
              {
                path: "risk-param-config",
                name: "PingHuEhsRiskParamConfig",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/risk-classification-control/risk-param-config/index.vue"
                  ),
                meta: {
                  title: "风险参数配置",
                  icon: "el-icon-setting"
                }
              },
              {
                path: "risk-identification-detail",
                name: "PingHuEhsRiskIdentificationDetail",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/risk-classification-control/risk-identification-control/detail.vue"
                  ),
                meta: {
                  title: "风险辨识详情",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/risk-classification-control/risk-identification-control"
                }
              }
            ]
          },
          {
            path: "hazard-inspection-governance",
            name: "PingHuEhsHazardInspectionGovernance",
            component: () => import("@/components/RouterParent.vue"),
            redirect:
              "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/hazard-list",
            meta: {
              title: "隐患排查与治理",
              icon: "el-icon-s-claim"
            },
            children: [
              {
                path: "hazard-list",
                name: "PingHuEhsHazardList",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/hazard-list/index.vue"
                  ),
                meta: {
                  title: "隐患清单",
                  icon: "el-icon-tickets"
                }
              },
              {
                path: "hazard-inspection-plan",
                name: "PingHuEhsHazardInspectionPlan",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/hazard-inspection-plan/index.vue"
                  ),
                meta: {
                  title: "隐患排查计划",
                  icon: "el-icon-date"
                }
              },
              {
                path: "hazard-inspection-plan/custom-add",
                name: "PingHuEhsCustomPlanAdd",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/hazard-inspection-plan/custom-plan-add.vue"
                  ),
                meta: {
                  title: "新增自定义点位排查",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/hazard-inspection-plan"
                }
              },
              {
                path: "hazard-inspection-plan/risk-detail/:id",
                name: "PingHuEhsRiskInspectionPlanDetail",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/hazard-inspection-plan/risk-inspection-plan-detail.vue"
                  ),
                meta: {
                  title: "风险排查计划详情",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/hazard-inspection-plan"
                }
              },
              {
                path: "hazard-inspection-plan/custom-detail/:id",
                name: "PingHuEhsCustomPlanDetail",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/hazard-inspection-plan/custom-plan-detail.vue"
                  ),
                meta: {
                  title: "自定义点位排查详情",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/hazard-inspection-plan"
                }
              },
              {
                path: "my-tasks",
                name: "PingHuEhsMyTasks",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/my-tasks/index.vue"
                  ),
                meta: {
                  title: "我的任务",
                  icon: "el-icon-s-order"
                }
              },
              {
                path: "my-tasks/execute/:id",
                name: "PingHuEhsExecuteInspection",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/my-tasks/execute-inspection.vue"
                  ),
                meta: {
                  title: "执行排查",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/my-tasks"
                }
              },
              {
                path: "check-sheet",
                name: "PingHuEhsCheckSheet",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/check-sheet/index.vue"
                  ),
                meta: {
                  title: "检查表",
                  icon: "el-icon-document"
                }
              },
              {
                path: "check-sheet/create",
                name: "PingHuEhsCheckSheetCreate",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/check-sheet/create.vue"
                  ),
                meta: {
                  title: "创建检查表",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/check-sheet"
                }
              },
              {
                path: "check-sheet/detail/:id",
                name: "PingHuEhsCheckSheetDetail",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/check-sheet/detail.vue"
                  ),
                meta: {
                  title: "检查表详情",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/check-sheet"
                }
              },
              {
                path: "inspection-point",
                name: "PingHuEhsInspectionPoint",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/inspection-point/index.vue"
                  ),
                meta: {
                  title: "巡检点管理",
                  icon: "el-icon-location-outline"
                }
              },
              {
                path: "inspection-point/add",
                name: "PingHuEhsInspectionPointAdd",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/inspection-point/add.vue"
                  ),
                meta: {
                  title: "新增巡检点",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/inspection-point"
                }
              },
              {
                path: "inspection-point/risk-detail/:id",
                name: "PingHuEhsRiskInspectionPointDetail",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/inspection-point/risk-point-detail.vue"
                  ),
                meta: {
                  title: "风险点位详情",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/inspection-point"
                }
              },
              {
                path: "inspection-point/custom-detail/:id",
                name: "PingHuEhsCustomInspectionPointDetail",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/inspection-point/custom-point-detail.vue"
                  ),
                meta: {
                  title: "自定义巡检点详情",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/inspection-point"
                }
              },
              {
                path: "hazard-database",
                name: "PingHuEhsHazardDatabase",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/hazard-database/index.vue"
                  ),
                meta: {
                  title: "隐患数据库",
                  icon: "el-icon-coin"
                }
              },
              {
                path: "hazard-database/items/:id",
                name: "PingHuEhsHazardDatabaseItems",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/hazard-database/items.vue"
                  ),
                meta: {
                  title: "隐患库检查项",
                  hidden: true,
                  activeMenu:
                    "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/hazard-database"
                }
              },
              {
                path: "hazard-param-config",
                name: "PingHuEhsHazardParamConfig",
                component: () =>
                  import(
                    "@/views/PingHu-EHS/safety-production/double-prevention/hazard-inspection-governance/hazard-param-config/index.vue"
                  ),
                meta: {
                  title: "隐患参数配置",
                  icon: "el-icon-setting"
                }
              }
            ]
          }
        ]
      },
      {
        path: "work-management",
        name: "PingHuEhsSafetyWorkManagement",
        component: () => import("@/components/RouterParent.vue"),
        redirect: "/pinghu-ehs/safety-production/work-management/my-todo",
        meta: { title: "作业管理", icon: "el-icon-s-order" },
        children: [
          {
            path: "my-todo",
            name: "PingHuEhsWorkMyTodo",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/my-todo/index.vue"
              ),
            meta: { title: "我的待办", icon: "el-icon-s-claim" }
          },
          {
            path: "my-todo/approval/:id",
            name: "PingHuEhsWorkMyTodoApprovalHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/my-todo/handle/work-approval.vue"
              ),
            meta: {
              title: "作业审批",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/my-todo"
            }
          },
          {
            path: "my-todo/risk-assessment/:id",
            name: "PingHuEhsWorkMyTodoRiskHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/my-todo/handle/risk-assessment.vue"
              ),
            meta: {
              title: "风险评估",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/my-todo"
            }
          },
          {
            path: "my-todo/safety-measure/:id",
            name: "PingHuEhsWorkMyTodoSafetyHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/my-todo/handle/safety-measure.vue"
              ),
            meta: {
              title: "安全措施",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/my-todo"
            }
          },
          {
            path: "my-todo/field-implementation/:id",
            name: "PingHuEhsWorkMyTodoFieldHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/my-todo/handle/field-implementation.vue"
              ),
            meta: {
              title: "现场实施",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/my-todo"
            }
          },
          {
            path: "my-todo/acceptance/:id",
            name: "PingHuEhsWorkMyTodoAcceptanceHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/my-todo/handle/acceptance-approval.vue"
              ),
            meta: {
              title: "验收审批",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/my-todo"
            }
          },
          {
            path: "non-standard-work",
            name: "PingHuEhsWorkNonStandardWork",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/non-standard-work/index.vue"
              ),
            meta: { title: "非标作业", icon: "el-icon-document" }
          },
          {
            path: "non-standard-work/apply",
            name: "PingHuEhsWorkNonStandardApply",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/non-standard-work/apply.vue"
              ),
            meta: {
              title: "申请作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/non-standard-work"
            }
          },
          {
            path: "non-standard-work/detail/:id",
            name: "PingHuEhsWorkNonStandardDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/non-standard-work/detail.vue"
              ),
            meta: {
              title: "作业详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/non-standard-work"
            }
          },
          {
            path: "non-standard-work/ticket/:id",
            name: "PingHuEhsWorkNonStandardTicket",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/non-standard-work/ticket.vue"
              ),
            meta: {
              title: "电子作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/non-standard-work"
            }
          },
          {
            path: "dangerous-work",
            name: "PingHuEhsWorkDangerousWork",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/dangerous-work/index.vue"
              ),
            meta: { title: "危险作业", icon: "el-icon-warning" }
          },
          {
            path: "dangerous-work/apply",
            name: "PingHuEhsWorkDangerousApply",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/dangerous-work/apply.vue"
              ),
            meta: {
              title: "申请作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/dangerous-work"
            }
          },
          {
            path: "dangerous-work/detail/:id",
            name: "PingHuEhsWorkDangerousDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/dangerous-work/detail.vue"
              ),
            meta: {
              title: "作业详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/dangerous-work"
            }
          },
          {
            path: "dangerous-work/ticket/:id",
            name: "PingHuEhsWorkDangerousTicket",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/dangerous-work/ticket.vue"
              ),
            meta: {
              title: "电子作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/dangerous-work"
            }
          },
          {
            path: "scattered-small-work",
            name: "PingHuEhsWorkScatteredSmallWork",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/scattered-small-work/index.vue"
              ),
            meta: { title: "零星小散作业", icon: "el-icon-s-cooperation" }
          },
          {
            path: "scattered-small-work/apply",
            name: "PingHuEhsWorkScatteredSmallApply",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/scattered-small-work/apply.vue"
              ),
            meta: {
              title: "申请作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/scattered-small-work"
            }
          },
          {
            path: "scattered-small-work/detail/:id",
            name: "PingHuEhsWorkScatteredSmallDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/scattered-small-work/detail.vue"
              ),
            meta: {
              title: "作业详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/scattered-small-work"
            }
          },
          {
            path: "scattered-small-work/ticket/:id",
            name: "PingHuEhsWorkScatteredSmallTicket",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/scattered-small-work/ticket.vue"
              ),
            meta: {
              title: "电子作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/work-management/scattered-small-work"
            }
          },
          {
            path: "work-param-config",
            name: "PingHuEhsWorkParamConfig",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/work-management/work-param-config/index.vue"
              ),
            meta: { title: "作业参数配置", icon: "el-icon-setting" }
          }
        ]
      },
      {
        path: "related-party-management",
        name: "PingHuEhsSafetyRelatedParty",
        component: () =>
          import(
            "@/views/PingHu-EHS/safety-production/related-party-management/index.vue"
          ),
        meta: { title: "相关方管理", icon: "el-icon-user-solid" }
      },
      {
        path: "enterprise-archive",
        name: "PingHuEhsSafetyEnterpriseArchive",
        component: () => import("@/components/RouterParent.vue"),
        redirect:
          "/pinghu-ehs/safety-production/enterprise-archive/tenant-management",
        meta: { title: "一企一档", icon: "el-icon-folder-opened" },
        children: [
          {
            path: "tenant-management",
            name: "PingHuEhsEaTenantManagement",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/enterprise-archive/tenant-management/index.vue"
              ),
            meta: { title: "承租方管理", icon: "el-icon-office-building" }
          },
          {
            path: "tenant-management/project-detail/:id",
            name: "PingHuEhsEaTenantProjectDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/enterprise-archive/tenant-management/project-detail.vue"
              ),
            meta: {
              title: "项目详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/enterprise-archive/tenant-management"
            }
          },
          {
            path: "safety-compliance-inspection",
            name: "PingHuEhsEaSafetyComplianceInspection",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/enterprise-archive/safety-compliance-inspection/index.vue"
              ),
            meta: { title: "安全合规检查", icon: "el-icon-s-check" }
          },
          {
            path: "hazard-supervision-rectification",
            name: "PingHuEhsEaHazardSupervisionRectification",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/enterprise-archive/hazard-supervision-rectification/index.vue"
              ),
            meta: { title: "隐患督办整改", icon: "el-icon-warning" }
          },
          {
            path: "enterprise-param-config",
            name: "PingHuEhsEaEnterpriseParamConfig",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/enterprise-archive/enterprise-param-config/index.vue"
              ),
            meta: { title: "企业参数配置", icon: "el-icon-setting" }
          }
        ]
      },
      {
        path: "duty-management",
        name: "PingHuEhsSafetyDutyManagement",
        component: () => import("@/components/RouterParent.vue"),
        redirect:
          "/pinghu-ehs/safety-production/duty-management/certificate-management",
        meta: { title: "履职管理", icon: "el-icon-s-custom" },
        children: [
          {
            path: "certificate-management",
            name: "PhEhsDutyCertificateManagement",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/duty-management/certificate-management/index.vue"
              ),
            meta: { title: "证件管理", icon: "el-icon-postcard" }
          },
          {
            path: "certificate-management/add",
            name: "PhEhsDutyCertificateAdd",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/duty-management/certificate-management/add.vue"
              ),
            meta: {
              title: "新增证件",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/duty-management/certificate-management"
            }
          },
          {
            path: "duty-checklist-management",
            name: "PhEhsDutyChecklistManagement",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/duty-management/duty-checklist-management/index.vue"
              ),
            meta: { title: "履职清单管理", icon: "el-icon-tickets" }
          },
          {
            path: "position-duty-checklist",
            name: "PhEhsDutyPositionChecklist",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/duty-management/position-duty-checklist/index.vue"
              ),
            meta: { title: "岗位履职清单", icon: "el-icon-s-order" }
          },
          {
            path: "duty-record",
            name: "PhEhsDutyRecord",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/duty-management/duty-record/index.vue"
              ),
            meta: { title: "履职记录", icon: "el-icon-document" }
          },
          {
            path: "duty-evaluation-model",
            name: "PhEhsDutyEvaluationModel",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/duty-management/duty-evaluation-model/index.vue"
              ),
            meta: { title: "履职评估模型", icon: "el-icon-s-data" }
          },
          {
            path: "duty-evaluation-result",
            name: "PhEhsDutyEvaluationResult",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/duty-management/duty-evaluation-result/index.vue"
              ),
            meta: { title: "履职评估结果", icon: "el-icon-s-marketing" }
          },
          {
            path: "duty-evaluation-result/score-detail/:id",
            name: "PhEhsDutyEvaluationScoreDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/duty-management/duty-evaluation-result/score-detail.vue"
              ),
            meta: {
              title: "评分明细",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/duty-management/duty-evaluation-result"
            }
          }
        ]
      },
      {
        path: "smart-park-mobile",
        name: "PingHuEhsSmartParkMobile",
        component: () => import("@/components/RouterParent.vue"),
        redirect:
          "/pinghu-ehs/safety-production/smart-park-mobile/tenant-management",
        meta: { title: "智慧园区移动端", icon: "el-icon-mobile-phone" },
        children: [
          {
            path: "tenant-management",
            name: "PingHuEhsMobileTenantManagement",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/tenant-management/index.vue"
              ),
            meta: { title: "承租方管理", icon: "el-icon-office-building" }
          },
          {
            path: "tenant-management/detail/:id",
            name: "PingHuEhsMobileTenantDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/tenant-management/detail.vue"
              ),
            meta: {
              title: "承租方履历",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/tenant-management"
            }
          },
          {
            path: "tenant-management/upload-attachment/:id",
            name: "PingHuEhsMobileTenantUploadAttachment",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/tenant-management/upload-attachment.vue"
              ),
            meta: {
              title: "上传附件",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/tenant-management"
            }
          },
          {
            path: "tenant-management/personnel/:tenantId",
            name: "PingHuEhsMobileTenantPersonnel",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/tenant-management/personnel/index.vue"
              ),
            meta: {
              title: "人员信息",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/tenant-management"
            }
          },
          {
            path: "tenant-management/personnel/add/:tenantId",
            name: "PingHuEhsMobileTenantPersonnelAdd",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/tenant-management/personnel/add.vue"
              ),
            meta: {
              title: "新增人员信息",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/tenant-management"
            }
          },
          {
            path: "tenant-management/personnel/edit/:tenantId/:personId",
            name: "PingHuEhsMobileTenantPersonnelEdit",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/tenant-management/personnel/add.vue"
              ),
            meta: {
              title: "编辑人员信息",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/tenant-management"
            }
          },
          {
            path: "safety-points",
            name: "PingHuEhsMobileSafetyPoints",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/safety-points/index.vue"
              ),
            meta: { title: "安全积分", icon: "el-icon-medal" }
          },
          {
            path: "enterprise-info/:id?",
            name: "PingHuEhsMobileEnterpriseInfo",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/enterprise-info/index.vue"
              ),
            meta: { title: "企业信息", icon: "el-icon-office-building" }
          },
          {
            path: "personnel-info",
            name: "PingHuEhsMobilePersonnelInfo",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/personnel-info/index.vue"
              ),
            meta: { title: "人员信息", icon: "el-icon-user" }
          },
          {
            path: "personnel-info/add",
            name: "PingHuEhsMobilePersonnelAdd",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/personnel-info/add.vue"
              ),
            meta: {
              title: "新增人员信息",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/personnel-info"
            }
          },
          {
            path: "personnel-certificate",
            name: "PingHuEhsMobilePersonnelCertificate",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/personnel-certificate/index.vue"
              ),
            meta: { title: "人员证书列表", icon: "el-icon-postcard" }
          },
          {
            path: "personnel-certificate/add",
            name: "PingHuEhsMobilePersonnelCertAdd",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/personnel-certificate/add.vue"
              ),
            meta: {
              title: "新增人员证书",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/personnel-certificate"
            }
          },
          {
            path: "responsibility-sign",
            name: "PingHuEhsMobileResponsibilitySign",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/responsibility-sign/index.vue"
              ),
            meta: {
              title: "责任制签署文件管理",
              icon: "el-icon-document-checked"
            }
          },
          {
            path: "responsibility-sign/upload/:id",
            name: "PingHuEhsMobileResponsibilityUpload",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/responsibility-sign/upload-record.vue"
              ),
            meta: {
              title: "上传记录",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/responsibility-sign"
            }
          },
          {
            path: "safety-training-disclosure",
            name: "PingHuEhsMobileSafetyTraining",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/safety-training-disclosure/index.vue"
              ),
            meta: { title: "安全培训与交底", icon: "el-icon-reading" }
          },
          {
            path: "safety-training-disclosure/detail/:id",
            name: "PingHuEhsMobileSafetyTrainingDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/safety-training-disclosure/detail.vue"
              ),
            meta: {
              title: "记录详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/safety-training-disclosure"
            }
          },
          {
            path: "safety-training-disclosure/disclosure-upload",
            name: "PingHuEhsMobileSafetyDisclosureUpload",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/safety-training-disclosure/disclosure-upload.vue"
              ),
            meta: {
              title: "安全交底上传",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/safety-training-disclosure"
            }
          },
          {
            path: "safety-training-disclosure/training-upload",
            name: "PingHuEhsMobileSafetyTrainingUpload",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/safety-training-disclosure/training-upload.vue"
              ),
            meta: {
              title: "培训记录上传",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/safety-training-disclosure"
            }
          },
          {
            path: "my-courses",
            name: "PingHuEhsMobileMyCourses",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-courses/index.vue"
              ),
            meta: { title: "我的课程", icon: "el-icon-reading" }
          },
          {
            path: "my-courses/detail/:id",
            name: "PingHuEhsMobileMyCourseDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-courses/detail.vue"
              ),
            meta: {
              title: "课程详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/my-courses"
            }
          },
          {
            path: "my-courses/learn/:id",
            name: "PingHuEhsMobileMyCourseLearn",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-courses/learn.vue"
              ),
            meta: {
              title: "课程播放",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/my-courses"
            }
          },
          {
            path: "my-courses/materials/:id",
            name: "PingHuEhsMobileMyCourseMaterials",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-courses/materials.vue"
              ),
            meta: {
              title: "课程资料",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/my-courses"
            }
          },
          {
            path: "rules-regulations-library",
            name: "PingHuEhsMobileRulesLibrary",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/rules-regulations-library/index.vue"
              ),
            meta: { title: "规章制度库", icon: "el-icon-collection" }
          },
          {
            path: "rules-regulations-library/more",
            name: "PingHuEhsMobileRulesLibraryMore",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/rules-regulations-library/more.vue"
              ),
            meta: {
              title: "全部文档",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/rules-regulations-library"
            }
          },
          {
            path: "hazard-reinspection",
            name: "PingHuEhsMobileHazardReinspection",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/hazard-reinspection/index.vue"
              ),
            meta: { title: "隐患复查", icon: "el-icon-warning-outline" }
          },
          {
            path: "my-todo",
            name: "PingHuEhsMobileWorkMyTodo",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-todo/index.vue"
              ),
            meta: { title: "我的待办", icon: "el-icon-s-order" }
          },
          {
            path: "my-todo/risk-assessment/:id",
            name: "PingHuEhsMobileWorkMyTodoRiskHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-todo/handle/risk-assessment.vue"
              ),
            meta: {
              title: "风险评估",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/my-todo"
            }
          },
          {
            path: "my-todo/safety-measure/:id",
            name: "PingHuEhsMobileWorkMyTodoSafetyHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-todo/handle/safety-measure.vue"
              ),
            meta: {
              title: "安全措施",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/my-todo"
            }
          },
          {
            path: "my-todo/approval/:id",
            name: "PingHuEhsMobileWorkMyTodoApprovalHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-todo/handle/work-approval.vue"
              ),
            meta: {
              title: "作业审批",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/my-todo"
            }
          },
          {
            path: "my-todo/field-implementation/:id",
            name: "PingHuEhsMobileWorkMyTodoFieldHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-todo/handle/field-implementation.vue"
              ),
            meta: {
              title: "现场实施",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/my-todo"
            }
          },
          {
            path: "my-todo/acceptance/:id",
            name: "PingHuEhsMobileWorkMyTodoAcceptanceHandle",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/my-todo/handle/acceptance-approval.vue"
              ),
            meta: {
              title: "验收审批",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/my-todo"
            }
          },
          {
            path: "non-standard-work",
            name: "PingHuEhsMobileNonStandardWork",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/non-standard-work/index.vue"
              ),
            meta: { title: "非标作业", icon: "el-icon-document" }
          },
          {
            path: "non-standard-work/apply",
            name: "PingHuEhsMobileNonStandardApply",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/non-standard-work/apply.vue"
              ),
            meta: {
              title: "申请作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/non-standard-work"
            }
          },
          {
            path: "non-standard-work/detail/:id",
            name: "PingHuEhsMobileNonStandardDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/non-standard-work/detail.vue"
              ),
            meta: {
              title: "作业详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/non-standard-work"
            }
          },
          {
            path: "non-standard-work/ticket/:id",
            name: "PingHuEhsMobileNonStandardTicket",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/non-standard-work/ticket.vue"
              ),
            meta: {
              title: "电子作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/non-standard-work"
            }
          },
          {
            path: "dangerous-work",
            name: "PingHuEhsMobileDangerousWork",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/dangerous-work/index.vue"
              ),
            meta: { title: "危险作业", icon: "el-icon-warning-outline" }
          },
          {
            path: "dangerous-work/apply",
            name: "PingHuEhsMobileDangerousApply",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/dangerous-work/apply.vue"
              ),
            meta: {
              title: "申请作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/dangerous-work"
            }
          },
          {
            path: "dangerous-work/detail/:id",
            name: "PingHuEhsMobileDangerousDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/dangerous-work/detail.vue"
              ),
            meta: {
              title: "作业详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/dangerous-work"
            }
          },
          {
            path: "dangerous-work/ticket/:id",
            name: "PingHuEhsMobileDangerousTicket",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/dangerous-work/ticket.vue"
              ),
            meta: {
              title: "电子作业票",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/dangerous-work"
            }
          },
          {
            path: "hazard-inspection-task",
            name: "PingHuEhsMobileHazardInspectionTask",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/hazard-inspection-task/index.vue"
              ),
            meta: { title: "隐患排查任务", icon: "el-icon-search" }
          },
          {
            path: "hazard-inspection-task/detail/:id",
            name: "PingHuEhsMobileHazardInspectionTaskDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/hazard-inspection-task/detail.vue"
              ),
            meta: {
              title: "排查任务详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/hazard-inspection-task"
            }
          },
          {
            path: "hazard-inspection-task/execute/:id",
            name: "PingHuEhsMobileHazardInspectionTaskExecute",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/hazard-inspection-task/execute.vue"
              ),
            meta: {
              title: "扫码检查",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/hazard-inspection-task"
            }
          },
          {
            path: "hazard-reinspection/detail/:id",
            name: "PingHuEhsMobileHazardReinspectionDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/safety-production/smart-park-mobile/hazard-reinspection/detail.vue"
              ),
            meta: {
              title: "隐患复查详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/safety-production/smart-park-mobile/hazard-reinspection"
            }
          }
        ]
      },
      {
        path: "special-equipment",
        name: "PingHuEhsSafetySpecialEquipment",
        component: () =>
          import(
            "@/views/PingHu-EHS/safety-production/special-equipment/index.vue"
          ),
        meta: { title: "特种设备", icon: "el-icon-setting" }
      },
      {
        path: "rules-regulations",
        name: "PingHuEhsSafetyRulesRegulations",
        component: () =>
          import(
            "@/views/PingHu-EHS/safety-production/rules-regulations/index.vue"
          ),
        meta: { title: "规章制度", icon: "el-icon-document" }
      },
      {
        path: "system-management",
        name: "PingHuEhsSafetySystemManagement",
        component: () =>
          import(
            "@/views/PingHu-EHS/safety-production/system-management/index.vue"
          ),
        meta: { title: "系统管理", icon: "el-icon-s-tools" }
      }
    ]
  },
  {
    path: "/pinghu-ehs/emergency-accident",
    component: Layout,
    redirect: "/pinghu-ehs/emergency-accident/emergency-management",
    name: "PingHuEhsEmergencyAccident",
    meta: {
      title: "应急与事故管理",
      icon: "el-icon-warning-outline"
    },
    children: [
      {
        path: "emergency-management",
        name: "PingHuEhsEaEmergencyManagement",
        component: () =>
          import(
            "@/views/PingHu-EHS/emergency-accident/emergency-management/index.vue"
          ),
        meta: { title: "应急管理", icon: "el-icon-first-aid-kit" }
      },
      {
        path: "accident-management",
        name: "PingHuEhsEaAccidentManagement",
        component: () => import("@/components/RouterParent.vue"),
        redirect:
          "/pinghu-ehs/emergency-accident/accident-management/accident-quick-report",
        meta: { title: "事故管理", icon: "el-icon-warning" },
        children: [
          {
            path: "accident-quick-report",
            name: "PingHuEhsEaAccidentQuickReport",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-quick-report/index.vue"
              ),
            meta: { title: "事故快报", icon: "el-icon-bell" }
          },
          {
            path: "accident-quick-report/detail/:id",
            name: "PingHuEhsEaAccidentQuickReportDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-quick-report/detail.vue"
              ),
            meta: {
              title: "事故快报详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-quick-report"
            }
          },
          {
            path: "accident-report",
            name: "PingHuEhsEaAccidentReport",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report/index.vue"
              ),
            meta: { title: "事故报告", icon: "el-icon-document" }
          },
          {
            path: "accident-report/safety-add",
            name: "PingHuEhsEaSafetyAccidentAdd",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report/safety-accident-add.vue"
              ),
            meta: {
              title: "添加安全生产事故",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-report"
            }
          },
          {
            path: "accident-report/safety-edit/:id",
            name: "PingHuEhsEaSafetyAccidentEdit",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report/safety-accident-add.vue"
              ),
            meta: {
              title: "编辑安全生产事故",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-report"
            }
          },
          {
            path: "accident-report/safety-detail/:id",
            name: "PingHuEhsEaSafetyAccidentDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report/safety-accident-detail.vue"
              ),
            meta: {
              title: "安全生产事故详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-report"
            }
          },
          {
            path: "accident-report/near-miss-add",
            name: "PingHuEhsEaNearMissAdd",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report/near-miss-add.vue"
              ),
            meta: {
              title: "添加未遂事件",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-report"
            }
          },
          {
            path: "accident-report/near-miss-edit/:id",
            name: "PingHuEhsEaNearMissEdit",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report/near-miss-add.vue"
              ),
            meta: {
              title: "编辑未遂事件",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-report"
            }
          },
          {
            path: "accident-report/near-miss-detail/:id",
            name: "PingHuEhsEaNearMissDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report/near-miss-detail.vue"
              ),
            meta: {
              title: "未遂事件详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-report"
            }
          },
          {
            path: "accident-report-approval",
            name: "PingHuEhsEaAccidentReportApproval",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report-approval/index.vue"
              ),
            meta: { title: "事故报告审批", icon: "el-icon-s-check" }
          },
          {
            path: "accident-report-approval/approve/:id",
            name: "PingHuEhsEaAccidentReportApprovalAction",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-report-approval/approve.vue"
              ),
            meta: {
              title: "事故报告审批",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-report-approval"
            }
          },
          {
            path: "rectification-measures",
            name: "PingHuEhsEaRectificationMeasures",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/rectification-measures/index.vue"
              ),
            meta: { title: "整改措施", icon: "el-icon-s-check" }
          },
          {
            path: "rectification-measures/detail/:id",
            name: "PingHuEhsEaRectificationMeasuresDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/rectification-measures/detail.vue"
              ),
            meta: {
              title: "整改措施详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/rectification-measures"
            }
          },
          {
            path: "accident-archive",
            name: "PingHuEhsEaAccidentArchive",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-archive/index.vue"
              ),
            meta: { title: "事故档案", icon: "el-icon-folder-opened" }
          },
          {
            path: "accident-archive/add",
            name: "PhEhsEaAccidentArchiveAdd",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-archive/add.vue"
              ),
            meta: {
              title: "新增事故档案",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-archive"
            }
          },
          {
            path: "accident-archive/detail/:id",
            name: "PingHuEhsEaAccidentArchiveDetail",
            component: () =>
              import(
                "@/views/PingHu-EHS/emergency-accident/accident-management/accident-archive/detail.vue"
              ),
            meta: {
              title: "事故档案详情",
              hidden: true,
              activeMenu:
                "/pinghu-ehs/emergency-accident/accident-management/accident-archive"
            }
          }
        ]
      }
    ]
  },
  {
    path: "/pinghu-ehs/promotion-training",
    component: Layout,
    redirect: "/pinghu-ehs/promotion-training/course-center",
    name: "PingHuEhsPromotionTraining",
    meta: {
      title: "宣传培训",
      icon: "el-icon-reading"
    },
    children: [
      {
        path: "course-center",
        name: "PingHuEhsPtCourseCenter",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/course-center/index.vue"
          ),
        meta: { title: "课程中心", icon: "el-icon-notebook-2" }
      },
      {
        path: "course-center/create",
        name: "PingHuEhsPtCourseCreate",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/course-center/course-form.vue"
          ),
        meta: {
          title: "创建课程",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/course-center"
        }
      },
      {
        path: "course-center/edit/:id",
        name: "PingHuEhsPtCourseEdit",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/course-center/course-form.vue"
          ),
        meta: {
          title: "编辑课程",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/course-center"
        }
      },
      {
        path: "course-center/detail/:id",
        name: "PingHuEhsPtCourseDetail",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/course-center/course-detail.vue"
          ),
        meta: {
          title: "课程详情",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/course-center"
        }
      },
      {
        path: "course-center/learn/:id",
        name: "PingHuEhsPtCourseLearn",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/course-center/course-learn.vue"
          ),
        meta: {
          title: "课程学习",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/course-center"
        }
      },
      {
        path: "course-center/exam/:courseId/:examId",
        name: "PingHuEhsPtOnlineExam",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/course-center/online-exam.vue"
          ),
        meta: {
          title: "在线考试",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/course-center"
        }
      },
      {
        path: "course-center/my-courses",
        name: "PingHuEhsPtMyCourses",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/course-center/my-courses.vue"
          ),
        meta: {
          title: "我的课程",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/course-center"
        }
      },
      {
        path: "course-center/exam-record/:id",
        name: "PingHuEhsPtExamRecordDetail",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/course-center/exam-record-detail.vue"
          ),
        meta: {
          title: "考试记录详情",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/course-center"
        }
      },
      {
        path: "courseware-library",
        name: "PingHuEhsPtCoursewareLibrary",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/courseware-library/index.vue"
          ),
        meta: { title: "课件库", icon: "el-icon-folder" }
      },
      {
        path: "courseware-library/upload",
        name: "PingHuEhsPtCoursewareUpload",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/courseware-library/upload.vue"
          ),
        meta: {
          title: "上传课件",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/courseware-library"
        }
      },
      {
        path: "courseware-library/preview/:id",
        name: "PingHuEhsPtCoursewarePreview",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/courseware-library/preview.vue"
          ),
        meta: {
          title: "课件预览",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/courseware-library"
        }
      },
      {
        path: "question-center",
        name: "PingHuEhsPtQuestionCenter",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/question-center/index.vue"
          ),
        meta: { title: "试题中心", icon: "el-icon-edit-outline" }
      },
      {
        path: "question-center/create",
        name: "PingHuEhsPtQuestionCreate",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/question-center/create.vue"
          ),
        meta: {
          title: "创建试题",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/question-center"
        }
      },
      {
        path: "question-center/paper-assemble",
        name: "PingHuEhsPtPaperAssemble",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/question-center/paper-assemble.vue"
          ),
        meta: {
          title: "手动组卷",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/question-center"
        }
      },
      {
        path: "question-center/paper-preview/:id",
        name: "PingHuEhsPtPaperPreview",
        component: () =>
          import(
            "@/views/PingHu-EHS/promotion-training/question-center/paper-preview.vue"
          ),
        meta: {
          title: "试卷预览",
          hidden: true,
          activeMenu: "/pinghu-ehs/promotion-training/question-center"
        }
      }
    ]
  },
  {
    path: "/pinghu-ehs/statistics-analysis",
    component: Layout,
    redirect: "/pinghu-ehs/statistics-analysis/risk-control-analysis",
    name: "PingHuEhsStatisticsAnalysis",
    meta: {
      title: "统计分析",
      icon: "el-icon-s-data"
    },
    children: [
      {
        path: "risk-control-analysis",
        name: "PingHuEhsSaRiskControl",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/risk-control-analysis/index.vue"
          ),
        meta: { title: "风险管控分析", icon: "el-icon-pie-chart" }
      },
      {
        path: "hazard-governance-analysis",
        name: "PingHuEhsSaHazardGovernance",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/hazard-governance-analysis/index.vue"
          ),
        meta: { title: "隐患治理分析", icon: "el-icon-data-analysis" }
      },
      {
        path: "work-management-analysis",
        name: "PingHuEhsSaWorkManagement",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/work-management-analysis/index.vue"
          ),
        meta: { title: "作业管理分析", icon: "el-icon-s-marketing" }
      },
      {
        path: "education-training-analysis",
        name: "PingHuEhsSaEducationTraining",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/education-training-analysis/index.vue"
          ),
        meta: { title: "教育培训分析", icon: "el-icon-s-management" }
      },
      {
        path: "education-training-analysis/individual-profile/:id",
        name: "PingHuEhsSaIndividualProfile",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/education-training-analysis/individual-profile.vue"
          ),
        meta: {
          title: "一人一档培训分析",
          hidden: true,
          activeMenu:
            "/pinghu-ehs/statistics-analysis/education-training-analysis"
        }
      },
      {
        path: "duty-analysis",
        name: "PingHuEhsSaDuty",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/duty-analysis/index.vue"
          ),
        meta: { title: "履职分析", icon: "el-icon-s-check" }
      },
      {
        path: "related-party-analysis",
        name: "PingHuEhsSaRelatedParty",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/related-party-analysis/index.vue"
          ),
        meta: { title: "相关方分析", icon: "el-icon-s-custom" }
      },
      {
        path: "emergency-analysis",
        name: "PingHuEhsSaEmergency",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/emergency-analysis/index.vue"
          ),
        meta: { title: "应急分析", icon: "el-icon-bell" }
      },
      {
        path: "accident-analysis",
        name: "PingHuEhsSaAccident",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/accident-analysis/index.vue"
          ),
        meta: { title: "事故分析", icon: "el-icon-warning" }
      },
      {
        path: "enterprise-archive-analysis",
        name: "PingHuEhsSaEnterpriseArchive",
        component: () =>
          import(
            "@/views/PingHu-EHS/statistics-analysis/enterprise-archive-analysis/index.vue"
          ),
        meta: { title: "一企一档分析", icon: "el-icon-office-building" }
      }
    ]
  }
];
