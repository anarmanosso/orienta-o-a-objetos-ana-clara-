//function User(nome, email) {
//    this.nome = nome
//    this.email = email
//}
//  this.exibirInfos= function() {
//    return '${this.nome}, ${this.email}'
//}


//const novoUser= new User('Ana','ana.manoso@escola.pr.gov.br')
//console.log(novoUser.exibirInfos())


//function Admin(role) {
//  User.call(this, 'Ana', 'ana.manoso@escola.pr.gov.br')
//  this.role = role || 'estudante'
//}


//Admin.prototype = Object.create(User.prototype)
//const novoUser = new  Admin('admin')
//console.log(novoUser.exibirInfos())
//console.log(novoUser.role)


const user = {
  init: function(nome, email) {
    this.nome = nome
    this.email = email
  },


  exibirInfos: function(nome) {
    return this.nome
  }
}


const novoUser = Object.create(user)
novoUser.init('Ana', 'ana.manoso@escola.pr.gov.br')
console.log(novoUser.exibirInfos())
//console.log(user.isPrototypeOf(novoUser))

