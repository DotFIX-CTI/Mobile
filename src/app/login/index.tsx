import { useRoute } from '@react-navigation/native';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Login(){
    return(
        <View style={estilo.main}>
            <Image style={estilo.logo} 
            source={require('../../../assets/imgs/LogoÍcone.png')}/>
            <Text style={estilo.titulo}>Acesso ao Sistema</Text>
            <Text style={estilo.subtitulo}>Gestão Integrada de Campo e Agendamentos Técnicos CTI</Text>
            <View style={estilo.opcao}>
                <Pressable style={estilo.opcaoColaborador}>
                    <Image style={estilo.imagemColaborador}
                    source={require('../../../assets/imgs/iconeOpcaoColaborador.png')}/>
                    <Text style={estilo.textoColaborador}>Colaborador / ADM</Text>
                </Pressable>
                <Pressable style={estilo.opcaoTecnico}>
                    <Image style={estilo.imagemTecnico}
                    source={require('../../../assets/imgs/iconeOpcaoTecnico.png')}/>
                    <Text style={estilo.textoTecnico}>Técnico de Campo</Text>
                </Pressable>
            </View>
            <View style={estilo.login}>
                <Text style={estilo.textoInput}>Email do Colaborador</Text>
                <TextInput
                    style={estilo.Input}
                    placeholder='Digite seu email...'
                />
                <Text style={estilo.textoInput}>Senha de Acesso</Text>
                <TextInput
                    style={estilo.Input}
                    placeholder='Digite sua senha...'
                />
                <View style={estilo.viewEsqueceuSenha}>
                    <Pressable style={estilo.botaoEsqueceuSenha}>
                        <Text style={estilo.textoEsqueceuSenha}>Esqueceu sua senha?</Text>
                    </Pressable>
                </View>
                <Pressable style={estilo.botaoEntrar}>
                    <Image style={estilo.imagemEntrar}
                    source={require('../../../assets/imgs/iconeBotaoEntrar.png')}/>
                    <Text style={estilo.textoEntrar}>Entrar no Sistema</Text>
                </Pressable>
                <View style={estilo.separacao}>
                    <View style={estilo.linha}/>
                    <Text style={estilo.textoSeparacao}>Ou acesse com</Text>
                    <View style={estilo.linha}/>
                </View>
                <Pressable style={estilo.botaoGoogle}>
                    <Image style={estilo.imagemGoogle}
                    source={require('../../../assets/imgs/iconeGoogle.png')}/>
                    <Text style={estilo.textoGoogle}>Google Workspace CTI</Text>
                </Pressable>
            </View>
        </View>

    )
}

const estilo = StyleSheet.create({
    main: {
        flex: 1,
        padding: 80,
        backgroundColor: '#F8FAFB',
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column"
    },

    logo: {
        width: 180,
        height: 80,
        marginBottom: 15,
    },
    
    titulo: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#0D263F"
    },

    subtitulo: {
        fontSize: 15,
        color: "#0D263F",
        opacity: 0.75
    },

    opcao: {
        width: "100%",
        height: 55,
        backgroundColor: "#EBF2FF",
        flexDirection: "row", 
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center" 
    },

    opcaoColaborador: {
        width: 439,
        height: 80,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center"
    },

    imagemColaborador: {
        width: 48,
        height: 48,
        marginLeft: 10
    }, 

    textoColaborador: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#003F97"
    },

    opcaoTecnico: {
        width: 439,
        height: 80,
        backgroundColor: "transparent",
        alignItems: "center",
        justifyContent: "center"
    },

    imagemTecnico: {
        width: 48,
        height: 48,
        marginLeft: 10
    },

    textoTecnico: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#003F97"
    },

    login: {
        backgroundColor: "#FFFFFF",
        width: 920,
        height: 955,
        justifyContent: "center",
        flexDirection: "column",
        borderRadius: 35,
        borderColor: "rgba(13, 38, 63, 0.25)",
        borderWidth: 1,
        padding: 40
    },



    textoInput: {
        width: 32,
        fontWeight: "semibold",
        color: "#003F97",
    },

    Input: {
        width: 840,
        height: 81,
        borderWidth: 2,
        borderColor: "rgba(13, 38, 63, 0.15)",
        borderRadius: 20
    },

    viewEsqueceuSenha: {
        width: 840,
        height: 70,
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center"
    },

    botaoEsqueceuSenha: {
        width: 294,
        height: 34,
        borderEndWidth: 2,
        borderColor: "rgba(0, 63, 151, 1)",
        paddingBottom: 2
    },

    textoEsqueceuSenha: {
        width: 28,
        fontWeight: "semibold",
        color: "rgba(0, 63, 151, 1)"
    },

    botaoEntrar: {
        backgroundColor: "rgba(0, 63, 151, 1)",
        width: 840,
        height: 108,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row"
    },

    imagemEntrar: {
        width: 48,
        height: 48,
        marginRight: 20
    },

    textoEntrar: {
        width:36,
        color: "#ffffff"
    },

    separacao: {
        width: 840,
        height: 49,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },

    linha: {
        width: 280,
        height: 5,
        backgroundColor: "rgba(13, 38, 63, 0.25)",
        borderRadius: 15
    },

    textoSeparacao: {
        width: 24,
        color: "rgba(13, 38, 63, 0.25)",
        marginLeft: 38,
        marginRight: 38
    },

    botaoGoogle: {
        width: 840,
        height: 108,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: "rgba(13, 38, 63, 0.25)",
        alignItems: "center",
        justifyContent: "center"
    },

    imagemGoogle: {
        width: 48,
        height: 48,
        marginRight: 20
    },

    textoGoogle: {
        width: 36,
        color: "#003F97",
        fontWeight: "semibold"
    },
})
