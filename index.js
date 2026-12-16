import express from 'express';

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

const medicos = [
  { id: '1', nome: 'Ana Souza', crm: '1001', especialidade: 'CARDIOLOGIA', ativo: true },
  { id: '2', nome: 'Bruno Lima', crm: '1002', especialidade: 'PEDIATRIA', ativo: true },
  { id: '3', nome: 'Carla Dias', crm: '1003', especialidade: 'CARDIOLOGIA', ativo: false },
]

let somaId = 5
let somaIdMed = 3

app.get("/", (req, res) => {
    res.status(200).json({ Message: "App funcionando!"})
});

app.get("/medicos", (req, res) => {
    let medicosF = medicos;
    const especialidade = req.query.especialidade;
    const ativo = req.query.ativo
    if(especialidade){
        medicosF = medicosF.filter((f) => f.especialidade.toUpperCase() === especialidade.toUpperCase());
    }
    if(ativo){
        console.log("1= ", ativo)
       if(ativo !== "true" && ativo !== "false"){
        return res.status(400).json({erro: "Ativo diferente de true ou false na query!"});
       }
        let ativoBoolean = ativo === "true";
        console.log(typeof ativoBoolean);
        console.log(ativoBoolean);
        medicosF = medicosF.filter((f) => f.ativo === ativoBoolean);
    }
    return res.status(200).json(medicosF);
})

app.get("/medicos/:id", (req, res) => {
    const id = req.params.id;
    const medico = medicos.find((m) => m.id === id);
    if(medico === undefined){
        return res.status(404).json({erro: "Medico nao encontrado!"});
    };
    return res.status(200).json(medico);
})

app.post("/medicos", (req, res) => {
    if(!req.body){
        return res.status(400).json({erro: "Faltando Body!"})
    };
    const {nome, crm, especialidade, ativo} = req.body;
    console.log("1 ",ativo)
    console.log("Tipo de ativo em 1: ",typeof ativo)
    let ativoBoolean = ativo
    console.log("-----------------")
    console.log(ativoBoolean)
    console.log(typeof ativoBoolean)
    console.log("-----------------")
    if(ativoBoolean === undefined){
        ativoBoolean = true
        console.log("opa")
    }
    console.log("Veio ativo, o valor dele é: ",ativoBoolean, " E o tipo é: ",typeof ativoBoolean);
    if(typeof ativoBoolean !== "boolean"){
        return res.status(400).json({erro: "Ativo precisa ser boolean"})
    }
    if(!nome|| !crm || !especialidade || typeof nome !== "string" ||typeof crm !== "string" || typeof especialidade !== "string"){
       return res.status(400).json({erro: "Faltando campo ou tipo inválido."});
    };
    console.log("Veio crm, o numero dele é:",crm)
    const crmId = medicos.some((i) => i.crm === crm);
    if(crmId === true){
        return res.status(409).json({erro: "Crm repetido!"})
    }
    somaIdMed = somaIdMed + 1;
    const newMedico = {id: String(somaIdMed), nome: nome, crm: crm, especialidade: especialidade.toUpperCase(), ativo: ativoBoolean}
    medicos.push(newMedico);
    return res.status(201).json(newMedico);
});

app.patch("/medicos/:id", (req, res) => {
    const body = req.body;
    if(!body || Object.keys(body).length === 0){
        return res.status(400).json({erro: "Sem body ou body vazio!"});
    };
    const chavesEnvidadas = Object.keys(body);
    const chavesPermitidas = ["nome", "especialidade", "crm", "ativo"];
    const {nome, especialidade, ativo, crm} = req.body;
    const vericacaoString = [nome, especialidade];
    const id = req.params.id;
    const index = medicos.findIndex(i => i.id === id);
    const p = medicos[index];
    
    //Condicoes e verificações.
    if(chavesEnvidadas.some((f) => !chavesPermitidas.includes(f))){
       return res.status(400).json({erro: "Algum ou todos os camos enviados são inválidos."});
    };
    if(vericacaoString.some((i) => i !== undefined && typeof i !== "string")){
        return res.status(400).json({erro: "Algum dos campos: nome ou especialidade nao veio com tipagem correta!"});
    };
    if(especialidade !== undefined && (especialidade.trim().length === 0)){
        return res.status(400).json({erro: "Texto de `especialidade` veio vazio."});
    };
    if(nome !== undefined && (nome.trim().length === 0)){
        return res.status(400).json({erro: "Texto de `nome` veio vazio."});
    };
    if(ativo !== undefined && typeof ativo !== "boolean"){
        return res.status(400).json({erro: "Tipo de `ativo` é inválido."});
    }
    if(crm !== undefined){
        return res.status(400).json({erro: "Campo Crm não pode ser alterado!."});
    };
    if(index === -1){
        return res.status(404).json({erro: "Médico nao encontrado!"});
    };


    //Atribuicoes do novo Objeto.
    if(especialidade !== undefined){
        p.especialidade = especialidade.trim().toUpperCase();
    };
    if(nome !== undefined){
        p.nome = nome.trim();
    };
    if(ativo !== undefined){
        p.ativo = ativo;
    };

    return res.status(200).json(p);
})

app.delete("/medicos/:id", (req, res) => {
    const id = req.params.id;
    const index = medicos.findIndex((i) => i.id === id);
    if( index === -1){
        console.log(index)
        return res.status(404).json({erro: "Médico não existe."});
    };
    medicos.splice(index, 1)
    return res.status(204).end();
})

app.get("/plantoes", (req, res) =>{
    const sector = req.query.setor;
    const medic = req.query.medico;
    const dat = req.query.data;
    let filtroP = plantoes;
    if(sector){
      filtroP = filtroP.filter((p) => p.setor.toUpperCase() === sector.toUpperCase());
    };
    if(medic){
      filtroP = filtroP.filter((p) => p.medico.toUpperCase() === medic.toUpperCase());
    };
    if(dat){
        filtroP = filtroP.filter((p) => p.data === dat);
    };
      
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
    somaId = somaId + 1
    const newPlantao = {id: String(somaId), setor: setor, data: data, medico: medico};
    console.log(somaId)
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
     somaId = somaId + 1
     console.log(somaId)
     const newPaciente = {id: String(somaId), nome: nome, plano: plano.toUpperCase(), cidade: cidade}
     pacientes.push(newPaciente);
     return res.status(201).json(newPaciente);
})

app.patch("/pacientes/:id", (req, res) => {
    if(!req.body){
       return res.status(400).json({erro: "Faltando Body!"});
    };
    const id = req.params.id;
    const name = req.body.nome;
    const plan = req.body.plano;
    const city = req.body.cidade;
    const verificacao = [name, plan, city];

    if(verificacao.every((p) => p === undefined)){
      return res.status(400).json({erro: "envie pelo menos um campo: nome, plano ou cidade!"});
    }

    if(verificacao.some((i) => i !== undefined && typeof i !== "string")){
       return res.status(400).json({erro: "Campos enviados devem ser string!"});
    };
    const index = pacientes.findIndex(i => i.id === id);
    if(index === -1){
        return res.status(404).json({erro: "Paciente nao encontrado!"});
    }
    const p = pacientes[index]
    if(name !== undefined){
        p.nome = name
    }
    if(plan !== undefined){
        p.plano = plan.toUpperCase()
    }
    if(city !== undefined){
        p.cidade = city
    };

    return res.status(200).json(p);

})

app.delete("/pacientes/:id", (req, res) => {
    const id = req.params.id;
    const index = pacientes.findIndex(i => i.id === id);
    if(index === -1){
        return res.status(404).json({erro: "Paciente nao encontrado"})
    };
    pacientes.splice(index, 1)
    return res.status(204).end();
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