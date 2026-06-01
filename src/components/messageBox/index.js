import Vue from "vue";
import website from "@/config/website";
import messageBox from "./index.vue";
let messageBoxConstructor = Vue.extend(messageBox);
let themessageBox = function(dialog) {
  dialog["visible"] = true;
  return new Promise((res, rej) => {
    //promise封装，ok执行resolve，no执行rejectlet
    let messageBoxDom = new messageBoxConstructor({
      el: document.createElement("div")
    });
    document.body.appendChild(messageBoxDom.$el); //new一个对象，然后插入body里面
    messageBoxDom.dialog = { ...messageBoxDom.dialog, ...dialog }; //为了使messageBox的扩展性更强，这个采用对象的方式传入，所有的字段都可以根据需求自定义
  });
};
export default themessageBox;
