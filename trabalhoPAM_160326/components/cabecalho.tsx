import { View, Text, StyleSheet, Image } from "react-native";

export function Cabecalho(){
    return(
        <View style={estilos.container}>
                <View style={estilos.user}>
                <Image source={require("../assets/images/user_icon.jpg")} style={estilos.imagem}/>
                <View style={estilos.texto}>
                <Text>Juliano Calabresa</Text>
                <Text>Calabresando@gmail.com</Text>
                </View>
            </View>
            <View style={estilos.navegacao}>
                <Text>Cat</Text>
                <Text>Dog</Text>
                <Text>Bird</Text>
            </View>
        </View>
    );
}

const estilos = StyleSheet.create({
    container: {
    paddingHorizontal: 10, // Mesma margem lateral que você usar na FlatList
    paddingVertical: 20,
    width: '100%',
    color: "white"
  },
  user: {
    backgroundColor: 'blue',
    borderRadius: 10,
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
    // ESSA LINHA ABAIXO É A CHAVE:
    alignSelf: 'stretch', 
  },
  navegacao: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    marginTop: 15,
    paddingHorizontal: 5, // Pequeno ajuste para os nomes não colarem na borda
  },
    imagem:{
        borderRadius: 100,
        width: 50,
        height: 50
    },
    texto:{
        margin: 10,
        color: 'white'
    }
})