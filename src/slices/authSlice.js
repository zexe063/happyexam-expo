

import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "@service/api";
import { happyExamApi } from "./happyExamApi";






const  authSlice = createSlice({
    name:"auth",

    initialState:{
       authLoading:false,
       authError:null,
       user:{
        avatar: {
            id: 1,
            bgcolor: "#C8B6FF"
        },
        userPreference: {
            language: "english",
            class_name: 10,
            heardFrom: "Youtube",
            time: "5 min"
        },
      _id: "693466015ffd9b6915f2054b",
        first_name: "Krishna murari ",
        last_name: "Sharma",
    email: "thekms001@gmail.com",
        ag: 16,
        hearts: 4,
        currentStreak:4,
        questionAttempt: 670,
        recommendedChapter: [
            {
                "chapter_name": {
                    "english": "electricity",
                    "hindi": "विद्युत"
                },
                "chapter_title": {
                    "english": "Master the Flow of Electric Current",
                    "hindi": "विद्युत धारा के प्रवाह में महारत हासिल करें"
                },
                "subject_name": {
                    "english": "Physics",
                    "hindi": "भौतिकी"
                },
                "_id": "6879be46aa53f56783e90279",
                "subjectId": "67a8bd63b61cd0ef462dae52",
                "chapter_number": 1,
                "chapter_image": "https://images.happyexam.in/class10/chapters/physics/Electricty.svg",
                "__v": 0,
                "createdAt": "2025-07-18T03:23:50.583Z",
                "updatedAt": "2025-12-07T09:03:10.937Z",
                "class_name": 10
            },
            {
                "chapter_name": {
                    "english": "Reflection of Light",
                    "hindi": "प्रकाश का परावर्तन"
                },
                "chapter_title": {
                    "english": "Understand How Light Bounces and Mirrors Work",
                    "hindi": "समझें कि प्रकाश कैसे उछलता है और दर्पण कैसे काम करते हैं"
                },
                "subject_name": {
                    "english": "Physics",
                    "hindi": "भौतिकी"
                },
                "_id": "6900dbebfdd35df967e8c7e1",
                "class_name": 10,
                "subjectId": "67a8bd63b61cd0ef462dae52",
                "chapter_number": 4,
                "chapter_image": "https://images.happyexam.in/class10/chapters/physics/Reflection-of-Light.svg",
                "__v": 0,
                "createdAt": "2025-10-28T15:06:19.766Z",
                "updatedAt": "2025-12-07T09:08:26.301Z"
            },
            {
                "chapter_name": {
                    "english": "Magnetic Effects of Electric Current",
                    "hindi": "विद्युत धारा के चुंबकीय प्रभाव"
                },
                "chapter_title": {
                    "english": "Explore the Magnetic Power of Electricity",
                    "hindi": "विद्युत की चुंबकीय शक्ति का अन्वेषण करें"
                },
                "subject_name": {
                    "english": "Physics",
                    "hindi": "भौतिकी"
                },
                "_id": "6900dbebfdd35df967e8c7df",
                "class_name": 10,
                "subjectId": "67a8bd63b61cd0ef462dae52",
                "chapter_number": 2,
                "chapter_image": "https://images.happyexam.in/class10/chapters/physics/Magnetic-Effects-of-Electric-Current.svg",
                "__v": 0,
                "createdAt": "2025-10-28T15:06:19.765Z",
                "updatedAt": "2025-12-07T09:04:56.573Z"
            },
            {
                "chapter_name": {
                    "english": "Human Eye and Colourful World",
                    "hindi": "मानव नेत्र तथा रंगबिरंगा संसार"
                },
                "chapter_title": {
                    "english": "Experience the Science Behind Vision and Colors",
                    "hindi": "पदृष्टि और रंगों के पीछे के विज्ञान का अनुभव करें"
                },
                "subject_name": {
                    "english": "Physics",
                    "hindi": "भौतिकी"
                },
                "_id": "6900dbebfdd35df967e8c7e3",
                "class_name": 10,
                "subjectId": "67a8bd63b61cd0ef462dae52",
                "chapter_number": 6,
                "chapter_image": "https://images.happyexam.in/class10/chapters/physics/Human-Eye-and-Colourful-World.svg",
                "__v": 0,
                "createdAt": "2025-10-28T15:06:19.766Z",
                "updatedAt": "2025-12-07T09:10:42.919Z"
            },
            {
                "chapter_name": {
                    "english": "Sources of Energy",
                    "hindi": "ऊर्जा के स्रोत"
                },
                "chapter_title": {
                    "english": "Discover Sustainable Energy Solutions",
                    "hindi": "टिकाऊ ऊर्जा समाधानों की खोज करें"
                },
                "subject_name": {
                    "english": "Physics",
                    "hindi": "भौतिकी"
                },
                "_id": "6900dbebfdd35df967e8c7e0",
                "class_name": 10,
                "subjectId": "67a8bd63b61cd0ef462dae52",
                "chapter_number": 3,
                "chapter_image": "https://images.happyexam.in/class10/chapters/physics/Sources-of-Energy.svg",
                "__v": 0,
                "createdAt": "2025-10-28T15:06:19.766Z",
                "updatedAt": "2025-12-07T09:07:22.784Z"
            }
        ],
        isPremium: true,
        createdAt: "2025-12-06T17:21:05.994Z",
        updatedAt: "2026-04-02T04:41:01.415Z",
        "__v": 0,
        HEP: 1100
    },
    },


    extraReducers:(builder)=>{
            
           builder.addMatcher(happyExamApi.endpoints.getUser.matchFulfilled, (state,action)=>{
            state.user = action.payload.result;
        })


         builder.addMatcher(happyExamApi.endpoints.userProfile.matchFulfilled,(state,action)=>{
             state.user = {...state.user, ...action.payload.result}
         })
    }

})


export default authSlice.reducer;