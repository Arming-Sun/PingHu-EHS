import IdentityCodeValid from "./validateIdentity";

// 验证手机号
export function validatePhone(rule, value, callback) {
  if (!value && value !== 0) {
    callback();
    return;
  }
  const reg = /(^1[3-9][0-9]{9}$)|(^0\d{2,3}-\d{7,8}$)/;
  if (!reg.test(value)) {
    callback(new Error("请输入正确的手机号"));
  } else {
    callback();
  }
}

/* 详细校验身份证号码 */
export function validateRealIdNo(rule, value, callback) {
  if (IdentityCodeValid(value) || value === "") {
    callback();
  } else {
    callback(new Error("请输入正确的身份证号码"));
  }
}

// 身份证号
export function checkIDcard(rule, value, callback) {
  const reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;

  if (!reg.test(value)) {
    callback(new Error("请输入正确的身份证号"));
  } else {
    callback();
  }
}
