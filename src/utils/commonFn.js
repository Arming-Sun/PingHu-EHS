import commonApi from "@/api/door/common";

// 字典项查询;
export const fetchDicList = (code, optionsName, that) => {
  commonApi.queryDICList(code).then(res => {
    that[optionsName] = res.data;
  });
};
