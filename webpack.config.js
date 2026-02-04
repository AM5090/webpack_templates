import path from "path";
import { fileURLToPath } from 'url';
import HtmlWebpackPlugin from "html-webpack-plugin";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); // аналог __dirname для ES модулей

const modeType = process.env.NODE_ENV || "production";

export default {
  mode: modeType, // режим разработки
  entry: "./src/script.tsx",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.[contenthash].js", // хэшируем название файла для обновления на проде
    clean: true, // очистить dist перед сборкой
  },
  module: {
    rules: [{
      test: /\.(js|jsx)$/, // обрабатываем js и jsx файлы через babel-loader, исключаем node_modules
      exclude: /node_modules/,
      use: {
        loader: "babel-loader"
      }
    }, {
      test: /\.(ts|tsx)$/, // обрабатываем ts и tsx
      exclude: /node_modules/,
      use: "ts-loader"
    }, {
      test: /\.s[ac]ss$/i,  // test: /\.css$/, // обрабатываем css и scss
      use: ["style-loader", "css-loader", "sass-loader"]
    }, {
      test: /\.(png|svg|jpg|jpeg|gif)$/i, // Изображения
      type: 'asset/resource',
    }, {
      test: /\.(woff|woff2|eot|ttf|otf)$/i, // Шрифты
      type: 'asset/resource',
    }]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html", // создает index.html из шаблона и подставляет имя выходного .js файла с хэшированным именем
      cache: false,                 // отключаем кэширование для HMR
    }),
  ],
  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js"], // для автоматического дополнения расширений файлов при импорте
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'), // нужно для wb 5+
    },
    open: true, // автоматом открывает в браузере
    hot: true, // hmr для js + css
  }
}