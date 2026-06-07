


import { icons } from "./assets"


const {english, hindi, tenth, youtube, instagram, google, family, time, premiumHeart, premiumNotes, premiumVideo} = icons


 export  const onboardingInfo=  [
     {
        type:"mascot",
        label:"Hey i'm Kms!",
        optionSelectedIndex:1
     },
   
        {
            type:"mcq",
            ask:"Select you langauge", 
            key:"language",
             element:[
                {label:"english",icon:english},
                {label:"hindi",icon:hindi}
            ],
            
         optionSelectedIndex:null
        },

        {   
             type:"mcq",
            ask:"Select you class", 
             key:"class_name",
             element:[
                {label:"10", icon:tenth}
            ],
           optionSelectedIndex:null
        },
        {    type:"mcq",
            ask:"Where from you hear", 
            key:"heardFrom", 
            element:[
            {label:"Youtube", icon:youtube}, 
            {label:"Facebook/Instagram", icon:instagram},
            {label:"Google Search" , icon: google},
            {label:"Freinds/Family", icon: family}

        ],
         optionSelectedIndex:null
        
    },
        {
          type:"mcq",
         ask:"How much time you spent",
         key:"time",
         element:[
            {label:"5 min",  icon: time },
            {label:"10 min", icon: time },
            {label:"15 min", icon: time },
            {label:"10 min", icon: time }
         ],
          optionSelectedIndex:null
        }
    ]



    export const signgupInfo = [

         {
            ask:"How old are you",
            label:"Age",
            inputMode:"numeric",
            rules:{
                required:'This field is required', 
                min:{value:14, message:"age should be greater than 14"}, 
                max:{value:100, message:"age must be less than 100"}
            }
        },

        {
            ask:"What your first name?",
            inputMode:"text",
            label:"Firstname",
           rules:{required:"This field is required"} 

        },
         {
            ask:"What your last name?",
            label:"Lastname",
            inputMode:"text",
            rules:{required:"This field is required"} 
        },

        {
            ask:"Enter your email",
            label:"Email",
            inputMode:"email",
            rules:{
                required:'This field is required' ,
                 pattern:{value:/^\w+\@[a-zA-Z]+\.[a-zA-Z]{2,}$/gm, message:"please enter valid email"}
        }

        },

        {
            ask:"Create your password",
            "label":"Password",
            inputMode:"text",
            rules:{
                required:'This field is required', 
                minLength:{value:6, message:"password should be lentgth  of 6"}
            }
        }
       
    ]

     export const loginInfo = [

        {
            id:1,
            placeHolder:"Email",
            label:"email",
            inputMode:"email",
            rules:{
                required:'This field is required' ,
                 pattern:{value:/^\w+\@[a-zA-Z]+\.[a-zA-Z]{2,}$/gm, message:"please enter valid email"}
        }

        },

        {   id:2,
            placeHolder:"Password",
            "label":"password",
            inputMode:"text",
            rules:{
                required:'This field is required', 
                minLength:{value:6, message:"password should be lentgth  of 6"}
            }
        }
       
    ]


   
    export const streakInfo = [
        {
              day:"W",
              isCompleted:true
        },
         {
              day:"Th",
            isCompleted:true
        },
         {
              day:"Fr",
              isCompleted:false
        },
         {
              day:"Sa",
              isCompleted:false
        },
         {
              day:"S",
              isCompleted:false
        }
    ]

    export const subscripionInfo=[
        {
            icon:premiumHeart,
            label:"Unlimited Hearts"
        },

        {
            icon:premiumNotes,
            label:"Comprehensive notes"
        },
        
            {
            icon:premiumVideo,
            label:"Ad-free experience"
        },
        
    ]



 export const reportInfo = [
    {id:0, value:{english:"Duplicate question", hindi:"प्रश्न दोहराया गया "} },
    {id:1, value:{english:"Wrong question", hindi:"गलत प्रश्न है "} },
    {id:2, value:{english:"Explanation wrong", hindi:"व्याख्या गलत है "} },
    {id:3, value:{english:"Explanation not clear", hindi:"व्याख्या स्पष्ट नहीं है "} },
    {id:4, value:{english:"Option not clear", hindi:"विकल्प स्पष्ट नहीं है "} },
    {id:5, value:{english:"Answer is incorrect", hindi:"उत्तर गलत है "} },
]


 