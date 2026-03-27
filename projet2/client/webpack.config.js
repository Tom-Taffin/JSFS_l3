const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require("copy-webpack-plugin");
const PRODUCTION = false;
module.exports = {
  entry: {
    login: './src/scripts/login.js',
    register: './src/scripts/register.js',
    sellApp: './src/scripts/sellApp.js',
  },
  output: {
    path: path.resolve(__dirname, '../server/public'),
    filename: 'scripts/[name].bundle.js'
  },
  mode :  (PRODUCTION ? 'production' : 'development'),
  devtool : (PRODUCTION ? undefined : 'eval-source-map'),

  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          { loader: 'style-loader' },
          { loader: 'css-loader' }
        ]
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/login.html',
      filename: 'login.html',
      chunks: ['login'],
    }),
    new HtmlWebpackPlugin({
      template: './src/register.html',
      filename: 'register.html',
      chunks: ['register'],
    }),
    new HtmlWebpackPlugin({
      template: "./src/sellApp.html",
      filename: "./sellApp.html",
      chunks: ['sellApp'],
    }),
    new CopyPlugin({
      patterns: [
        {
          context: path.resolve(__dirname, "src", "images"),
          from: '**/*',
          to: path.resolve(__dirname, '../server/public/images'),
          noErrorOnMissing: true
        },
        {
          context: path.resolve(__dirname, "src", "styles"),
          from: '**/*',
          to: path.resolve(__dirname, '../server/public/styles'),
          noErrorOnMissing: true
        }
      ]
    })
  ]
};