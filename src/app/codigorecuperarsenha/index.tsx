import { useRoute, useRouter } from "expo-router"
import { useRef } from "react"
import { Image, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from "react-native"

export default function codigorecuperarsenha(){

    const router = useRouter()
    const input2 = useRef<React.ElementRef<typeof TextInput>>(null);
    const input3 = useRef<React.ElementRef<typeof TextInput>>(null);
    const input4 = useRef<React.ElementRef<typeof TextInput>>(null);
    const input5 = useRef<React.ElementRef<typeof TextInput>>(null);
    const input6 = useRef<React.ElementRef<typeof TextInput>>(null);

    return(
        <ImageBackground style={estilos.main} source={require('@/assets/imgs/Fundo.png')}>
            <Image style={estilos.logo} source={require('@/assets/imgs/LogoÍcone.png')}/>
            <Text style={estilos.titulo}>Insira o código de recuperação recebido</Text>
            <Text style={estilos.subtitulo}>O envio pode demorar até dois minutos, verifique a caixa de spam</Text>
            <View style={estilos.viewCodigo}>
                <Text style={estilos.label}>Código</Text>
                <View style={estilos.inputs}>
                    <TextInput style={estilos.input} maxLength={1} keyboardType="numeric" onChangeText={() => input2.current?.focus()}/>
                    <TextInput style={estilos.input} maxLength={1} keyboardType="numeric" ref={input2} onChangeText={() => input3.current?.focus()}/>
                    <TextInput style={estilos.input} maxLength={1} keyboardType="numeric" ref={input3} onChangeText={() => input4.current?.focus()}/>
                    <TextInput style={estilos.input} maxLength={1} keyboardType="numeric" ref={input4} onChangeText={() => input5.current?.focus()}/>
                    <TextInput style={estilos.input} maxLength={1} keyboardType="numeric" ref={input5} onChangeText={() => input6.current?.focus()}/>
                    <TextInput style={estilos.input} maxLength={1} keyboardType="numeric" ref={input6}/>
                </View>
                <Pressable style={estilos.botaoValidar}>
                    <Image style={estilos.imagemBotaoValidar} source={require('@/assets/imgs/botaoValidar.png')}/>
                    <Text style={estilos.textoBotaoValidar}>Validar Código</Text>
                </Pressable>
            </View>
            <View style={estilos.viewBotoes}>
                <Pressable style={estilos.botaoVoltarLogin} onPress={() => router.push("/")}>
                    <Image style={estilos.imagemBotaoVoltarLogin} source={require('@/assets/imgs/botaoSair.png')}/>
                    <Text style={estilos.textoBotaoVoltarLogin}>Voltar ao Login</Text>
                </Pressable>
                <Pressable style={estilos.botaoReenviarCodigo}>
                    <Image style={estilos.imagemBotaoReenviarCodigo} source={require('@/assets/imgs/botaoMudarSenha.png')}/>
                    <Text style={estilos.textoBotaoReenviarCodigo}>Reenviar Código</Text>
                </Pressable>
            </View>
        </ImageBackground>
    )
}

const estilos = StyleSheet.create({
    main:{
        flex: 1,
        padding: 29,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center"
    },

    logo:{
        width: 102,
        height: 43
    },

    titulo:{
        fontSize: 23,
        fontWeight: "bold",
        color: "rgba(13, 38, 63, 1)",
        textAlign: "center"
    },

    subtitulo:{
        fontSize: 14,
        color: "#0D263F",
        opacity: 0.75,
        textAlign: "center"
    },

    viewCodigo:{
        boxShadow: "3px 3px 10px rgba(0, 63, 151, 0.1)",
        width: 335,
        height: 151,
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        borderWidth: 0.3,
        borderColor: "rgba(13, 38, 63, 0.25)",
        padding: 13,
        justifyContent: "center"
    },

    label:{
        color: "#003F97",
        fontSize: 11,
        fontWeight: "semibold"
    },

    inputs:{
        width: 306,
        height: 39,
        flexDirection:"row",
        justifyContent: "space-between"
    },

    input:{
        width: 39,
        height: 39,
        borderRadius: 7,
        borderWidth: 0.7,
        borderColor: "rgba(13, 38, 63, 0.15)",
        paddingBottom: 0,
        paddingTop: 0,
        paddingLeft: 15
    },

    botaoValidar:{
        width: 306,
        height: 39,
        borderRadius: 7,
        backgroundColor: "rgba(0, 63, 151, 1)",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },

    imagemBotaoValidar:{
        width: 17,
        height: 17
    },

    textoBotaoValidar:{
        fontSize: 13,
        color: "#FFFFFF"
    },

    viewBotoes:{
        width: 335,
        height: 40,
        flexDirection: "row",
        justifyContent: "space-between"
    },

    botaoVoltarLogin:{
        width: 145,
        height: 39,
        borderRadius: 7,
        borderWidth: 1.5,
        borderColor: "#003F97",
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center"
    },

    imagemBotaoVoltarLogin:{
        width: 17,
        height: 17
    },

    textoBotaoVoltarLogin:{
        fontSize: 11,
        fontWeight: "bold",
        color: "#003F97"
    },

    botaoReenviarCodigo:{
        width: 145,
        height: 39,
        flexDirection: "row",
        borderRadius: 7,
        backgroundColor: "#003F97",
        alignItems: "center",
        justifyContent: "center"
    },

    imagemBotaoReenviarCodigo:{
        width: 17,
        height: 17
    },

    textoBotaoReenviarCodigo:{
        color: "#FFFFFF",
        fontWeight: "bold",
        fontSize: 11,
    },
})