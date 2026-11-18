import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Card from '@/components/Card';
import { Brand } from '@/constants/theme';


type DescriptionCardProps = {
    descricao: string; // ex.: "Descrição do cliente"
};

export default function DescriptionCard({ descricao }: DescriptionCardProps) {
    return (
        <Card>
            <View style={styles.row}>
                <Text style={styles.title}>Descrição do Serviço</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.descricao}>{descricao}</Text>
            </View>
        </Card>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    descricao: {
        color: Brand.textoSecundario,
        borderRadius: 8,
        fontSize: 15,
        fontWeight: '600',
        borderWidth: 1,
        borderColor: Brand.borda,
        backgroundColor: Brand.corDeFundo,
        padding: 5,
    },
    title: {
        color: Brand.azulEscuro,
        fontSize: 20,
        fontWeight: '600',
    }
});