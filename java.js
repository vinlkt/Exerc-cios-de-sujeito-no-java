const prompt = require('prompt-sync')();

// Primeira

// const pessoa =
// {
//     nome: "Vini",
//     idade: 16
// };
// console.log("Nome:" ,pessoa.nome)
// console.log("idade:" ,pessoa.idade)

// Segunda

// const carro = {
//     marca: "Ford",
//     modelo: "Ka",
//     ano: 2005
// };
// console.log(carro);

// Terceira

// const produto = {
//     nome: "camiseta",
//     preco: 50
// };

// produto.preco = 80
// console.log(produto);

// Quarta

// const aluno = {
//     nome: "Vinicius",
//     nota: 7
// }

// console.log(aluno)

// Quinta

// const people = {
//     nome: "seila",
//     idade: 7
// };

// console.log(people.nome);
// console.log(people["idade"]);

// Sexta

// const person = {
//     mensagem: "Olá, bom dia!"
// };

// console.log(person);

// Sétima

// let joao = {
//     nome: "João",
//     apresentar: function () {
//         console.log("Meu nome é " + this.nome);
//     }
// }
// joao.apresentar(); 

// Oitava

// const produto ={
//     nome: "geladeira",
//     preco: 3000,
//     desconto: function(porcentagem){
//         let comDesconto = this.preco - ( this.preco * (porcentagem/100))
//         return comDesconto
//     }
// }

// console.log("Produto: " + produto["nome"]+ " - " + "valor: " + produto.preco)

// let porcentagem = Number(prompt("Insira a porcentagem de desconto: "))

// console.log("Produto com desconto: " + produto.desconto(porcentagem))

// Nona

// const alunoOne ={
//     nome: "Vini",
//     notas: [9, 8.8, 7]
// }

// console.log("Notas: ")

// for(let i = 0; i < alunoOne.notas.length; i++ ){
//     console.log(alunoOne.notas[i])
// }

// Decima

// const list = {
//     nomeA:"Vini",
//     nomeB:"Alice",
//     nomeC: "Pedro",
//     nomeD: "Rose"
// }

// for (let propriedade in list) {
//   console.log(propriedade + ": " +  list[propriedade]);
// }

// Decima primeira

// const aluno4 = {
//     nome: "Vini",
//     notas: [10, 6.2, 7, 8.2],
//     media: function () {

//         let soma = 0;

//         for(let nota of this.notas){
//             soma += nota
//         }

//         let media = soma/this.notas.length

//         console.log("A média é: " + media)
//     }
// }

// aluno4.media();

// Decima segunda

// const contaBancaria = {
//     saldo: 500,

//     depositar: function () {
//         let deposito = Number(prompt("Valor que deseja despositar: "))
//         this.saldo += deposito;
//         console.log("Saldo atual: " + this.saldo)
//     },

//     sacar: function () {
//         let saque = Number(prompt("Valor que deseja sacar: "))
//         this.saldo -= saque;
//         console.log("Saldo atual: " + this.saldo)
//     }
// }

// console.log("Seu saldo atual é: " + contaBancaria.saldo )

// console.log("Selecione:")
// console.log("1 - Depositar")
// console.log("2 - sacar")

// let escolha = Number(prompt("Escolha: "))

// switch(escolha){
//     case 1:
//         contaBancaria.depositar();
//         break;

//     case 2:
//         contaBancaria.sacar();
//         break;
// } 

// Decima terceira

// const usuario = {
//     nome: "Vini",
//     logado: false,

//     login: function () {
//         console.log("Logando")
//         let usuario = prompt("Digite seu usuario: ")
//         let senha = prompt("Digite sua senha: ")

//         this.logado = true

//         console.log("Status logado: " + this.logado)

//     },

//     logout: function () {
//         let decisao = prompt("Você quer deslogar?")
//         console.log("Deslogando")
//         this.logado = false

//         console.log("Status logado: " + this.logado)

//     }
// }

// console.log("Atualmente você está: ")

// if (usuario.logado == false) {
//     console.log("Deslogado")
// }
// else {
//     console.log("Logado")
// }


// console.log("Selecione 1 - logar / 2 - deslogar")
// let escolha = Number(prompt("Qual deseja escolher: "))

// switch (escolha) {
//     case 1:
//         usuario.login();
//         break;

//     case 2 :
//         usuario.logout();
//         break;
// }

// Decima quarta

// const pessoa = {
//     nome: "Vini",
//     endereco: {
//         cidade: "Caxias Do Sul",
//         estado: "Rio Grande Do Sul"

//     }
// }

// console.log(pessoa.endereco.cidade);

// Decima quinta

// let produtos = [
//     { nome: "Mouse", preco: 70 },
//     { nome: "Teclado", preco: 150 },
//     { nome: "Monitor", preco: 700 },
//     { nome: "Cabo", preco: 35 },
//     { nome: "Fone", preco: 200 }
// ];


// let caros = produtos.filter(produto => produto.preco > 100);

// console.log(caros);

// Decima sexta

// const sistema = {
//     usuarios: [],

//     adicionarUsuario(nome) {
//         if (!this.usuarios.includes(nome)) {
//             this.usuarios.push(nome);
//         }
//     },

//     listarUsuarios() {
//         console.log(this.usuarios);
//     }
// };

// Decima setima

// const carrinho = {
//     produtos: [],

//     adicionar(produto) {
//         this.produtos.push(produto);
//     },

//     remover(nome) {
//         for (let i = 0; i < this.produtos.length; i++) {
//             if (this.produtos[i].nome === nome) {
//                 this.produtos.splice(i, 1);
//             }
//         }
//     },

//     total() {
//         let soma = 0;
//         for (let i = 0; i < this.produtos.length; i++) {
//             soma += this.produtos[i].preco;
//         }
//         return soma;
//     }
// };

// Decima oitava

// const sistemaDeNota = {
//     aluno: [],

//     cadastrar(nome, notas) {
//         this.aluno.push({ nome: nome, notas: notas });
//     },

//     media(notas) {
//         let soma = 0;
//         for (let i = 0; i < notas.length; i++) {
//             soma += notas[i];
//         }
//         return soma / notas.length;
//     },

//     aprovado() {
//         let aprovado = [];
//         for (let i = 0; i < this.aluno.length; i++) {
//             if (this.media(this.aluno[i].notas) >= 7) {
//                 aprovado.push(this.aluno[i]);
//             }
//         }
//         console.log();
//     }
// };

// Decima nona

const banco = {
    conta: [],

    criarConta(nome, saldo) {
        this.conta.push({ nome: nome, saldo: saldo });
    },

    transferir(origem, destino, valor) {
        let con1 = null;
        let con2 = null;

        for (let i = 0; i < this.conta.length; i++) {
            if (this.conta[i].nome === origem) {
                con1 = this.conta[i];
            }
            if (this.conta[i].nome === destino) {
                con2 = this.conta[i];
            }
        }

        if (c1 && c2 && c1.saldo >= valor) {
            c1.saldo -= valor;
            c2.saldo += valor;
        }
    }
};
