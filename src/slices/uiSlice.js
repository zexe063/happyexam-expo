

import  {createAsyncThunk, createSlice, isRejectedWithValue} from "@reduxjs/toolkit"
import axios from "@service/api";




export const getCourse = createAsyncThunk(
    "getCourse",
  async(arg, {rejectWithValue})=>{
      try{
        const response = await axios.get("/course/10");
      return response
      }
      catch(err){
    return rejectWithValue(err);
      }
  }
)


export const  getLevel = createAsyncThunk(
  "getLevel",
  async(getLevelData , {rejectWithValue})=>{
  try{
    const  response = await axios.get(`/level/${getLevelData.class_name}/${getLevelData.subject_name.english}/${getLevelData.chapter_name.english}`);
    return response
  }
  catch(err){
   return  rejectWithValue(err)
  }

  }
)


export const getQuestion = createAsyncThunk(
  "getQuestions",
  async(getQuestionData, {rejectWithValue})=>{
  try{  
  const response = await axios.get(`/question/${getQuestionData?.class_name}/${getQuestionData.subject_name?.english}/${getQuestionData.chapter_name?.english}/${getQuestionData?.level_number}`);
   return response

  }
  catch(err){
    console.log(err)
    return rejectWithValue(err)
  }
  }
)


export const reportQuestion = createAsyncThunk(
    "reportQuestion",
    async(reportData, {rejectWithValue})=>{
       try{
         const  response = await axios.post("/ReportQuestion", reportData);
         return response;
       }
       catch(err){
        return rejectWithValue(err)
       }
    }
)

const uiSlice = createSlice({
    name:"ui",
    initialState:{
        loading:false,
        loadingReport:false,
        isNetworkError:false,
        isServerError:false,
        error: null,
        chapters:[],
        levels:[],
        questions:[
        {
            "_id": "696fd57b64294a3c550d2f40",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "Which of the following expressions is a polynomial?",
                "hindi": "निम्नलिखित में से कौन सा व्यंजक एक बहुपद है?"
            },
            "option": {
                "english": [
                    "$x^2 + 3\\sqrt{x} - 2$",
                    "$x^3 - 4x + 1$",
                    "$x^{-2} + 5x$",
                    "$\\frac{1}{x} + 2$"
                ],
                "hindi": [
                    "$x^2 + 3\\sqrt{x} - 2$",
                    "$x^3 - 4x + 1$",
                    "$x^{-2} + 5x$",
                    "$\\frac{1}{x} + 2$"
                ]
            },
            "answer": 1,
            "image": null,
            "medium": "easy",
            "explanation": {
                "english": "A polynomial must have non-negative integer exponents. <br> Option 1 has $\\sqrt{x}$ (exponent $\\frac{1}{2}$). <br> Option 3 has $x^{-2}$. <br> Option4 has $\\frac{1}{x}$ ($x^{-1}$). <br> Only Option 2 ($x^3 - 4x + 1$) has all whole number exponents.",
                "hindi": "एक बहुपद में चर की घातें गैर-ऋणात्मक पूर्णांक होनी चाहिए। <br> विकल्प 1 में $\\sqrt{x}$ (घात $\\frac{1}{2}$) है। <br> विकल्प 3 में $x^{-2}$ है। <br> विकल्प 4 में $\\frac{1}{x}$ ($x^{-1}$) है। <br> केवल विकल्प 2 ($x^3 - 4x + 1$) में सभी पूर्ण संख्या घातें हैं।",
                "_id": "696fd57b64294a3c550d2f41"
            },
            "solution": null,
            "__v": 0,
            isAttempt:false,
            optionSelectedIndex : null,
            "createdAt": "2026-01-20T19:20:28.006Z",
            "updatedAt": "2026-01-20T19:20:28.006Z"
        },
        {
            "_id": "696fd57b64294a3c550d2f42",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "The degree of a non-zero constant polynomial is:",
                "hindi": "एक गैर-शून्य अचर बहुपद की घात होती है:"
            },
            "option": {
                "english": [
                    "$0$",
                    "$1$",
                    "$2$",
                    "Undefined"
                ],
                "hindi": [
                    "$0$",
                    "$1$",
                    "$2$",
                    "अपरिभाषित"
                ]
            },
            "answer": 0,
            "image": null,
            "medium": "easy",
            "explanation": {
                "english": "A non-zero constant polynomial is of the form $P(x) = c = c \\cdot x^0$ ($c \\neq 0$). Its degree is $0$.",
                "hindi": "एक गैर-शून्य अचर बहुपद $P(x) = c = c \\cdot x^0$ ($c \\neq 0$) के रूप में होता है। इसकी घात $0$ है।",
                "_id": "696fd57b64294a3c550d2f43"
            },
            "solution": null,
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
             isAttempt:false,
            optionSelectedIndex : null,
        },
        {
            "_id": "696fd57b64294a3c550d2f44",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "A polynomial of degree $2$ is called a:",
                "hindi": "घात $2$ वाले बहुपद को क्या कहा जाता है?"
            },
            "option": {
                "english": [
                    "Linear Polynomial",
                    "Cubic Polynomial",
                    "Quadratic Polynomial",
                    "Zero Polynomial"
                ],
                "hindi": [
                    "रैखिक बहुपद",
                    "त्रिघात बहुपद",
                    "द्विघात बहुपद",
                    "शून्य बहुपद"
                ]
            },
            "answer": 2,
            "image": null,
            "medium": "easy",
            "explanation": {
                "english": "A polynomial of degree $2$ is called a Quadratic Polynomial.",
                "hindi": "घात $2$ वाले बहुपद को द्विघात बहुपद कहा जाता है।",
                "_id": "696fd57b64294a3c550d2f45"
            },
            "solution": null,
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
             isAttempt:false,
            optionSelectedIndex : null,
        },
        {
            "_id": "696fd57b64294a3c550d2f46",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "In the polynomial $5x^3 - 7x^2 + 4x - 9$, the coefficient of $x^2$ is:",
                "hindi": "बहुपद $5x^3 - 7x^2 + 4x - 9$ में $x^2$ का गुणांक है:"
            },
            "option": {
                "english": [
                    "$5$",
                    "$7$",
                    "$4$",
                    "$-7$"
                ],
                "hindi": [
                    "$5$",
                    "$7$",
                    "$4$",
                    "$-7$"
                ]
            },
            "answer": 3,
            "image": null,
            "medium": "easy",
            "explanation": {
                "english": "The term containing $x^2$ is $-7x^2$, so the coefficient is $-7$.",
                "hindi": "$x^2$ वाला पद $-7x^2$ है, इसलिए गुणांक $-7$ है।",
                "_id": "696fd57b64294a3c550d2f47"
            },
            "solution": null,
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
             isAttempt:false,
            optionSelectedIndex : null,
        },
        {
            "_id": "696fd57b64294a3c550d2f48",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "Which of the following is a linear polynomial?",
                "hindi": "निम्नलिखित में से कौन सा एक रैखिक बहुपद है?"
            },
            "option": {
                "english": [
                    "$x^2 + x$",
                    "$\\sqrt{3}x + 5$",
                    "$x^3 + 1$",
                    "$x^{-1} + 1$"
                ],
                "hindi": [
                    "$x^2 + x$",
                    "$\\sqrt{3}x + 5$",
                    "$x^3 + 1$",
                    "$x^{-1} + 1$"
                ]
            },
            "answer": 1,
            "image": null,
            "medium": "easy",
            "explanation": {
                "english": "A linear polynomial has degree $1$. $\\sqrt{3}x + 5$ has degree $1$ (power of $x$ is $1$).",
                "hindi": "एक रैखिक बहुपद की घात $1$ होती है। $\\sqrt{3}x + 5$ की घात $1$ ($x$ की शक्ति $1$) है।",
                "_id": "696fd57b64294a3c550d2f49"
            },
            "solution": null,
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
              isAttempt:false,
            optionSelectedIndex : null,
        },
        {
            "_id": "696fd57b64294a3c550d2f4a",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "What is the maximum number of zeroes a polynomial of degree $n$ can have?",
                "hindi": "$n$ घात वाले बहुपद के अधिकतम कितने शून्यक हो सकते हैं?"
            },
            "option": {
                "english": [
                    "$n - 1$",
                    "$n + 1$",
                    "$n$",
                    "Infinite"
                ],
                "hindi": [
                    "$n - 1$",
                    "$n + 1$",
                    "$n$",
                    "अनंत"
                ]
            },
            "answer": 2,
            "image": null,
            "medium": "easy",
            "explanation": {
                "english": "A polynomial of degree $n$ can have at most $n$ zeroes.",
                "hindi": "$n$ घात वाले बहुपद के अधिकतम $n$ शून्यक हो सकते हैं।",
                "_id": "696fd57b64294a3c550d2f4b"
            },
            "solution": null,
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
             isAttempt:false,
            optionSelectedIndex : null,
        },
        {
            "_id": "696fd57b64294a3c550d2f4c",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "Find the value of the polynomial $P(x) = x^2 - x + 1$ at $x = -1$.",
                "hindi": "बहुपद $P(x) = x^2 - x + 1$ का $x = -1$ पर मान ज्ञात कीजिए।"
            },
            "option": {
                "english": [
                    "$3$",
                    "$1$",
                    "$-1$",
                    "$0$"
                ],
                "hindi": [
                    "$3$",
                    "$1$",
                    "$-1$",
                    "$0$"
                ]
            },
            "answer": 0,
            "image": null,
            "medium": "easy",
            "explanation": null,
            "solution": [
                {
                    "step": 1,
                    "terms": {
                        "english": "Substitute",
                        "hindi": "मान रखें"
                    },
                    "value": {
                        "image": null,
                        "calculation": {
                            "english": "Put $x = -1$ in $P(x) = x^2 - x + 1$.",
                            "hindi": "$P(x) = x^2 - x + 1$ में $x = -1$ रखें।"
                        }
                    },
                    "_id": "696fd57b64294a3c550d2f4d"
                },
                {
                    "step": 2,
                    "terms": {
                        "english": "Calculate",
                        "hindi": "गणना"
                    },
                    "value": {
                        "image": null,
                        "calculation": {
                            "english": "$P(-1) = (-1)^2 - (-1) + 1$. <br> $P(-1) = 1 + 1 + 1 = 3$.",
                            "hindi": "$P(-1) = 1 + 1 + 1 = 3$."
                        }
                    },
                    "_id": "696fd57b64294a3c550d2f4e"
                }
            ],
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
              isAttempt:false,
            optionSelectedIndex : null,
        },
        {
            "_id": "696fd57b64294a3c550d2f4f",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "A polynomial containing three terms is called a:",
                "hindi": "तीन पदों वाले बहुपद को क्या कहा जाता है?"
            },
            "option": {
                "english": [
                    "Monomial",
                    "Binomial",
                    "Multinomial",
                    "Trinomial"
                ],
                "hindi": [
                    "एकपद",
                    "द्विपद",
                    "बहुपद",
                    "त्रिपद"
                ]
            },
            "answer": 3,
            "image": null,
            "medium": "easy",
            "explanation": {
                "english": "A polynomial with three terms is called a Trinomial.",
                "hindi": "तीन पदों वाले बहुपद को त्रिपद कहा जाता है।",
                "_id": "696fd57b64294a3c550d2f50"
            },
            "solution": null,
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
              isAttempt:false,
            optionSelectedIndex : null,
        },
        {
            "_id": "696fd57b64294a3c550d2f51",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "If $P(x) = 2x^2 + k$ and $P(0) = -5$, then the value of $k$ is:",
                "hindi": "यदि $P(x) = 2x^2 + k$ और $P(0) = -5$, तो $k$ का मान है:"
            },
            "option": {
                "english": [
                    "$0$",
                    "$-5$",
                    "$2$",
                    "$5$"
                ],
                "hindi": [
                    "$0$",
                    "$-5$",
                    "$2$",
                    "$5$"
                ]
            },
            "answer": 1,
            "image": null,
            "medium": "medium",
            "explanation": null,
            "solution": [
                {
                    "step": 1,
                    "terms": {
                        "english": "Condition",
                        "hindi": "शर्त"
                    },
                    "value": {
                        "image": null,
                        "calculation": {
                            "english": "Given $P(0) = -5$ for $P(x) = 2x^2 + k$.",
                            "hindi": "$P(x) = 2x^2 + k$ के लिए $P(0) = -5$ दिया गया है।"
                        }
                    },
                    "_id": "696fd57b64294a3c550d2f52"
                },
                {
                    "step": 2,
                    "terms": {
                        "english": "Substitute",
                        "hindi": "मान रखें"
                    },
                    "value": {
                        "image": null,
                        "calculation": {
                            "english": "$2(0)^2 + k = -5$. <br> $0 + k = -5 \\implies k = -5$.",
                            "hindi": "$2(0)^2 + k = -5$. <br> $0 + k = -5 \\implies k = -5$."
                        }
                    },
                    "_id": "696fd57b64294a3c550d2f53"
                }
            ],
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
              isAttempt:false,
            optionSelectedIndex : null,
        },
        {
            "_id": "696fd57b64294a3c550d2f54",
            "level_number": 1,
            "levelId": "696fccd6a801a8ce26780107",
            "question_type": "MCQ",
            "question_name": {
                "english": "Is zero a polynomial? If so, what is its degree?",
                "hindi": "क्या शून्य एक बहुपद है? यदि हाँ, तो इसकी घात क्या है?"
            },
            "option": {
                "english": [
                    "No, it is not a polynomial",
                    "Yes, its degree is $0$",
                    "Yes, its degree is undefined",
                    "Yes, its degree is $1$"
                ],
                "hindi": [
                    "नहीं, यह बहुपद नहीं है",
                    "हाँ, इसकी घात $0$ है",
                    "हाँ, इसकी घात अपरिभाषित है",
                    "हाँ, इसकी घात $1$ है"
                ]
            },
            "answer": 2,
            "image": null,
            "medium": "medium",
            "explanation": {
                "english": "The zero polynomial is $P(x) = 0$. Its degree is not defined.",
                "hindi": "शून्य बहुपद $P(x) = 0$ है। इसकी घात परिभाषित नहीं है।",
                "_id": "696fd57b64294a3c550d2f55"
            },
            "solution": null,
            "__v": 0,
            "createdAt": "2026-01-20T19:20:28.007Z",
            "updatedAt": "2026-01-20T19:20:28.007Z",
              isAttempt:false,
            optionSelectedIndex : null,
        }
    ]
    },
    extraReducers:(builder)=>{

        builder.addCase(getCourse.pending, (state,action)=>{
          state.isNetworkError = false;
          state.isServerError = false;
          state.loading = true
          state.error = null
        })

        builder.addCase(getCourse.fulfilled, (state,action)=>{
          const chapterTransformData  =  action.payload?.data?.result.map((item)=>({subject_name:item.subject_name, data:item.chapter}))
         state.chapters =  chapterTransformData || []
         state.loading = false;
        })

         builder.addCase(getCourse.rejected,(state,action)=>{
             state.loading = false
             state.error = action.payload?.data?.message;
             if(action.payload?.status === 0) state.isNetworkError = true
                else state.isServerError =  true;  
         })

        //  HERE LEVEL 

            builder.addCase(getLevel.pending,(state,action)=>{
               state.isNetworkError = false;
               state.isServerError = false;
                state.loading = true
                state.error = null
            })

          builder.addCase(getLevel.fulfilled, (state,action)=>{
            state.loading = false
             state.levels = action.payload?.data?.result
          })

            builder.addCase(getLevel.rejected,(state,action)=>{
        
             state.loading = false
             state.error = action.payload?.data?.message;
             if(action.payload?.status === 0) state.isNetworkError = true
                else state.isServerError =  true;  
         })


         //  HERE LEVEL 

            builder.addCase(getQuestion.pending,(state,action)=>{
               state.isNetworkError = false;
               state.isServerError = false;
                state.loading = true
                state.error = null
            })

          builder.addCase(getQuestion.fulfilled, (state,action)=>{
            state.loading = false
             state.questions = action.payload?.data?.result
          })

            builder.addCase(getQuestion.rejected,(state,action)=>{
        
             state.loading = false
             state.error = action.payload?.data?.message;
             if(action.payload?.status === 0) state.isNetworkError = true
                else state.isServerError =  true;  
         })


          builder.addCase(reportQuestion.pending, (state)=>{
                state.loadingReport = true
                state.error = null
          })

           builder.addCase(reportQuestion.fulfilled, (state)=>{
            state.loadingReport = false;
           })
            builder.addCase(reportQuestion.rejected,(state,action)=>{
                 state.loadingReport = false;
                 state.error = action.payload?.data?.message;
            })
          


      
    }
    
})


export default uiSlice.reducer;


