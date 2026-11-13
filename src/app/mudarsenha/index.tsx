import { useRouter } from "expo-router"
import { Image, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from "react-native"

export default function mudarsenha(){

    const router = useRouter()

    return(
        <ImageBackground style={estilos.main} source={require('@/assets/imgs/Fundo.png')}>
            <Image style={estilos.logo} source={require('@/assets/imgs/LogoÍcone.png')}/>
            <Text style={estilos.titulo}>Crie sua nova senha</Text>
            <Text style={estilos.subtitulo}>Sua senha deve ter ao menos 8 dígitos e pelo menos um símbolo (!,@,#...) e um número (1,2,3...)</Text>
            <View style={estilos.view}>
                <Text style={estilos.labelNovaSenha}>Nova Senha</Text>
                <TextInput style={estilos.inputNovaSenha} placeholder="Digite sua senha..."/>
                <Text style={estilos.labelConfirmar}>Confirmar Nova Senha</Text>
                <TextInput style={estilos.inputConfirmar} placeholder="Confirme sua senha..."/>
                <Pressable style={estilos.botaoConfirmarSenha}>
                    <Image style={estilos.imagemConfirmarSenha} source={require('@/assets/imgs/botaoConfirmarSenha.png')}/>
                    <Text style={estilos.textoConfirmarSenha}>Confirmar nova senha</Text>
                </Pressable>
            </View>
            <View style={estilos.viewBotaoVoltar}>
                <Pressable style={estilos.botaoVoltarLogin} onPress={() => router.push("/")}>
                    <Image style={estilos.imagemBotaoVoltarLogin} source={require('@/assets/imgs/botaoSair.png')}/>
                    <Text style={estilos.textoBotaoVoltarLogin}>Voltar ao Login</Text>
                </Pressable>
            </View>
        </ImageBackground>
    )
}

const estilos = StyleSheet.create({
    main:{
        flex: 1,
        padding: 29,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
    },
    logo:{
        width: 102,
        height: 43,
        marginBottom: 36
    },
    titulo:{
        fontSize: 23,
        fontWeight: "bold",
        marginBottom: 11,
        color: "rgba(13, 38, 63, 1)"
    },
    subtitulo:{
        fontSize: 14,
        marginBottom: 74,
        textAlign: "center",
        color: "#0D263F",
        opacity: 0.75
    },
    view:{
        backgroundColor: "#FFFFFF",
        width: 335,
        height: 207,
        padding: 14,
        boxShadow: "3px 3px 10px rgba(0, 63, 151, 0.1)",
        borderWidth: 0.3,
        borderColor: "rgba(13, 38, 63, 0.25)",
        flexDirection: "column",
        borderRadius: 12,
        marginBottom: 21
    },
    labelNovaSenha:{
        color:"#003F97",
        fontWeight: "semibold",
        fontSize: 11,
        marginBottom: 7
    },
    inputNovaSenha:{
        borderColor: "rgba(13, 38, 63, 0.15)",
        borderWidth: 0.7,
        borderRadius: 7,
        paddingBottom: 0,
        paddingTop: 0,
        paddingLeft:25,
        fontSize: 10,
        width: 306,
        height: 29,
        marginBottom: 14
    },
    labelConfirmar:{
        color:"#003F97",
        fontWeight: "semibold",
        fontSize: 11,
        marginBottom: 7
    },
    inputConfirmar:{
        borderColor: "rgba(13, 38, 63, 0.15)",
        borderWidth: 0.7,
        borderRadius: 7,
        paddingBottom: 0,
        paddingTop: 0,
        paddingLeft:25,
        fontSize: 10,
        width: 306,
        height: 29,
        marginBottom: 21
    },
    botaoConfirmarSenha:{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        width: 306,
        height: 39,
        backgroundColor: "#003F97",
        borderRadius: 7,
    },
    imagemConfirmarSenha:{
        width: 17,
        height: 17,
        marginRight: 7
    },
    textoConfirmarSenha:{
        fontSize: 13,
        fontWeight: "semibold",
        color: "#FFFFFF"
    },
    botaoVoltarLogin:{
        width: 145,
        height: 39,
        borderWidth: 1.4,
        borderColor: "#003F97",
        borderRadius: 7,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row"
    },
    imagemBotaoVoltarLogin:{
        width: 17,
        height: 17,
        marginRight: 3
    },
    textoBotaoVoltarLogin:{
        fontSize: 11,
        fontWeight: "bold",
        color: "#003F97"
    },
    viewBotaoVoltar:{
        width: 335,
        height: 40,
        flexDirection: "row"
    }
})