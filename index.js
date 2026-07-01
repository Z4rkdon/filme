// npm init
// npm i express
// RAPIDAPI CLIENT
// localhost

const express = require("express")
const app = express()
const port = 3000
app.use(express.json())
const fs = require('fs')


app.post("/filmes", (req, res) => {
    const filme = req.body
    if (!filme || Object.keys(filme).length == 0) {
        return res.status(400).json({ resposta: "Body não preenchido" })
    } else {
        try {
            const bd = JSON.parse(fs.readFileSync("filmes.json", 'utf8'))
            bd.push(filme)
            fs.writeFileSync("filmes.json", JSON.stringify(bd), "utf8")
            res.status(200).json({ resposta: "Filme cadastrado com sucesso!!!"})
        } catch (error) {
            res.status(500).json({ resposta: error.message })
        }
    }    
})


app.get("/filmes", (req, res) => {
    try {
        const filme = JSON.parse(fs.readFileSync("filmes.json", "utf8"))
        res.status(200).json(filme)
    } catch (error) {
        res.status(500).json({ resposta: error.message })
    }
})


app.get("/filmes/:id", (req, res) => {
    const id = req.params.id
    try {
        const filmes = JSON.parse(fs.readFileSync("filmes.json", "utf8"))
        const filme_encontrado = filmes.find((m) => m.id == id)
        if (!filme_encontrado) {
            return res.status(404).json({ error: "Filme não encontrado :("})
        }
        res.status(200).json(filme_encontrado)
    } catch (error) {
        res.status(500).json({ resposta: error.message })
    }
})


app.get("/filmes/genero/:genero", (req, res) => {
    const generoBusca = req.params.genero.toLowerCase()
    try {
        const filme = JSON.parse(fs.readFileSync("filmes.json", "utf8"))
        const filmesFiltrados = filme.filter(
            (m) => m.genero && m.genero.toLowerCase() == generoBusca
        )
        if (filmesFiltrados.length == 0) {
            return res.status(404).json({ resposta: "Não existe filme desse genero"})
        }
        res.status(200).json(filmesFiltrados)
    } catch (error) {
        res.status(500).json({ resposta: error.message })
    }
})


app.delete("/filmes/:id", (req, res) => {
    const id = req.params.id
    try {
        const filme = JSON.parse(fs.readFileSync("filmes.json", "utf8"))
        const filmeExiste = filme.some(m => m.id == id)
        if (!filmeExiste) {
            return res.status(404).json({ resposta: "Filme não encontrado" })
        }
        const filmesAtualizados = filme.filter(m => m.id != id)
        fs.writeFileSync('filmes.json', JSON.stringify(filmesAtualizados), 'utf8')
        res.status(200).json({ resposta: "Filme removido com sucesso!" })
    } catch (error) {
        res.status(500).json({ resposta: error.message })
    }
})
        
app.listen(port, () => {
    console.log("API de Filmes executando na porta " + port)
})