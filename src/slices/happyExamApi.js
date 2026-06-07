
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userProfile } from "./authSlice";


function errorResponse(response){
  return  response.status === "FETCH_ERROR" ? {status:0, data:{succes:false, message:"Check your internet connection"}}: response
}


export const happyExamApi = createApi({
    reducerPath:"happyExamApi",
    baseQuery: fetchBaseQuery({baseUrl:"http://192.168.1.17:3000/", credentials:"include"}),

    endpoints:(builder)=>({

   getCourse: builder.query({
  query :()=>  "/course/10",
  transformErrorResponse:(response) => errorResponse(response)
   }),

   getLevel: builder.query({
    query:(levelParams)  => `/level/${levelParams.class_name}/${levelParams.subject_name.english}/${levelParams.chapter_name.english}`,
    transformErrorResponse:(response)=> errorResponse(response)
   }),

  
   getQuestion: builder.query({
    query:(questionParams)  => `/question/${questionParams.class_name}/${questionParams.subject_name.english}/${questionParams.chapter_name.english}/ ${questionParams.level_number}`,
   transformResponse:(response)=> ({
    success:true,
    result: response.result?.map((item)=>({...item, isAttempt:false,optionSelectedIndex:null})) 
   }),
    transformErrorResponse:(response)=> errorResponse(response)
   }),



   getUser: builder.mutation({
      query:(body)=>({
        url:"/user/login",
        method:"POST",
        body
         }),

        transformErrorResponse:(response)=> errorResponse(response)
      }),


    userProfile: builder.mutation({
      query:(body)=>({
        url:"/user/profile",
        method:"PUT",
        body
      }),
      transformErrorResponse:(response)=> errorResponse(response)
    }),

    userPassword: builder.mutation({
      query:(body)=>({
       url:"/user/password",
       method:"PUT",
       body
      })
    }),

    reportQuestion: builder.mutation({
      query:(body)=>({
        url:"/reportQuestion",
        method:"POST",
        body
      }),
      transformErrorResponse:(response) => errorResponse(response)
    })



    })
})

export const {useGetCourseQuery, useGetLevelQuery, useGetQuestionQuery ,useGetUserMutation, useUserProfileMutation, useUserPasswordMutation, useReportQuestionMutation} = happyExamApi;
