// webpack.config.js
import { type } from "node:os";
import path from "node:path";
import test from "node:test";

export default {
  mode: "development",
  entry: "./src/index.html",
  output: {
    module: true,
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
  // enable webpack dev server
  // set eval source map as a devtool to add a source map
  // the source map takes errors in the dist files and references lines and files in the src files
  devtool: "eval-source-map",
  // make sure that webpack-dev-server is watching the index.html file so all src changes will refresh the website
  devServer: {
    watchFiles: ["./src/index.html"],
  },
  module: {
    // allows images to be imported and used by javascript in webpack
    rules: [
      {
        test: "/\.(png|svg|jpg|jpeg|gif)$/i",
        type: "asset/resource",
      },
    ],
  },
};
