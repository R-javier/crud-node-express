//Importamos express
import express from "express"
//1 CREAR INSTANCIA DE APLICACION
const app = express();
//Devuelve objeto

//Middleware
app.use(express.json())


   const usuarios = [
  { id: 1, nombre: "Ana" },
  { id: 2, nombre: "Javier" },
  { id: 3, nombre: "Lucía" }
];

//Get solicia un recurso
app.get("/", (req, res) => {
   res.send("Clientes Ok desde mi backend")
    
})

app.get("/usuarios", (req, res) => {
    res.json(usuarios)
})

app.get("/usuarios/:id", (req, res) => {
    const userId = parseInt(req.params.id)
    const usuario = usuarios.find(user => user.id === userId);
    res.json(usuario)
   
   

})

app.put("/usuarios/:id", (req, res) => {
    const usuarioId = parseInt(req.params.id)
    const usuarioIndex = usuarios.findIndex(usuario => usuario.id === usuarioId)
    console.log(usuarioIndex);
    
    usuarios[usuarioIndex] = {
        ...usuarios[usuarioIndex],
        ...req.body
    }

     if(usuarioIndex === -1){
        res.status(404).json({error: "Usuario no encontrado"})
    }

    res.json(usuarios[usuarioIndex])
})

app.post("/usuarios", (req, res) => {
    const nuevoUsuario = {
        ...req.body,
        id: usuarios.length + 1
    }
    usuarios.push(nuevoUsuario);
    
})

app.delete("/usuarios/:id", (req, res) => {
    const usuarioId = parseInt(req.params.id)
    const usuarioIndex = usuarios.findIndex(usuario => usuario.id === usuarioId)

     if(usuarioIndex === -1){
      return  res.status(404).json({error: "Usuario no encontrado"})
    }

    usuarios.splice(usuarioIndex, 1)
    res.status(204)
})

const PORT = 3001

//PONEMOS A ESCUCHAR NUESTRA APP
app.listen(PORT, () => {
    console.log(`Escuchando en http://localhost:${PORT}`);
    // console.log(`Escuchando en http://localhost:${}`);
    
})

