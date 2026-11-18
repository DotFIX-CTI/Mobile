import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

interface CardUsuarioProps {
    nome: string;
    email: string;
    foto: any;
}

export default function Cardusuario({ nome, email, foto } : CardUsuarioProps) {

    const router = useRouter()

  return (
    <View style={estilos.card}>
        <Image style={estilos.imagemFuncionario} source={foto}/>
        <View style={estilos.informacaoFuncionario}>
            <Text style={estilos.nomeFuncionario}>{nome}</Text>
            <Text style={estilos.emailFuncionario}>{email}</Text>
        </View>
        <Pressable style={estilos.botaoEditar} onPress={() => router.push('/editarperfil')}>
            <Image style={estilos.imagemEditar} source={require('@/assets/imgs/Editar.png')}/>
        </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
    card:{
        width: 335,
        height: 116,
        borderRadius: 10,
        borderColor:"rgba(13, 38, 63, 0.25)",
        borderWidth: 0.3,
        paddingBottom: 14,
        paddingLeft: 14,
        flexDirection: "row",
        marginBottom: 21
    },

    imagemFuncionario:{
        width: 87,
        borderRadius: 7,
        height: 87,
        marginTop: 14,
        marginRight: 10
    },


    informacaoFuncionario:{
        flexDirection: "column",
        marginTop: 14,
        width: 150,
        marginRight: 35
    },

    nomeFuncionario:{
        fontSize: 14,
        color:"rgba(13, 38, 63, 1)"
    },

    emailFuncionario:{
        fontSize: 14,
        color: "rgba(13, 38, 63, 1)",
        opacity: 0.75
    },

    botaoEditar:{
        width: 38,
        height: 36,
        borderBottomLeftRadius: 21,
        borderTopRightRadius: 10,
        backgroundColor: "#003D9B",
        justifyContent: "center",
        alignItems: "center"
    },

    imagemEditar:{
        width: 17,
        height: 17
    },
})