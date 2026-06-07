



import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, TextInput, Pressable, Text, Keyboard, ActivityIndicator} from "react-native";
import { useForm, Controller} from "react-hook-form";
import { useState, useEffect} from "react";
import { useNavigation } from "@react-navigation/native";
import { ArrowLeftIcon } from "@svgicon/icons";
import Animated,{useSharedValue, useAnimatedStyle, withSpring} from "react-native-reanimated";
import NormalButton from "src/components/button/NormalButton";
import { toastSuccess, toastFail} from "@utils/toast";
import { ShowIcon,HideIcon } from "@svgicon/icons";
import { useUserPasswordMutation } from "@slices/happyExamApi";



function Password(){
    
    const navigation = useNavigation();
   const [isFocusedId, setIsfocusedId] =  useState(0);
   const keyboardHeight = useSharedValue(0)
   const [show, setShow]= useState([1,2]);
   const [userPassword , {isLoading}] = useUserPasswordMutation()
    
   
    const passwordInfo = [
    {
    id:1,
    placeHolder:"Current password",
    label:"currentPassword",
    rules:{
    required:'This field is required'
    }
     },


     {
    id:2,
    placeHolder:"New password",
    label:"newPassword",
     rules:{
    required:'This field is required',
    minLength:{value:6, message:"password should be lentgth  of 6"}
    }
     }

  ]
    const translateYStyle = useAnimatedStyle(()=>({
      transform:[{translateY: -keyboardHeight.value+15}]
    }))

     const {
        handleSubmit,
        control,
        formState:{
            errors
        }
    } = useForm()
    

  function handleShow(clickId){
     setShow((prev) => prev.includes(clickId) ? prev.filter((item)=> item !== clickId) : [...prev, clickId])
  }



   async function onSave(data){
  
       Keyboard.dismiss();
  
        try{
      const userPasswordData = await userPassword(data).unwrap();
      if(userPasswordData.success) return toastSuccess(userPasswordData?.message)
   }
       catch(err){
        console.log(err)
      if(err) return toastFail(err?.data?.message)
      }
   
  
    }


  useEffect(()=>{
       const show =  Keyboard.addListener("keyboardDidShow", (e)=>{
           keyboardHeight.value = withSpring(e.endCoordinates.height, {duration:300})
        })

        const hide = Keyboard.addListener('keyboardDidHide', (e)=>{
        keyboardHeight.value  = withSpring(0, {duration:300})
        })


        return ()=>{
          show.remove();
          hide.remove()    
            }

     },[])

    return(
        <SafeAreaProvider>
            <SafeAreaView className = "flex-1 bg-white">

                <View className ="flex-1">

                   <View  className ="flex-1 px-5 mt-5 gap-8">

                     <View className = "flex-row items-center gap-5">
                       <Pressable onPress={()=> navigation.goBack()} className =" w-8 h-8 rounded-full bg-gray-100 items-center justify-center pr-1">
                       <ArrowLeftIcon size={24} color="#B1A3A3"  />
                        </Pressable>
                       <Text className =" font-cofosansBold text-2xl">Password</Text>
                     </View>


                <View className =" w-full items-center gap-5">
                
               {
                passwordInfo.map((item)=>{
                    return ( 
                        <View key={item.id} className =" w-full relative gap-2"> 
                        <Controller
                        name={item.label}
                         control={control}
                         render={({field:{onChange, value}})=>(

                          <TextInput
                           placeholder={item.placeHolder}
                           placeholderTextColor="#ABA1A1"
                           onFocus={()=>setIsfocusedId(item.id)}
                           secureTextEntry={show.includes(item.id)}
                           className = {`w-full h-13 border border-solid ${isFocusedId === item.id ? "border-black-950 border-2" :"border-gray-200"} rounded-xl font-cofosansMedium text-base px-3`} 
                          value={value}
                          onChangeText={onChange}
                           />
                    )}
                    rules={item.rules}
                        />
                       
                       <Pressable className =" absolute top-5 right-5 " onPress={()=>handleShow(item.id)}>
                         {show.includes(item.id)  ? <HideIcon size={22} /> :  <ShowIcon size={22} /> }
                        </Pressable> 

                       {errors[item.label]  && <Text className="font-cofosansRegular text-base px-1 text-red-500">{errors[item.label].message}</Text>}
                        </View>
                    )
                })
               }

                </View>


                </View>
               
             <Animated.View className = "relative  justify-end items-center mb-8"  style={translateYStyle}>
            <NormalButton pressableColor={"w-9/10 bg-black-800"} text={"text-white font-cofosansMedium text-lg"}  onClick={handleSubmit(onSave)}>
            {isLoading ? <ActivityIndicator size="small" color="white" /> : "Save" }
             </NormalButton>
        </Animated.View>


           </View>

            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Password;