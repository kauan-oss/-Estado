import React from 'react';
import { View, Text, Button} from 'react-native';
import { useState } from 'react';

import dislikePin from './assets/imagens/dislike.jpeg';
import likePin from './assets/imagens/like.jpeg';

export default function App() {
  const [like, setLike] = useState(0);
  return (
    <View style = {{ marginTop: 50}}>
      <Text> FeedBack: {like} </Text>

      <Button
      style = {{height: 1000, width: 100}} 
      title = "Like"
      onPress={()=> setLike(like + 1)}
      />    

      <Button
      style = {{weight: 50, width: 100}}
      title = 'dislike'
      onPress = {()=> setLike(like - 1)}
      />

    </View>
  );
}