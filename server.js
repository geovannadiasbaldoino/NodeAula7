import express from 'express'
const app = express()
const PORTA = 3000

app.use(express.json())

//simulação de um banco de dados em memória para visualizar a manipulação do dados
let produtos = [
    {id: 1, nome: 'Teclado', preco: 250},
    {id: 2, nome: 'Mouse Gamer', preco: 150},
    {id: 3, nome: 'Monitor', preco: 1500},
    {id: 4, nome: 'Gabinete', preco: 430},
    {id: 5, nome: 'WebCam', preco: 160},
]

app.listen(PORTA, (req, res) => {
    let data = new Date()
    console.log(`Servidor Node iniciado em ${data} \nRodando em http://localhost:${PORTA}`)
})

app.get('/produtos', (req, res) => {
    res.json(produtos)
})

app.post('/produtos', (req, res) => {
    //inserindo dados em produtos
    //captura os dados enviados no corpo da requisição (body)
    const {id, nome, preco} = req.body
    //adicionar um novo produto
    const novoProduto = {
        id: id,
        nome: nome,
        preco: preco
    }
    //insere o produto novo em produtos
    produtos.push(novoProduto)

    //verificação
    res.status(201).json({
        mensagem: 'Produto cadastrado com sucesso', 
        produto: novoProduto
    })
})

//PUT: atualiza um produto existente encontrando-o através de um ID dinâmico na url (:id)
app.put('/produtos/:id', (req, res) => {
    const {id} = req.params
    const {nome, preco} = req.body

    //Procura o produto na nossa lista(convertendo o ID da URL de texto para número)
    let produto = null
    for(let i = 0; i < produtos.length; i++){
        if(produtos[i].id === parseInt(id)){
            produto = produtos[i]
            break; //para o laço quando encontrar
        } 
    }

    if (!produto) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado'
            })
        }

    //alterar os dados do produto encontrado
    produto.nome = nome;
    produto.preco = preco;

    res.json({
        mensagem: 'produto atualizado com sucesso',
        produto: produto
    })
})

app.delete('/produtos/:id', (req, res) => {
    const{id} = req.params
    
    let produtoExist = false
    for(let i = 0; i < produtos.length; i++){
        if(produtos[i].id === parseInt(id)){
            produtoExist = true
            break; //para o laço quando encontrar
        } 
    }

    if (!produtoExist) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado para exclusão'
            })
    }

    let novoProdutos = []

    for (let i = 0; i < produtos.length; i++){
        if(produtos[i].id !== parseInt(id)){
            novoProdutos.push(produtos[i])
        }
    }
    produtos = novoProdutos

    res.json({
        mensagem: "Produto Excluído com sucesso"
    })
})