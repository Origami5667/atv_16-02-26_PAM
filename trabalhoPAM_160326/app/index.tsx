import { View, Text, FlatList, StyleSheet } from "react-native";
import {DATA} from "../components/datas/data_pet";
import {PetCard} from "../components/PetCard";
import {Cabecalho} from "../components/cabecalho";

export default function Index(){
    return (
        <View style={estilos.container}>
            <Cabecalho/>
            <FlatList
                data={DATA}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) =>
                (
                    <PetCard
                        nome={item.nome}
                        raca={item.raca}
                        imagem={item.imagem}
                        idade={item.idade}
                    />
                )
                
                }
                numColumns={2}
            />
        </View>
    );
}

const estilos = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    }
})