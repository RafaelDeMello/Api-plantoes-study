import express, { json } from 'express';

const app = express();
const port = 3000
app.use(express.json());

const plantoes = [
    { id: "1", setor: "UTI", data: "2026-12-27", medico: "Rafael"},
    { id: "2", setor: "PA", data: "2026-12-25", medico: "Rafael"},
    { id: "3", setor: "PA", data: "2026-12-30", medico: "Andressa"},
    { id: "4", setor: "UTI", data: "2026-12-31", medico: "Rafael"},
    { id: "5", setor: "UTI", data: "2026-12-31", medico: "Andressa"},
]

app.get("/", (req, res) => {
    res.status(200).json({ Message: "App funcionando!"})
});

app.get("/plantoes", (req, res) =>{
    const setor = req.query.setor
    const data = req.query.data
    
    if(setor !== undefined){
       const setorFilter = plantoes.filter((p) => p.setor.toLowerCase() === setor.toLowerCase());
       return res.status(200).json(setorFilter);
    } 
    if(data !== undefined){
       const datafilter = plantoes.filter((p) => p.data === data);
       return res.status(200).json(datafilter);
    }
     return res.status(200).json(plantoes);
})

app.get("/plantoes/:id", (req, res) => {
    const id = req.params.plantoes;
    const findID = plantoes.find((p) => p.id === id);
    if(findID === undefined){
        return res.status(404).json({ erro: "Plantao nao encontrado!"});
    };
    return res.status(200).json(findID);
})

app.get("/medicos/:nome/plantoes", (req, res) => {
    const nome = req.params.nome
    const medicos = plantoes.filter((p) => p.medico.toLowerCase() === nome.toLowerCase())
    res.status(200).json(medicos)
});

app.get("/plantoes/:id/medico", (req, res) => {
    const id = req.params.id
    const name = plantoes.find((p) => p.id === id)
    if (name === undefined){
        return res.status(404).json({ erro: "Plantao nao encontrado!"});
    }
    return res.status(200).json({ medico: name.medico});
})

app.listen(port, () => {
       console.log(`App rodando na porta: ${port}`)
});