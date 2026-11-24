import { Image, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import { Picker } from '@react-native-picker/picker';
import { useState } from "react";
import { useRouter } from "expo-router";


export default function editarperfil() {

    const [selectedEspecialidade, setSelectedEspecialidade] = useState<string>('Tecnico de Redes');
    const router = useRouter()

    return(
        <ImageBackground style={estilos.main} source={require('@/assets/imgs/FundoMobile.png')}>
            <Text style={estilos.nome}>Arthur</Text>
            <Text style={estilos.email}>arthur@aluno.senai.br</Text>
            <Image style={estilos.foto} source={require('@/assets/imgs/Foto.png')}/>
            <Pressable style={estilos.botaoMudarFoto}>
                <Image style={estilos.iconeMudarFoto} source={require('@/assets/imgs/TrocarFoto.png')}/>
            </Pressable>
            <View style={estilos.viewMudarDados}>
                <Text style={estilos.tituloMudarDados}>Editar Perfil</Text>
                <View style={estilos.ViewInput}>
                    <Text style={estilos.label}>Nome do tecnico</Text>
                    <TextInput style={estilos.input}/>
                </View>
                <View style={estilos.ViewInput}>
                    <Text style={estilos.label}>Especialidade</Text>
                    <View style={estilos.select}>
                    <Picker selectedValue={selectedEspecialidade} onValueChange={(itemValue) => setSelectedEspecialidade(itemValue)}>
                        <Picker.Item label="Tecnico de Redes" value="Tecnico de Redes"/>
                        <Picker.Item label="Instalador" value="Instalador"/>
                    </Picker>
                    </View>
                </View>
            </View>
            <View style={estilos.viewEquipe}>
                <View style={estilos.iconeEquipe}>
                    <Text style={estilos.textoIconeEquipe}>ER</Text>
                </View>
                <View style={estilos.viewTextoEquipe}>
                    <Text style={estilos.textoTituloEquipe}>Equipe de Redes</Text>
                    <View style={estilos.viewLocalizacao}>
                        <Image style={estilos.iconeLocalizacao} source={require('@/assets/imgs/Mapa.png')}/>
                        <Text style={estilos.textoLocalizacao}>Av. Paulista, 1000 
                            12º andar - Datacenter B</Text>
                    </View>
                </View>
            </View>
            <Pressable style={estilos.BotaoSalvarAlteracao} onPress={() => router.push('/perfil')}>
                <Image style={estilos.iconeBotaoSalvarAlteracao} source={require('@/assets/imgs/SalvarAlteracao.png')}/>
                <Text style={estilos.textoBotaoSalvarAlteracao}>Salvar alterações</Text>
            </Pressable>
        </ImageBackground>
    )
}

const estilos = StyleSheet.create({
    main:{
        flex: 1,
        alignItems: "center",
        flexDirection: "column"
    },

    nome:{
        fontSize: 23,
        fontWeight: "bold",
        color: "#FFFFFF",
        position: "absolute",
        top: 150
    },

    email:{
        fontSize: 14,
        fontWeight: "semibold",
        color: "#FFFFFF",
        position: "absolute",
        top: 180
    },

    foto:{
        width: 145,
        height: 145,
        borderRadius: 7,
        borderWidth: 0.3,
        borderColor: "rgba(13, 38, 63, 0.25)",
        position: "absolute",
        top: 200
    },

    botaoMudarFoto:{
        backgroundColor: "#003F97",
        width: 43,
        height: 43,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        top: 320,
        left: 230
    },

    iconeMudarFoto:{
        width: 23,
        height: 23
    },

    viewMudarDados:{
        width: 335,
        height: 335,
        borderRadius: 10,
        flexDirection: "column",
        justifyContent: "flex-end",
        alignItems: "center",
        borderWidth: 0.3,
        borderColor: "rgba(13, 38, 63, 0.25)",
        marginTop: 170
    },

    tituloMudarDados:{
        fontSize: 23,
        fontWeight: "bold"
    },

    ViewInput:{
        width: 306,
        height: 51,
        flexDirection: "column",
        justifyContent: "flex-start"

    },

    label:{
        color: "#003F97",
        fontSize: 11,
        fontWeight: "semibold"
    },

    input:{
        borderWidth: 0.3,
        borderColor: "rgba(13, 38, 63, 0.25)",
        borderRadius: 7,
        width: 306,
        height: 29,
        paddingTop: 0,
        paddingBottom: 0,
        paddingLeft: 8
    },

    select:{
        borderWidth: 0.3,
        borderColor: "rgba(13, 38, 63, 0.25)",
        borderRadius: 7,
        width: 306,
        height: 29,
        justifyContent: "center",
    },

    viewEquipe:{
        borderWidth: 0.3,
        borderColor: "rgba(13, 38, 63, 0.25)",
        borderRadius: 7,
        width: 335,
        height: 116,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        marginTop: 20
    },

    iconeEquipe:{
        width: 72,
        height: 72,
        borderRadius: 14,
        backgroundColor: "#003D9B",
        alignItems: "center",
        justifyContent: "center"
    },

    textoIconeEquipe:{
        fontSize: 29,
        fontWeight: "semibold",
        color: "#FFFFFF"
    },

    viewTextoEquipe:{
        width: 150,
        height: 50,
        flexDirection: "column",
        marginLeft: 20,
    },

    textoTituloEquipe:{
        fontSize: 17,
        fontWeight: "semibold",
        color: "rgba(13, 38, 63, 1)"
    },

    viewLocalizacao:{
        flexDirection: "row"
    },

    iconeLocalizacao:{
        width: 17,
        height: 17
    },

    textoLocalizacao:{
        fontSize: 10,
        color: "rgba(13, 38, 63, 1)",
        opacity: 0.75
    },

    BotaoSalvarAlteracao:{
        width: 306,
        height: 39,
        borderRadius: 7,
        backgroundColor: "rgba(0, 63, 151, 1)",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        marginTop: 20
    },

    iconeBotaoSalvarAlteracao:{
        width: 17,
        height: 17,
        marginRight: 5
    },

    textoBotaoSalvarAlteracao:{
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "semibold"
    }
})




