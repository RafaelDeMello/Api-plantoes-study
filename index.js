const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({ ok: true })
});

app.listen(port, () => {
    console.log(`APP rodando na porta: ${port}`)
});

const plantoes = [
    { id: "1", setor: "UTI", data: "19/02/2026", medico: "Rafael" },
    { id: "2", setor: "PA", data: "10/02/2026", medico: "Fulano1" },
    { id: "3", setor: "PEDI", data: "11/02/2026", medico: "Fulano2" }
];

app.get("/plantoes", (req, res) => {
    const setor = req.query.setor
    if(setor === undefined){
       return res.status(200).json({plantoes})
    } else {
       const filtrados = plantoes.filter((plantao) => plantao.setor === setor);
       return res.status(200).json(filtrados)
    };
});

app.get("/plantoes/:id", (req, res) => {
     const id = req.params.id
     const idFiltrados = plantoes.find((plantao) => plantao.id === id);
     if(idFiltrados === undefined){
       return res.status(404).json("Id do plantao nao encontrado!");
     };
     return res.status(200).json(idFiltrados);
    });

app.post("/platoes", (req, res) => {
    
})





