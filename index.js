import express from 'express'
import { dadosCalculo } from './dados.js';
import somar from './soma.js';

const app = express()
const PORTA = 3000

app.listen(PORTA, ()=>{
    let data = new Date()
    console.log(`Servidor iniciado em ${data} \nRodando em http://localhost:${PORTA}`)
})

app.get('/produtos', (req, res) => {
    res.json('Lista de produtos cadastrados')
})

app.post('/produtos', (req, res) => {
    res.json('Produto criado com sucesso')
})

app.put('/produtos', (req, res) => {
    res.json('Produto atualizado com sucesso')
})

app.delete('/produtos', (req, res) => {
    res.json('Produto excluído com sucesso')
})