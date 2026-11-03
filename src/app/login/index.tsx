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
                />
                <Text style={estilo.textoInput}>Senha de Acesso</Text>
                <TextInput
                    style={estilo.Input}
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

    },

    opcao: {

    },

    opcaoColaborador: {

    },

    imagemColaborador: {

    },

    textoColaborador: {

    },

    opcaoTecnico: {

    },

    imagemTecnico: {

    },

    textoTecnico: {

    },

    login: {

    },

    logo: {

    },

    titulo: {

    },

    subtitulo: {

    },

    textoInput: {

    },

    Input: {

    },

    viewEsqueceuSenha: {

    },

    botaoEsqueceuSenha: {

    },

    textoEsqueceuSenha: {

    },

    botaoEntrar: {

    },

    imagemEntrar: {

    },

    textoEntrar: {

    },

    separacao: {

    },

    linha: {

    },

    textoSeparacao: {

    },

    botaoGoogle: {

    },

    imagemGoogle: {

    },

    textoGoogle: {

    },
})
