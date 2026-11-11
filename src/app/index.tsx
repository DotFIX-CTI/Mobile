import { useRoute } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Image, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Login(){

    const router = useRouter()  

    return(
        <ImageBackground style={estilo.main} source={require('@/assets/imgs/Fundo.png')}>
            <Image style={estilo.logo} 
            source={require('@/assets/imgs/LogoÍcone.png')}/>
            <Text style={estilo.titulo}>Acesso ao Sistema</Text>
            <Text style={estilo.subtitulo}>Gestão Integrada de Campo e Agendamentos Técnicos CTI</Text>
            <View style={estilo.opcao}>
                <Pressable style={estilo.opcaoColaborador}>
                    <Image style={estilo.imagemColaborador}
                    source={require('@/assets/imgs/iconeOpcaoColaborador.png')}/>
                    <Text style={estilo.textoColaborador}>Colaborador / ADM</Text>
                </Pressable>
                <Pressable style={estilo.opcaoTecnico}>
                    <Image style={estilo.imagemTecnico}
                    source={require('@/assets/imgs/iconeOpcaoTecnico.png')}/>
                    <Text style={estilo.textoTecnico}>Técnico de Campo</Text>
                </Pressable>
            </View>
            <View style={estilo.login}>
                <View style={estilo.viewTextoInput}>
                <Text style={estilo.textoInput}>Email do Colaborador</Text>
                </View>
                <Image style={estilo.imagemEmail}
                    source={require('@/assets/imgs/arroba.png')}/>
                <TextInput
                    style={estilo.Input}
                    placeholder='Digite seu email...'
                />
                <View style={estilo.viewTextoInput}>
                <Text style={estilo.textoInput}>Senha de Acesso</Text>
                </View>
                <Image style={estilo.imagemSenha}
                    source={require('@/assets/imgs/cadeado.png')}/>
                <TextInput
                    style={estilo.Input}
                    placeholder='Digite sua senha...'
                />
                <View style={estilo.viewEsqueceuSenha}>
                    <Pressable style={estilo.botaoEsqueceuSenha} onPress={() => router.push('/esqueciminhasenha')}>
                        <Text style={estilo.textoEsqueceuSenha}>Esqueceu sua senha?</Text>
                    </Pressable>
                </View>
                <Pressable style={estilo.botaoEntrar}>
                    <Image style={estilo.imagemEntrar}
                    source={require('@/assets/imgs/iconeBotaoEntrar.png')}/>
                    <Text style={estilo.textoEntrar}>Entrar no Sistema</Text>
                </Pressable>
                <View style={estilo.separacao}>
                    <View style={estilo.linha}/>
                    <Text style={estilo.textoSeparacao}>Ou acesse com</Text>
                    <View style={estilo.linha}/>
                </View>
                <Pressable style={estilo.botaoGoogle}>
                    <Image style={estilo.imagemGoogle}
                    source={require('@/assets/imgs/iconeGoogle.png')}/>
                    <Text style={estilo.textoGoogle}>Google Workspace CTI</Text>
                </Pressable>
            </View>
        </ImageBackground>

    )
}

const estilo = StyleSheet.create({
    main: {
        flex: 1,
        padding: 29,
        backgroundColor: '#F8FAFB',
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column"
    },

    logo: {
        width: 102,
        height: 43,
        marginBottom: 36,
    },
    
    titulo: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#0D263F",
        marginBottom: 11
    },

    subtitulo: {
        fontSize: 15,
        color: "#0D263F",
        opacity: 0.75,
        textAlign: "center",
        marginBottom: 20
    },

    opcao: {
        width: 335,
        height: 43,
        backgroundColor: "#EBF2FF",
        flexDirection: "row", 
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center", 
        marginBottom: 28
    },

    opcaoColaborador: {
        width: 160,
        height: 29,
        borderRadius: 10,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center"
    },

    imagemColaborador: {
        width: 17,
        height: 17,
        marginLeft: 3
    }, 

    textoColaborador: {
        fontSize: 11,
        fontWeight: "bold",
        color: "#003F97"
    },

    opcaoTecnico: {
        width: 160,
        height: 29,
        backgroundColor: "transparent",
        alignItems: "center",
        justifyContent: "center"
    },

    imagemTecnico: {
        width: 17,
        height: 17,
        marginLeft: 3
    },

    textoTecnico: {
        fontSize: 11,
        fontWeight: "bold",
        color: "#003F97"
    },

    login: {
        backgroundColor: "#FFFFFF",
        width: 335,
        height: 348,
        justifyContent: "center",
        flexDirection: "column",
        borderRadius: 12,
        borderColor: "rgba(13, 38, 63, 0.25)",
        borderWidth: 0.3,
        paddingLeft: 14,
        paddingRight: 14,
        paddingTop: 22,
        boxShadow: "3px 3px 10px rgba(0, 63, 151, 0.1)"
    },

    viewTextoInput: {
        flexDirection: "row",
        width: 306,
        height: 14,
        marginBottom: 7
    },

    textoInput: {
        fontSize: 11,
        fontWeight: "semibold",
        color: "#003F97",
    },

    Input: {
        width: 306,
        height: 29,
        borderWidth: 2,
        borderColor: "rgba(13, 38, 63, 0.15)",
        borderRadius: 7,
        fontSize: 10,
        paddingBottom: 0,
        paddingTop: 0,
        paddingLeft:25,
        marginBottom: 11

    },

    viewEsqueceuSenha: {
        width: 306,
        height: 15,
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        marginBottom: 46,
    },

    botaoEsqueceuSenha: {
        width: 107,
        height: 15,
        borderBottomWidth: 1,
        borderColor: "rgba(0, 63, 151, 1)",
        justifyContent: "center",
        alignItems: "center"
    },

    textoEsqueceuSenha: {
        fontSize: 10,
        fontWeight: "semibold",
        color: "rgba(0, 63, 151, 1)",
    },

    botaoEntrar: {
        backgroundColor: "rgba(0, 63, 151, 1)",
        width: 306,
        height: 39,
        borderRadius: 7,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        marginBottom: 14
    },

    imagemEntrar: {
        width: 17,
        height: 17,
        marginRight: 8
    },

    textoEntrar: {
        fontSize: 13,
        color: "#ffffff"
    },

    separacao: {
        width: 306,
        height: 18,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 14
    },

    linha: {
        width: 102,
        height: 2,
        backgroundColor: "rgba(13, 38, 63, 0.25)",
        borderRadius: 5
    },

    textoSeparacao: {
        fontSize: 12,
        color: "rgba(13, 38, 63, 0.25)",
        marginLeft: 9,
        marginRight: 9
    },

    botaoGoogle: {
        width: 306,
        height: 39,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: "rgba(13, 38, 63, 0.25)",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        marginBottom: 21
    },

    imagemGoogle: {
        width: 17,
        height: 17,
        marginRight: 8
    },

    textoGoogle: {
        fontSize: 13,
        color: "#003F97",
        fontWeight: "semibold"
    },

    imagemEmail: {
        width: 14,
        height: 14,
        position: "absolute",
        top: 49,
        left: 22
    },

    imagemSenha: {
        width: 10,
        height: 14,
        position: "absolute",
        bottom: 224,
        left: 23
    }
})
