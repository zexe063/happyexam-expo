

import axios from "axios";


const axiosInstance = axios.create({
    baseURL:"http://192.168.1.17:3000",
    headers:{
      "x-client-type":"mobile"
    }
})


axiosInstance.interceptors.response.use(
     
   function(response){

      return {status:response.status , data:response.data};
   },
     
   function (error){
      console.log(error)
      return Promise.reject({
         status:(error?.status || 0),
         data : (!error.response ? {success:false, message:"Please check you network connection and wifi to reconnect"} : error?.response?.data)
      })
   }
)

export  default axiosInstance;