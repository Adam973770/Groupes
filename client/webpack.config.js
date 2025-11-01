const path = require('path');
const webpack = require('webpack');

const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require("copy-webpack-plugin");

const PRODUCTION = true;

module.exports = {
  entry: {
    groups : path.resolve(__dirname, 'src/javascripts/groups.js'),
    students : path.resolve(__dirname, 'src/javascripts/students.js')
  },
  output: {
    path: path.resolve(__dirname, '../server/public'),
    filename: 'javascripts/[name]-bundle.js'
  },
  mode : (PRODUCTION ? 'production' : 'development'),

  devServer: {
    static: {
      directory: path.resolve(__dirname, '../server/public'),
    },
    host: 'localhost',
    port : 3000,
    open : true,
    hot: true
  },


  module: {
    rules: [
      {
        test: /\.m?js*/,
        exclude: /(node_modules)/,
        use: {
          loader: 'babel-loader',
          options: {
          }
        }
      },
      {
        test: /\.css$/,
        use: [
          { loader: 'style-loader' },
          { loader: 'css-loader' }
        ]
      },
      {
        test: /\.(png|jpg|gif)/i,
        use: [
          {
            loader: 'file-loader',
            options: {
              name: '[name].[ext]',
              outputPath: 'images'
            }
          }
        ]
      }
    ]
  },

  plugins: [
    new webpack.ProgressPlugin(),
    new HtmlWebpackPlugin({
      template: "./src/html/groups.html",
      filename: "./groups.html",
      chunks : ['groups']
    }),
    new HtmlWebpackPlugin({
      template: "./src/html/students.html",
      filename: "./students.html",
      chunks : ['students']
    }),
    new CopyPlugin({
      patterns: [
        {
          context: path.resolve(__dirname, "src", "images"),
          from: '**/*', 
          to: 'images/[name][ext]', 
          noErrorOnMissing: true
        },
        {
          context: path.resolve(__dirname, "src", "html"),
          from: '**/*.html',
          to: 'html/[name].html',
          noErrorOnMissing: true
        },
        {
          context: path.resolve(__dirname, "vendor"),
          from: '**/*.js',
          to: 'vendor',
          noErrorOnMissing: true
        },
        {
          context: path.resolve(__dirname, "src", "style"),
          from: '**/*',
          to: 'style/[name][ext]',
          noErrorOnMissing: true
        }
      ]
    })
  ]
};
