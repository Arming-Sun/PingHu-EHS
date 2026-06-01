// 生产环境 去掉调试
const prodPlugins = ['@babel/plugin-proposal-optional-chaining', '@babel/plugin-proposal-nullish-coalescing-operator'];
// if (process.env.NODE_ENV === 'production') {
// 	prodPlugins.push('transform-remove-console');
// }
module.exports = {
    presets: ['@vue/cli-plugin-babel/preset'],
    plugins: [...prodPlugins]
};
