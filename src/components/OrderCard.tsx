import { useRouter } from 'expo-router';
import { Clock, MapPin } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';

// Status possíveis de uma OS. Os nomes batem com os chips do filtro.
export type StatusOrdem = 'agendados' | 'anteriores' | 'em execução' | 'atrasados';

// Cor lateral e do título para cada status (vem do Brand).
const STATUS_COLOR: Record<StatusOrdem, string> = {
    agendados: Brand.agendados,
    anteriores: Brand.anteriores,
    'em execução': Brand.emExecucao,
    atrasados: Brand.atrasados,
};

export type Ordem = {
    id: string;        // número da OS, ex.: "9482" (vira "FIX-9482")
    titulo: string;    // "Link Dedicado 10Gbps"
    data: string;      // 07/03/26"
    cliente: string;   // "TechHub Soluções S/A"
    endereco: string;
    hora: string;      // "09:20"
    distancia: string; // "12Km"
    status: StatusOrdem;
};

export default function OrderCard({ ordem }: { ordem: Ordem }) {
    const router = useRouter();
    const cor = STATUS_COLOR[ordem.status];

    return (
        <Pressable
            onPress={() =>
                router.push({
                    pathname: '/agenda/[id]',
                    params: { id: ordem.id, status: ordem.status },
                })
            }
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`Ordem de serviço FIX-${ordem.id}, ${ordem.titulo}`}>
            {/* Faixa lateral na cor do status */}
            <View style={[styles.bar, { backgroundColor: cor }]} />

            <View style={styles.content}>
                <View style={styles.info}>
                    <Text style={styles.protocolo}>OS #FIX-{ordem.id}</Text>
                    <Text style={[styles.titulo, { color: cor }]}>
                        {ordem.titulo.toUpperCase()}
                    </Text>
                    <Text style={styles.cliente}>
                        {ordem.data} - {ordem.cliente}
                    </Text>
                    <Text style={styles.endereco}>{ordem.endereco}</Text>
                </View>

                <View style={styles.footer}>
                    <View style={styles.row}>
                        <Clock color={Brand.azulEscuro} size={20} strokeWidth={2.2} />
                        <Text style={styles.footerText}>{ordem.hora}</Text>
                    </View>
                    <View style={styles.row}>
                        <MapPin color={Brand.azulEscuro} size={20} strokeWidth={2.2} />
                        <Text style={styles.footerText}>{ordem.distancia}</Text>
                    </View>
                </View>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',  // faixa à esquerda, conteúdo à direita
        minHeight: 150,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Brand.borda,
        backgroundColor: Brand.white,
        overflow: 'hidden',    // a faixa respeita os cantos arredondados
        shadowColor: Brand.azulPrincipal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 3,
    },
    pressed: {
        opacity: 0.7,
    },
    bar: {
        width: 14,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between', // texto em cima, hora/distância embaixo
        gap: 12,
        padding: 14,
    },
    info: {
        gap: 2,
    },
    protocolo: {
        color: Brand.textoSecundario,
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    titulo: {
        fontSize: 20,
        fontWeight: '800',
    },
    cliente: {
        color: Brand.azulEscuro,
        fontSize: 16,
        fontWeight: '700',
    },
    endereco: {
        color: Brand.cinza,
        fontSize: 14,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    footerText: {
        color: Brand.azulEscuro,
        fontSize: 20,
        fontWeight: '700',
    },
});