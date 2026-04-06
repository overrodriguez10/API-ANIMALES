const express = require ('express');
const app = express();
const cors = require('cors');
app.use(cors());

const animales =[
    {
        nombre: "perro",
        comida: "croqueta",
        bebida: "agua",
        img: "https://i.ibb.co/hJVgjLJw/ilustracion-cachorro-dibujos-animados-feliz-1308-166286-1.avif"
    },

    {
        nombre: "gato",
        comida: "pescado",
        bebida: "agua",
        img: "https://i.ibb.co/rJ6NsxR/images-1.jpg"
        
    },

    {
        nombre: "cerdo",
        comida: "afrecho",
        bebida: "agua",
        img: "https://i.ibb.co/N6700grR/ilustracion-vectorial-plana-cerdo-dibujo-mano-dibujos-animados-cerdo-ilustracion-vectoria-aislada-50.avif"
    },

    {
        nombre: "gallina",
        comida: "maiz",
        bebida: "agua",
        img: "https://i.ibb.co/QFfjC64v/Color-7-5.jpg"
    }
]

app.get('/',(req,res)=>{
    res.send('api animales')
})

app.get('/animales',(req,res)=>{
    res.json(animales)
})

app.listen(3000,()=>{
    console.log("servidor on")
})

