import { Image, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import { Picker } from '@react-native-picker/picker';
import { useState } from "react";


export default function editarperfil() {

    const [selectedEspecialidade, setSelectedEspecialidade] = useState<string>('Tecnico de Redes');

    return(
        <ImageBackground source={require('@/assets/imgs/FundoMobile.png')}>
            <Text>Arthur</Text>
            <Text>arthur@aluno.senai.br</Text>
            <Image source={require('@/assets/imgs/Foto.png')}/>
            <View>
                <Image source={require('@/assets/imgs/TrocarFoto.png')}/>
            </View>
            <View>
                <Text>Editar Perfil</Text>
                <View>
                    <Text>Nome do tecnico</Text>
                    <TextInput/>
                </View>
                <View>
                    <Text>Especialidade</Text>
                    <View>
                    <Picker selectedValue={selectedEspecialidade} onValueChange={(itemValue) => setSelectedEspecialidade(itemValue)}>
                        <Picker.Item label="Tecnico de Redes" value="Tecnico de Redes"/>
                        <Picker.Item label="Instalador" value="Instalador"/>
                    </Picker>
                    </View>
                </View>
            </View>
            <View>
                <View>
                    <Text>ER</Text>
                </View>
                <View>
                    <Text>Equipe de Redes</Text>
                    <View>
                        <Image source={require('@/assets/imgs/Mapa.png')}/>
                        <Text>Av. Paulista, 1000 
                            12º andar - Datacenter B</Text>
                    </View>
                </View>
            </View>
            <Pressable>
                <Image source={require('@/assets/imgs/SalvarAlteracao.png')}/>
                <Text>Salvar alterações</Text>
            </Pressable>
        </ImageBackground>
    )
}

const estilos = StyleSheet.create({

})