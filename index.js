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

const pacientes = [
    { id: "1", nome: "Marcus", plano: "SUS", cidade: "SantaRosa" },
    { id: "2", nome: "Rafael", plano: "UNIMED", cidade: "SantaMaria" },
    { id: "3", nome: "Andressa", plano: "UNIMED", cidade: "SantaRosa" },
    { id: "4", nome: "Anderson", plano: "CAUZZO", cidade: "SantaMaria" },
    { id: "5", nome: "Beatriz", plano: "IPE", cidade: "SantaRosa" }
    
];


app.get("/", (req, res) => {
    res.status(200).json({ Message: "App funcionando!"})
});

app.get("/plantoes", (req, res) =>{
    const sector = req.query.setor;
    const medic = req.query.medico;
    const dat = req.query.data;
    let filtroP = plantoes
    if(sector){
      filtroP = filtroP.filter((p) => p.setor.toUpperCase() === sector.toUpperCase())
    }
    if(medic){
      filtroP = filtroP.filter((p) => p.medico.toUpperCase() === medic.toUpperCase())
    }
    if(dat){
        filtroP = filtroP.filter((p) => p.data === dat);
    }

    return res.status(200).json(filtroP);
})

app.get("/plantoes/:id", (req, res) => {
    const id = req.params.id;
    const idFind = plantoes.find((p) => p.id === id);
    if(idFind === undefined){
        return res.status(404).json({ erro: "plantão não encontrado" });
    }
    return res.status(200).json(idFind)
})

app.post("/plantoes", (req, res) => {
    const received = req.body;
    if(!received){
      return res.status(400).json({ erro: "Dados no body faltando!"}) 
    }
    const {setor, medico, data} = req.body;
    if(!setor || !medico || !data){
      return res.status(400).json({ erro: "Dados no body faltando!"})
    };
    const newPlantao = {id: String(plantoes.length + 1), setor: setor, data: data, medico: medico};
    plantoes.push(newPlantao);
    return (res.status(201).json(newPlantao));

})

app.get("/medicos/:nome/plantoes", (req, res) => {
    const nome = req.params.nome
    const medicos = plantoes.filter((p) => p.medico.toLowerCase() === nome.toLowerCase())
    return res.status(200).json(medicos)
});

app.get("/plantoes/:id/medico", (req, res) => {
    const id = req.params.id
    const name = plantoes.find((p) => p.id === id)
    if (name === undefined){
        return res.status(404).json({ erro: "Plantao nao encontrado!"});
    }
    return res.status(200).json({ medico: name.medico});
})

app.get("/pacientes", (req, res) => {
    const plano = req.query.plano;
    const cidade = req.query.cidade;
    
    let pac = pacientes;
    
    if(plano){
        pac = pac.filter((p) => p.plano.toUpperCase() === plano.toUpperCase());
    }
    if(cidade){
        pac = pac.filter((p) => p.cidade.toUpperCase() === cidade.toUpperCase());
    }
    
    return res.status(200).json(pac)
})

app.get("/pacientes/:id", (req, res) => {
    const id = req.params.id
    const findId = pacientes.find((p) => p.id === id);
    if(findId === undefined){
       return res.status(404).json({erro: "Paciente nao encontrado!"});
    }
    return res.status(200).json(findId);
})
app.get("/pacientes/:id/resumo", (req, res) => {
    const id = req.params.id
    const findId = pacientes.find((p) => p.id === id);
    if(findId === undefined){
       return res.status(404).json({erro: "Paciente nao encontrado!"});
    }
    return res.status(200).json({nome: findId.nome, plano: findId.plano});
})

app.post("/pacientes", (req, res) => {
     const received = req.body
     if(!received){
        return res.status(400).json({ erro: "Erro, falta componentes ou o body completo!"});
     };
     const {nome, plano, cidade} = req.body;
     const verficacao = [nome , plano, cidade]
     if(!nome || !plano || !cidade){
        return res.status(400).json({ erro: "Erro, falta componentes!"});
     };
     if(!verficacao.every((p) => typeof p === "string")){
       return res.status(400).json({ erro: "Erro, tipagem de componentes nao aceita!"});
     };
     const newPaciente = {id: (pacientes.length + 1).toString(), nome: nome, plano: plano.toUpperCase(), cidade: cidade}
     pacientes.push(newPaciente);
     return res.status(201).json(newPaciente);
})

app.get("/planos/:plano/pacientes", (req, res) => {
    const plano = req.params.plano
    const planos = pacientes.filter((p) => p.plano.toUpperCase() === plano.toUpperCase());
    return res.status(200).json(planos);
})

app.get("/clinicas/:clinica/medicos/:medico", (req, res) => {
    const clinica = req.params.clinica;
    const medico = req.params.medico;
    
    return res.status(200).json({clinica: clinica, medico: medico});
})

app.get("/espelho", (req, res) => {
    const metodo = req.method;
    const caminho = req.path;
    const q = req.query
    const tipoDoAtivo = typeof req.query.ativo;

    return res.status(200).json({metodo: metodo, caminho: caminho, query: q, tipo: tipoDoAtivo});
})

app.post("/exames", (req, res) => {
    const received = req.body;
    if(!received){
        return res.status(400).json({Erro: "Nao existe body."});
    }
    const typeOfYear = typeof req.body.idade;
    return res.status(201).json({Recebido: received, TipoIdade: typeOfYear});
})

app.get("/protegida", (req, res) => {
    const autorizacao = req.headers.authorization
    if(autorizacao === "Bearer abc123"){
        return res.status(200).json({ ok: true });    
    } else {
        return res.status(401).json({ erro: 'não autorizado' });
    }

})



app.post('/consultas', (req, res) => {
  if (!req.body) {
    return res.status(400).json({ erro: 'body obrigatório' })
  }
  const { pacienteId, data} = req.body
  const paciente = pacientes.find((p) => p.id === pacienteId)
  if (!paciente) {
    return res.status(404).json({ erro: 'paciente não encontrado' })
  }
  return res.status(201).json({ paciente: paciente.nome, data: data })
})


app.get("/exp/json", (req, res) => {
   return res.status(200).json({ ok: true })
})

app.post("/exp/pacientes", (req, res) => {
   const id = "99"
   const location = "/pacientes/99"
   return res.status(201).location(location).json({id: id})    
})

app.delete("/exp/item", (req, res) => {
  return res.status(204).json({ apagado: true });
})

app.get("/exp/travado", (req, res) => {
    return res.status(500)
})

app.get("/exp/duplicado", (req, res) => {
    res.status(201)
    res.status(404).json({ teste: true });
})

app.get("/exp/encadeado", (req, res) => {
   const st1 = res.status(202);
   console.log(st1 === res);
   res.json({ mesmo: true });
})

app.listen(port, () => {
       console.log(`App rodando na porta: ${port}`);
});