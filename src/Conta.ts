class Conta{
    private titular: string;
    private saldo: number;

    constructor(
        _titular: string,
        _saldo: number,

    ){
        this.titular = _titular;
        this.saldo = _saldo;
    
    }
    public getTitular():string {
        return this.titular;
    }
    public setTitular(_titular: string):void{
        this.titular= _titular
    }
    public getSaldo(): number{
        return this.saldo;
    }
    public setSaldo(_saldo: number):void{
        this.saldo= _saldo;
    }

    public depositar(_valor: number): void {
        this.saldo += _valor;
        //console.log(`O ${this.titular}, está depositando um ${this.saldo} de R$200.`);
        
    }
    public sacar(_valor: number): void{
        if( _valor > this.saldo){
            console.log('Você não tem saldo suficiente');
        } else {
        this.saldo -= _valor;
        }
    }
     
         public recuperarSaldo(): number{
            return this.saldo;
         }   
    }

export default Conta;