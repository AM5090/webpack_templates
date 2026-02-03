const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

const modeType = process.env.NODE_ENV || "production";

module.exports = {
  mode: modeType, // режим разработки
  entry: "./src/script.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.[contenthash].js" // хэшируем название файла для обновления на проде
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html", // создает index.html из шаблона и подставляет имя выходного .js файла с хэшированным именем
      cache: false,                 // отключаем кэширование для HMR
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'), // нужно для wb 5+
    },
    open: true, // автоматом открывает в браузере
    hot: true, // hmr для js + css
    watchFiles: ['src/**/*.html'] // hmr для html
  }
}