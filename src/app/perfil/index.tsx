import Cardusuario from "@/components/cardusuario/cardusuario"
import { Image, ImageBackground, Pressable, StyleSheet, Text, View } from "react-native"

export default function perfil() {
    return(
        <ImageBackground source={require('@/assets/imgs/FundoMobile.png')}>
            <View>
                <View>
                    <Text>ER</Text>
                </View>
                <Text>Equipe de Redes</Text>
                <View>
                <Image source={require('@/assets/imgs/Mapa.png')}/>
                <Text>Av. Paulista, 1000 - 12º andar - Datacenter B</Text>
                </View>
            </View>

            <Cardusuario nome="Arthur" email="arthur@gmail.com" foto={require('')}/>
            <Cardusuario nome="Arthur" email="arthur@gmail.com" foto={require('')}/>

            <Pressable>
                <Image source={require('@/assets/imgs/botaoSair.png')}/>
                <Text>Sair do sistema</Text>
            </Pressable>
        </ImageBackground>
    )
}
const estilos = StyleSheet.create({

})