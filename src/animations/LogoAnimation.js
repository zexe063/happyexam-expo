
import LottieView from "lottie-react-native"

function LogoAnimation({width = 50, height= 50}){
    return(
        <LottieView
                source={require("../../assets/animations/Logo.json")}
                autoPlay
                loop
                style={{width:width, height:height}}
                >
                </LottieView>
    )
}

export default LogoAnimation;