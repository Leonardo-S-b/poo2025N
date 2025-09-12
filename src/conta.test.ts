import { describe, it, expect } from "@jest/globals";
import { Conta } from "./conta";

describe("quando depositar", () => {
 it("Deve aceitar um valor de um deposito positivo", () => {
//Cenario
const conta: Conta = new Conta();
conta.saldo = 0;
//Execução
conta.depositar(100);

//Validação
expect(conta.saldo).toBe(100);

})
it("Não deve aceitar um valor de deposito negativo", () => {
//Cenario
const conta: Conta = new Conta();
conta.saldo =100;
//Execução
conta.depositar(-50);
//Validação
expect(conta.saldo).toBe(100);

})
});

describe("quando sacar", () => {
    it("não deve sacar um valor negativo",() => {
        //cenario
        const conta: Conta = new Conta();
        conta.saldo = 100;
       expect(() => {conta.sacar(-50)}).toThrow("invalido");
       
       
        // conta.sacar(-50);
        // expect(conta.saldo).toBe(100);
        //Execução
        //Validação
    })
})