
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins:[
      [
        "module-resolver",
        {
          root:["./"],
          alias:{
            "@":"./",
            "@assetIcons":"./assets/icons",
            "@auth":"./src/auth",
            "@components":"./src/components",
            "@constant":"./src/constant",
            "@navigation":"./src/navigation",
            "@screens":"./src/screens",
            "@slices":"./src/slices",
            "@service":"./src/service",
            "@utils":"./src/utils",
            "@svgicon":"./src/svgicon",
            "@animation":"./src/animations"

          }
        }
      ]
    ]
  };
};