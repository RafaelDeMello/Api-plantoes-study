test("Retorna a lista de GET/medicos", async () => {
    const resposta = await fetch("http://localhost:3000/medicos");
    expect(resposta.status).toBe(200);
    
    const body = await resposta.json();
    expect(Array.isArray(body)).toBe(true);
});

test("Retorna medico com GET/medicos/:id", async () => {
    const resposta = await fetch("http://localhost:3000/medicos/1");
    expect(resposta.status).toBe(200);
    
    const body = await resposta.json();
    expect(body.id).toBe("1");
});
test("Retorna Id que o sistema nunca gera com GET/medicos", async () => {
    const resposta =  await fetch("http://localhost:3000/medicos/idnaogerado");
    expect(resposta.status).toBe(404);

    const body = await resposta.json();
    expect(body).toHaveProperty("erro");
})