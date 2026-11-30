//alert("Seja bem vindo ao meu site")
//alert("Feito por Carlos Eduardo")

console.log("Feito por Carlos Eduardo")
console.log("Gostou? Entre em contato ablublu@gmail.com")

let nome_cliente
let email_cliente

nome_cliente = "Renato"
email_cliente = "renato.rocha@gmail.com"
cidade_cliente = "Americana"
idade_cliente = 25
endereco_cliente = "Rua Conde José "

console.log("============ FICHA DE CLIENTE ==========")
console.log("")
console.log("Nome: " + nome_cliente)
console.log("E-mail: " + email_cliente)
console.log("Idade: " + idade_cliente)
console.log("Cidade: " + cidade_cliente)
console.log("Endereço: " + endereco_cliente)
console.log("")
console.log("==============================================")
console.log()



let nome_funcionario, idade_funcionario

nome_funcionario = prompt("Informe o nome do funcionário(a).","  ")
idade_funcionario = prompt("Informe a idade do funcionário(a).","  ")
cpf_funcionario = prompt("informe o CPF do funcionário(a).","  ")
cidade_funcionario = prompt("Informe a Cidade do funcionário(a).","  ")
endereco_funcionario = prompt("Informe o endereço do funcionário(a).","  ")

document.write("<h1>Ficha do(a) Funcionário(a)</h1>")
document.write("<strong>Nome:</strong> " + nome_funcionario)
document.write("<br>")
document.write("<strong>Idade:</strong> " + idade_funcionario)
document.write("<br>")
document.write("<strong>CPF:</strong> " + cpf_funcionario)
document.write("<br>")
document.write("<strong>Cidade:</strong> " + cidade_funcionario)
document.write("<br>")
document.write("<strong>Endereço:</strong> " + endereco_funcionario)