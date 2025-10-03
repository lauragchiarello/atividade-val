import { View, StyleSheet } from 'react-native'
import Quadrado from './components/Quadrado'

export default function App() {
  return (
    <View style={estilos.container}>

      <View style={estilos.header}>


        <View style={[estilos.header1, {borderWidth: 1, height: '100%' }]}>
        <View style={[estilos.esquerda]}>
            <Quadrado lado2={30} lado1={80} cor="yellow" />
            <Quadrado lado2={30} lado1={80} cor="blue" />
            <Quadrado lado2={30} lado1={80} cor="green" /> 
          </View>
          <View style={[estilos.direita]}>
            <Quadrado lado2={30} lado1={80} cor="yellow" />
            <Quadrado lado2={30} lado1={80} cor="blue" />
            <Quadrado lado2={30} lado1={80} cor="green" />
          </View>
        </View>


        <View style={[estilos.header2, {borderWidth: 1, height: '100%'}]}>
          <View style={estilos.quadrado1}>
            <Quadrado lado2={50} lado1={80} cor="blue"/>
          </View>
          <View style={estilos.quadrado2}>
            <Quadrado lado2={100} lado1={80} cor="yellow"/>
          </View>
        </View>
      </View>

      <View style={estilos.body}>
        <Quadrado lado2={300} lado1={70} cor="yellow" />
        <Quadrado lado2={300} lado1={70} cor="blue" />
        <Quadrado lado2={300} lado1={70} cor="green" />
        <Quadrado lado2={300} lado1={70} cor="orange" />
      </View>

      <View style={estilos.footer}>
        <Quadrado lado2={75} lado1={70} cor="yellow" />
        <Quadrado lado2={100} lado1={70} cor="blue" />
        <Quadrado lado2={125} lado1={70} cor="green" />
        <Quadrado lado2={150} lado1={70} cor="orange" />
      </View>

    </View>
  )
}

const estilos = StyleSheet.create({

  header: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderWidth: 1
  },

  header1: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  esquerda: {
    marginTop: 30,
    flexDirection: 'column',
    gap: 30,

  },

  direita: {
    marginTop: 30,
    flexDirection: 'column',
    gap: 30,
  },
  
  header2: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  quadrado1: { 
    marginLeft: 20,
  },


  body: {
    flex: 1,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  footer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    borderWidth: 1,
  },

  container: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: 'white',
  }
})






/*
  container: {
  flex: 1,
  flexDirection: 'row',
  justifyContent: 'flex-start',
  alignItems: 'flex-start',
  backgroundColor: 'white',
  paddingTop: 36,
  paddingLeft: 16
}
  */