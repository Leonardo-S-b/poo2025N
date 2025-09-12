export class Conta{
    sacar(Valor: number): void {
        if(Valor <=0){
            throw new Error("Dado invalido");
        }
}
    saldo: number = 0;
    depositar (valor: number): void{
        if(valor >= 0){
            this.saldo += valor;
        }
    }
}

const c = new Conta();
c.depositar(300);
console.log(c);