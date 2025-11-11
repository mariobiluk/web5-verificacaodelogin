const express = require('express')
const app = express()

const cors = require('cors')

const PORT = 3000 //PORT do TCP
const hostname = 'localhost' //endereço IP = 127.0.0.1 do servidor de teste

//------------ middlewares --------------

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors())
//-----------------------------------------

app.get('/',(req,res)=>{
    res.status(200).json({message: 'olá mundo!'})
})

app.post('/login',(req,res)=>{
    const email_bd = 'tuiterbiluk@gmail.com'
    const senha_bd = 2008

    const valores = req.body

    console.log(valores)

    if(email_bd===valores.email){
        if(senha_bd===valores.senha){
            return res.status(200).json({message: `login realizado com sucesso!`})
        }else{
            return res.status(403).json({message: `Acesso não autorizado!`})
        }
    }else{
        return res.status(404).json({message: `usuário não encontrado`})
    }
})

//-----------------Server------------------

app.listen(PORT,hostname, ()=>{
    console.log(`http://${hostname}:${PORT}`)
})
