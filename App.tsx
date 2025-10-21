import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import Futbolista from './components/Futbolista'

export default function App() {
  return (
    <View style={styles.contenedor}>
      <Image
      style={styles.logo} 
      source={require("./assets/campeones.png")}
      contentFit='fill'
      />
      <View style={styles.campo}>

        <View style={styles.fila}>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"} colorFondo={"#a2d6eeff"}/>
        </View>

         <View style={styles.fila}> 
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        </View>

        <View style={styles.fila}>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        </View>

        <View style={styles.fila}>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        </View>

        <View style={styles.fila}>
        <Futbolista nombre={"Casillas"} dorsal={1} puesto={"portero"}/>
        </View>
      </View>
      </View>
  )
 }

const styles = StyleSheet.create({
  
  contenedor: {
    flex: 1
  },

  logo: {
    width:"100%",
    height:250
  },

  campo: {
    flex:1,
    justifyContent: "center",
    backgroundColor: "#468944ff",
    padding: 20,
    rowGap:20
  },

  fila: {
    flexDirection:"row",
    justifyContent: "space-around"
  }


})