const user = {
    nome: "Ana",
    email: "ana.manoso@escola.pr.gov.br",
    nascimento: "2008/21/07",
    role: "admin",
    ativo: true,
    exibirInfos: function() {
        console.log(this.nome, this.email)
    }
}

const admin = {
    nome: "Mariana",
    email:"m@m.com",
    role:"admin"
}
user.exibirInfos()




