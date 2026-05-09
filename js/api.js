const API_URL = 'https://parceiros-coleta-production.up.railway.app';

const Api = {
    // Auth
    loginParceiro: (dados) =>
    fetch(`${API_URL}/auth/parceiro/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    }).then(async r => {
        const text = await r.text();
        if (!r.ok) throw new Error(text || 'E-mail ou senha inválidos.');
        return JSON.parse(text);
    }),

loginDoador: (dados) =>
    fetch(`${API_URL}/auth/doador/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    }).then(async r => {
        const text = await r.text();
        if (!r.ok) throw new Error(text || 'E-mail ou senha inválidos.');
        return JSON.parse(text);
    }),

    // Parceiros
    cadastrarParceiro: (dados) =>
        fetch(`${API_URL}/parceiros/cadastrar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        }).then(r => r.json()),

    // Doadores
    cadastrarDoador: (dados) =>
        fetch(`${API_URL}/doadores/cadastrar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        }).then(r => r.json()),

    buscarDoadorPorEmail: (email) =>
        fetch(`${API_URL}/doadores`).then(r => r.json())
            .then(lista => lista.find(d => d.email === email) || null),

    buscarParceiroPorEmail: (email) =>
        fetch(`${API_URL}/parceiros`).then(r => r.json())
            .then(lista => lista.find(p => p.email === email) || null),

    // Pontos de Coleta
    cadastrarPonto: (dados) =>
        fetch(`${API_URL}/pontos-coleta/cadastrar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        }).then(r => r.json()),

    listarPontosDisponiveis: () =>
        fetch(`${API_URL}/pontos-coleta/disponiveis`).then(r => r.json()),

    listarPontosPorDoador: (doadorId) =>
        fetch(`${API_URL}/pontos-coleta/doador/${doadorId}`).then(r => r.json()),

    listarPontosPorProximidade: (lat, lng) =>
        fetch(`${API_URL}/pontos-coleta/proximos?lat=${lat}&lng=${lng}`).then(r => r.json()),

    atualizarPonto: (id, dados) =>
        fetch(`${API_URL}/pontos-coleta/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        }).then(r => r.json()),

    deletarPonto: (id) =>
        fetch(`${API_URL}/pontos-coleta/${id}`, { method: 'DELETE' }),

    // Agendamentos
    agendar: (dados) =>
        fetch(`${API_URL}/agendamentos/agendar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        }).then(r => r.json()),

    cancelarAgendamento: (id) =>
        fetch(`${API_URL}/agendamentos/${id}/cancelar`, { method: 'PATCH' }).then(r => r.json()),

    concluirAgendamento: (id) =>
        fetch(`${API_URL}/agendamentos/${id}/concluir`, { method: 'PATCH' }).then(r => r.json()),

    listarAgendamentosPorParceiro: (parceiroId) =>
        fetch(`${API_URL}/agendamentos/parceiro/${parceiroId}`).then(r => r.json()),

    listarAgendamentosPorDoador: (doadorId) =>
        fetch(`${API_URL}/agendamentos/doador/${doadorId}`).then(r => r.json()),
};