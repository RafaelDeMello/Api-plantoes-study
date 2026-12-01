import express from "express"

const app = express();
const port = 3000;

app.use(express.json());

const plantoes = [
    { id: "1", medico: "Rafael",  setor: "UTI", data: "2026-12-01" },
    { id: "2", medico: "Andressa", setor: "PA", data: "2026-12-01" },
    { id: "3", medico: "Tommy", setor: "UTI", data: "2026-12-02" }
];

app.get("/", (req, res) => {
    res.status(200).json({status: "OK", message: "Hello World!"})
});

app.listen(port, () => {
    console.log(`App ouvindo na porta: ${port}`);

})
