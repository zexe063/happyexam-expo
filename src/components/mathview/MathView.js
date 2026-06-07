import { View } from "react-native";
import { useState } from "react";
import { WebView } from "react-native-webview"


export default function MathView ({ content, color = '#000', fontSize = 16, style }){
 
  const [webViewHeight, setWebViewHeight] = useState(0)

const processContent = (c)=>{
     if(/\<br>/.test(c)){
      const result =  c.split("<br>").map((item)=>{
       return  `<p>${item}</p>`
       })
       return result.join("")
     }
     else return `<p>${c}</p>`
  }

  
  const  htmlcode = `
  <!DOCTYPE html>
  <html lang="eng">
  <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
       <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
        <script src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js"></script>
      <style>

      *{
      margin:0;
      padding:0;
      box-sizing:border-box;
      }
      .container{
         display:flex;
         flex-direction:column;
         gap:10px
        
      }

      .katex {
      font-size:${fontSize}px !important
      }
      </style>
  </head>
  <body>
  <div class="container"></div>

  <script>
 const container =   document.querySelector(".container")
 container.innerHTML = ${JSON.stringify(processContent(content))}
 
   renderMathInElement(container, {
    delimiters: [
              {left: "$$", right: "$$", display: false},
              {left: "$", right: "$", display: false}
            ],
   throwOnError:false
   })

   const observer = new ResizeObserver((entries) => { 
            // Add a tiny bit of buffer (e.g., 5px) to prevent strict cutoff
            const height = document.body.scrollHeight; 
            window.ReactNativeWebView.postMessage(height.toString());
        });
        
        observer.observe(document.body);
 </script>
  </body>
  </html>
  `

  return (
    <View style={[{height:webViewHeight || 20},style]}>
      <WebView 
       source={{html:htmlcode}}
       onMessage={(e)=> setWebViewHeight(Number(e.nativeEvent.data))}
       style={{ backgroundColor: 'transparent' }}
       allowFileAccess={true}
       allowFileAccessFromFileURLs={true}
       originWhitelist={['*']}

       showsVerticalScrollIndicator={false}
      >
        
      </WebView>
    </View>
  )
};


