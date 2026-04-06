import React from 'react';
import { View, Text, Button, Alert, Image } from 'react-native';

export default function ProdutosScreen() {
  return (
    <View>

      <View>
        <Image 
          source={{ uri: 'pneu preto.jpg' }} 
          style={{ width: 100, height: 100 }} 
        />
        <Text>pneu preto</Text>
        <Text>Preço: R$ 10</Text>
        <Text>PIX: R$ 9</Text>
        <Button title="Comprar" onPress={() => Alert.alert("Produto comprado")} />
      </View>

      <View>
        <Image 
          source={{ uri: 'pneu drift.jpg' }} 
          style={{ width: 100, height: 100 }} 
        />
        <Text>pneu drift </Text>
        <Text>Preço: R$ 20</Text>
        <Text>PIX: R$ 18</Text>
        <Button title="Comprar" onPress={() => Alert.alert("Produto comprado")} />
      </View>

      <View>
        <Image 
          source={{ uri: 'pneu grande.jpg' }} 
          style={{ width: 100, height: 100 }} 
        />
        <Text>Pneu Grande</Text>
        <Text>Preço: R$ 30</Text>
        <Text>PIX: R$ 27</Text>
        <Button title="Comprar" onPress={() => Alert.alert("Produto comprado")} />
      </View>

      <View>
        <Image 
          source={{ uri: 'pneu maciço.webp' }} 
          style={{ width: 100, height: 100 }} 
        />
        <Text>Pneu Resistente</Text>
        <Text>Preço: R$ 40</Text>
        <Text>PIX: R$ 36</Text>
        <Button title="Comprar" onPress={() => Alert.alert("Produto comprado")} />
      </View>

      <View>
        <Image 
          source={{ uri: 'promoçao.jpg' }} 
          style={{ width: 100, height: 100 }} 
        />
        <Text>Pneu Promoçao</Text>
        <Text>Preço: R$ 50</Text>
        <Text>PIX: R$ 45</Text>
        <Button title="Comprar" onPress={() => Alert.alert("Produto comprado")} />
      </View>

    </View>
  );
}