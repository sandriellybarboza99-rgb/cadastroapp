import { View, Text, TextInput, Button, TouchableOpacity, ScrollView } from "react-native";
import { useState } from "react";
import { Picker } from "@react-native-picker/picker";

export default function Cadastro() {
    const [nome, setNome] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [curso, setCurso] = useState<string>("FrontEnd");
    const [mesInicio, setMesInicio] = useState<string>("Março");
    const [turno, setTurno] = useState<string>("Manhã");
    const [data, setData] = useState<string>("");

    function Salvar() {
        if (!nome || !email) return;
        alert(`Salvo!\nNome: ${nome}\nCurso: ${curso}\nInício: ${mesInicio}\nTurno: ${turno}`);
    }

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20, gap: 15, backgroundColor: "#121212" }}>
            
            <Text style={{ fontSize: 25, color: "#FFF", textAlign: "center", marginBottom: 10 }}>Cadastro</Text>

            <Text style={{ color: "#00FFFF", fontSize: 16 }}>Nome:</Text>
            <TextInput
                placeholder="Seu nome"
                placeholderTextColor="#888"
                value={nome}
                onChangeText={setNome}
                style={{ borderWidth: 2, borderColor: "#333", borderRadius: 10, padding: 10, color: "#FFF" }}
            />

            <Text style={{ color: "#00FFFF", fontSize: 16 }}>E-mail:</Text>
            <TextInput
                placeholder="Seu e-mail"
                placeholderTextColor="#888"
                value={email}
                onChangeText={setEmail}
                style={{ borderWidth: 2, borderColor: "#333", borderRadius: 10, padding: 10, color: "#FFF" }}
            />

            <Text style={{ color: "#00FFFF", fontSize: 16 }}>Curso:</Text>
            <View style={{ borderWidth: 2, borderColor: "#333", borderRadius: 10, backgroundColor: "#1E1E1E" }}>
                <Picker selectedValue={curso} onValueChange={setCurso} style={{ color: "#FFF" }}>
                    <Picker.Item label="Back-End" value="BackEnd" />
                    <Picker.Item label="Front-End" value="FrontEnd" />
                    <Picker.Item label="Full-Stack" value="FullStack" />
                </Picker>
            </View>

            <Text style={{ color: "#00FFFF", fontSize: 16 }}>Início da Turma:</Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
                {["Março", "Abril", "Maio"].map((mes, index) => (
                    <TouchableOpacity key={index} onPress={() => setMesInicio(mes)} 
                        style={{ padding: 10, borderWidth: 2, borderColor: mesInicio === mes ? "#00FFFF" : "#333", borderRadius: 10 }}>
                        <Text style={{ color: "#FFF" }}>{mes}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={{ color: "#00FFFF", fontSize: 16 }}>Turno:</Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
                {["Manhã", "Tarde", "Noite"].map((t, index) => (
                    <TouchableOpacity key={index} onPress={() => setTurno(t)} 
                        style={{ flex: 1, alignItems: "center", padding: 10, backgroundColor: turno === t ? "#8A2BE2" : "#333", borderRadius: 10 }}>
                        <Text style={{ color: "#FFF", fontWeight: "bold" }}>{t}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={{ color: "#00FFFF", fontSize: 16 }}>Data de Nascimento:</Text>
            <TextInput
                placeholder="DD/MM/AAAA"
                placeholderTextColor="#888"
                value={data}
                onChangeText={setData}
                keyboardType="numeric"
                style={{ borderWidth: 2, borderColor: "#333", borderRadius: 10, padding: 10, color: "#FFF" }}
            />

            <View style={{ marginTop: 20 }}>
                <Button title="Salvar Cadastro" onPress={Salvar} color="#00FFFF" />
            </View>

        </ScrollView>
    );
}