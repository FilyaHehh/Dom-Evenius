const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

// Страницы сайта: src/<имя>.html -> docs/<имя>.html
const pages = ['index', 'museum', 'cafe', 'history', 'news', 'afisha'];

module.exports = {
  entry: { main: './src/js/main.js' },
  output: {
    path: path.resolve(__dirname, 'docs'), // GitHub Pages отдаёт папку /docs
    filename: 'js/[name].js',
    publicPath: 'auto',
    clean: true,
  },
  module: {
    rules: [
      { test: /\.css$/i, use: [MiniCssExtractPlugin.loader, 'css-loader'] },
      { test: /\.(woff2?|ttf)$/i, type: 'asset/resource', generator: { filename: 'fonts/[name][ext]' } },
    ],
  },
  plugins: [
    ...pages.map(
      (name) =>
        new HtmlWebpackPlugin({
          template: `./src/${name}.html`,
          filename: `${name}.html`,
          inject: 'body',
          minify: false,
        })
    ),
    new MiniCssExtractPlugin({ filename: 'css/style.css' }),
    // картинки подключены в HTML напрямую, поэтому просто копируем папку
    new CopyWebpackPlugin({ patterns: [{ from: 'src/img', to: 'img' }] }),
  ],
  performance: { hints: false },
  devServer: {
    static: { directory: path.resolve(__dirname, 'src') },
    port: 3000,
    hot: false,
  },
};
