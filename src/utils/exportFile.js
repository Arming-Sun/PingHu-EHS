export function exportFile(file, fileName, writeTime) {
  // 兼容IE浏览器
  if (!!window.ActiveXObject || "ActiveXObject" in window) {
    const blob = new Blob([file], { type: "application/vnd.ms-excel" });
    window.navigator.msSaveOrOpenBlob(blob, fileName);
  } else {
    const objectUrl = window.URL.createObjectURL(new Blob([file]));
    const link = document.createElement("a");
    link.download = writeTime ? getDate() + fileName : fileName;
    link.href = objectUrl;
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
    }, 3000);
  }
}

export function downFile(url, fileName, writeTime) {
  let link = document.createElement("a"); // 创建a标签
  link.style.display = "none";

  fetch(url)
    .then(res => res.blob())
    .then(blob => {
      link.href = URL.createObjectURL(blob);
      link.download = writeTime ? getDate() + fileName : fileName;

      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
      }, 3000);
    });
}

//  获取当前日期
function getDate() {
  let myDate = new Date();
  let year = myDate.getFullYear();
  let date = myDate.getDate();
  let month = myDate.getMonth() + 1;

  date = date < 10 ? "0" + date : date;
  month = month < 10 ? "0" + month : month;

  let today = year + "" + month + "" + date;
  console.log(year, date, month, today);
  return today;
}
