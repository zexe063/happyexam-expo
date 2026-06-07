
import { toast } from "sonner-native"
import {TickIcon, ErrorIcon} from "@svgicon/icons"
import { View, Text } from "react-native"


export const toastSuccess  = (message, position = "bottom-center")=>{
      toast.success(message, {
        position:position,
        duration:500,
        icon: <TickIcon size={18} color="#000"></TickIcon>,
         style:{
            backgroundColor:"#d5fae0", 
            height:52, 
            elevation:0, 
            borderRadius:12
        },
      })
}

export const toastFail = (message, position = "bottom-center")=>{
 toast.error(message,{
    position: position,
    duration:500,
     style:{
        backgroundColor:"#edc9c9", 
        height:52, 
        elevation:0, 
        borderRadius:12
    },
    icon:<ErrorIcon size={20} />
    
 })

}


export const toastNetworkError = (message) => {
  toast.custom(
    <View style={{justifyContent:"center", alignItems:"center"}}>
      <View style={{width:"90%",height:48, backgroundColor: "#000", borderRadius:12, justifyContent:"center", paddingLeft:20}}>

      <Text style={{ color: "white", fontSize: 14, fontFamily:"cofosans-medium"}}>
        {message}
      </Text>

      </View>
    </View>,
    {
      position: "bottom-center",
      duration: 2000,
    }
  )
}