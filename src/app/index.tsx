import { View, Text, TextInput, Button, Image } from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Index() {
    const [email, setEmail] = useState<string>("");
    const [senha, setSenha] = useState<string>("");

    function Entrar() {
        if (!email || !senha) return;
        router.push("/cadastro" as any);
    }

    return (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 15, backgroundColor: "#121212" }}>
            
            <Image source={require("../images/logo-stream.png")} style={{ width: 150, height: 150 }} />
            
            <Text style={{ fontSize: 30, color: "#00FFFF", fontWeight: "bold" }}>VELO</Text>

            <TextInput
                placeholder="Digite seu e-mail"
                placeholderTextColor="#888"
                value={email}
                onChangeText={setEmail}
                style={{ borderWidth: 2, borderColor: "#333", borderRadius: 10, padding: 10, width: "80%", color: "#FFF" }}
            />

            <TextInput
                placeholder="Digite sua senha"
                placeholderTextColor="#888"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
                style={{ borderWidth: 2, borderColor: "#333", borderRadius: 10, padding: 10, width: "80%", color: "#FFF" }}
            />

            <Button title="Entrar / Cadastrar" onPress={Entrar} color="#8A2BE2" />
            
        </View>
    );
}