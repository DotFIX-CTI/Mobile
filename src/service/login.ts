import { dados, respostaToken } from "@/@types/DadosLogin";
import { api } from "./api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export async function auth(dado: dados) : Promise <respostaToken>
{
    const response = await api.post<respostaToken>("Autenticacao/login", dado)

    const Token = response.data.token;
    const chaveToken = process.env.EXPO_PUBLIC_TOKEN_KEY;

    if (Token && chaveToken) {
        await AsyncStorage.setItem(chaveToken, Token);
    }

    return response.data
}