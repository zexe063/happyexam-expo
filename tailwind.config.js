/** @type {import('tailwindcss').Config} */
module.exports = {

  content: ["./App.{js,jsx,ts,tsx}",   "./src/**/*.{js,jsx,ts,tsx}", ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {

      spacing:{
      9:"36px",
      10:"40px", 
      11:"44px",
      12:"48px",
      13:"52px",
      14:"56px",
      15:"60px",
      16:"64px",
      19:"76px",
      26:"102px",
      28:"112px",
      29:"116px",
      39:"156px",
      40:"160px",
      43:"172px"
      },
      width:{
        '3/10':"30%",
         '4.5/10':"45%",
        '9/10':"90%",
        '9.5/10':"95%",
      },

      height:{
        "34px":"34px"
      },
  
      borderWidth:{
        1.5:"1.5px",
        2:"2px"

      },
  colors:{

 gray: {
  50: "#fbf5f5", 
  A50: "#f7f3f3", 
  100:"#f2f2f2",
  A100: "#f1efef",  
  B100: "#eeeded",
  200 : "#e5e5e5",
  300:"DFA2A2",
  400:"#B1A3A3",
  A400:"#A58D8D",
  600:"#666666",
  950:"#0000001a"

},

green: {
  100:"#e8fdee",
  200: "#d4f5dd", 
  300:"#92e3a7",             
  400: "#61d17f",             
  500: "#34cd67",             
  600: "#29cc57",
  A600: "#05d674",
  B600: "#54cd09",            
  700: "#13a33f",              
  A700: "#58a700",             
  B700: "#009b2b",      
  900:"#DCF0DC"      
},

 red: {
  400: "#ed4848",             
  500: "#e14b4b",            
  A500: "#f24e23",              
  B500: "#d32f2f",        
  600: "#BB7219",     
},

 blue: {
  50: "#f1faff",          
  A50: "#f3f4f7",              
  100: "#e0e7fd",             
  400: "#6875f9",              
  A400: "#5488f9",             
  B400: "#456dff",             
  500: "#375ce3",              
  A500: "#033dfc",    
  B500:"#1cb0f6",       
  600: "#0414c8",             
  700:"#213c9e", 
  900: "#083156",              
  950: "#041326"

     },

     sky:{
      400:"#2DBCF5"
     },
        
 yellow:{
  500: "#ffc107",
  600:"#C3950B"
 },
 black:{
  950:"#000000",
  800:"#473C3C",
 }

 },
 fontFamily:{
  "cofosansRegular":['cofosans-regular'],
  "cofosansMedium":['cofosans-medium'],
  "cofosansBold":['cofosans-bold']
 }
    },
  },
  plugins: [],
}
