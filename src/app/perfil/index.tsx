import Cardusuario from "@/components/cardusuario/cardusuario"
import { router, useRouter } from "expo-router"
import { Image, ImageBackground, Pressable, StyleSheet, Text, View } from "react-native"

const usuarios = [
    {
        id: 1,
        nome: "Arthur Sales",
        email: "arthur@gmail.com",
        foto: require('@/assets/imgs/Foto.png')
    }
]

export default function perfil() {

    const router = useRouter()

    return(
        <ImageBackground style={estilos.main} source={require('@/assets/imgs/FundoMobile.png')}>
            <View style={estilos.dadosEquipe}>
                <View style={estilos.inicialEquipe}>
                    <Text style={estilos.textoInicialEquipe}>ER</Text>
                </View>
                <Text style={estilos.textoDaEquipe}>Equipe de Redes</Text>
                <View style={estilos.localizacao}>
                <Image style={estilos.iconeLocalizacao} source={require('@/assets/imgs/Mapa.png')}/>
                <Text style={estilos.textoLocalizacao}>Av. Paulista, 1000 - 12º andar - Datacenter B</Text>
                </View>
            </View>

            {usuarios.map((usuario) => (
            <Cardusuario
            key={usuario.id}
            nome={usuario.nome}
            email={usuario.email}
            foto={usuario.foto}
            />
        ))}

            <Pressable style={estilos.botaoSair} onPress={() => router.push('/')}>
                <Image style={estilos.imagemBotaoSair} source={require('@/assets/imgs/botaoSair.png')}/>
                <Text style={estilos.textoBotaoSair}>Sair do sistema</Text>
            </Pressable>
        </ImageBackground>
    )
}
const estilos = StyleSheet.create({
    main:{
        flex: 1,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center"
    },


    dadosEquipe:{
        width: 335,
        height: 175,
        borderRadius: 10,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 0.36,
        borderColor: "rgba(13, 38, 63, 0.25)",
        marginBottom: 21
    },

    inicialEquipe:{
        backgroundColor:"#003D9B",
        width: 72,
        height: 72,
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 7
    },

    textoInicialEquipe:{
        fontWeight: "semibold",
        fontSize: 29,
        color: "#FFFFFF"
    },

    textoDaEquipe:{
        fontSize: 17,
        fontWeight: "semibold",
        color: "rgba(13, 38, 63, 1)",
        marginBottom: 7
    },

    localizacao:{
        flexDirection: "row",
    },

    iconeLocalizacao:{
        width: 14,
        height: 14,
    },

    textoLocalizacao:{
        fontSize: 10,
        color: "rgba(13, 38, 63, 1)",
        opacity: 0.75
    },

    botaoSair:{
        width: 306,
        height: 39,
        borderRadius: 7,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#DF2040",
        flexDirection: "row"
    },

    imagemBotaoSair:{
        height: 17,
        width: 17,
        marginRight: 7
    },

    textoBotaoSair:{
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "semibold"
    }
})