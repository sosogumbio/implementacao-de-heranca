import Conta from "./Conta.js";

class Corrente extends Conta {

    private taxaManutencao: number;
   constructor(
    titular: string, saldo: number, taxaManutencao: number) 
    {
    super(titular, saldo);
    this.taxaManutencao = taxaManutencao;
  }
  public getTaxaManutencao(): number {
    return this.taxaManutencao;
  }
  public setTaxaManutencao(_taxaManutencao: number): void {
    this.taxaManutencao = _taxaManutencao;
  }

  public cobrarTaxa(): void {
    let saldo: number = this.recuperarSaldo();
    this.setSaldo(saldo - (saldo * this.taxaManutencao));
    
  }
}

export default Corrente;