const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: [
    'vuetify'
  ],
  devServer: {
    proxy: "http://localhost:5000"
    // proxy: {
    //   "/api/": {
    //     target: "http://localhost:5000/api/post",
    //     logLevel: "debug"
    //   }
    // }
    // proxy: {
    //   "^/api/post": {
    //     target: "http://localhost:5000",
    //     changeOrigin: true,
    //     logLevel: "debug",
    //     pathRewrite: { "^/api/post": "/" }
    //   }
    // }
  }
})
