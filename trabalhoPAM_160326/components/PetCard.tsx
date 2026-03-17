import { View, Text, StyleSheet, Image } from "react-native";

export function PetCard({nome, raca, idade, imagem}){
    return(
        <View style={estilos.card}>
                <Image source={imagem} style={estilos.imagem}/>
                <View style={estilos.textos}>
                <Text>{nome}</Text>
                <Text>{raca}</Text>
                <Text>{idade}</Text>
                </View>
        </View>
    );
}

const estilos = StyleSheet.create({
    card:{
    margin: 5,        // Espaço entre os cards
    padding: 10,
    backgroundColor: '#777', // Cor de fundo que você está usando
    borderRadius: 10,
    alignItems: 'center',
    width: '50%',
  },
  imagem: {
    width: 150,    // A imagem ocupa toda a largura do card
    height: 120,      // Altura fixa para não distorcer
    borderRadius: 8,
  },
    textos: {
        marginLeft: 5,
        alignItems: 'center'
    }
})