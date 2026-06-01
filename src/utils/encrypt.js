/**
 * 加密展示敏感信息
 * @param {string} value 需要加密的值
 * @param {string} type 加密类型：phone-手机号，email-邮箱，name-姓名，idcard-身份证
 * @returns {string} 加密后的值
 */
export function encryptSensitive(value, type) {
  if (!value) return "";

  switch (type) {
    case "phone":
      return value.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
    case "email": {
      const [username, domain] = value.split("@");
      return `${username.charAt(0)}***@${domain}`;
    }
    case "name":
      return value.length > 2
        ? `${value.charAt(0)}${"*".repeat(value.length - 2)}${value.charAt(
            value.length - 1
          )}`
        : `${value.charAt(0)}*`;
    case "idcard":
      return value.replace(/(\d{4})\d{10}(\d{4})/, "$1**********$2");
    default:
      return value;
  }
}

/**
 * 解密显示完整信息（需要权限验证）
 * @param {string} value 需要解密的值
 * @param {boolean} hasPermission 是否有权限查看
 * @returns {string} 解密后的值
 */
export function decryptSensitive(value, hasPermission) {
  return hasPermission ? value : "无权限查看";
}
