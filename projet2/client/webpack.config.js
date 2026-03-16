const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require("copy-webpack-plugin");
const PRODUCTION = true;
module.exports = {
  entry: path.resolve(__dirname, './src/scripts/main.js'),
  output: {
    path: path.resolve(__dirname, '../server/public'),
    filename: 'scripts/bundle.js'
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
      template: "./src/index.html",
      filename: "./index.html"
    }),
    new CopyPlugin({
      patterns: [
        {
          context: path.resolve(__dirname, "src"),
          from: '**/*.html',
          to: path.resolve(__dirname, '../server/public'),
          globOptions: {ignore: ['**/index.html']},
          noErrorOnMissing: true
        },
        {
          context: path.resolve(__dirname, "src", "images"),
          from: '**/*',
          to: path.resolve(__dirname, '../server/public/images'),
          noErrorOnMissing: true
        },
        {
          context: path.resolve(__dirname, "src", "style"),
          from: '**/*',
          to: path.resolve(__dirname, '../server/public/style'),
          noErrorOnMissing: true
        }
      ]
    })
  ]
};