import { expect } from "chai";
import múltiplosDeTrês from '../múltiplo.js';
//Utilizando o mocha 
describe('Função múltiplo de três',()=>{
    it ('deve retornar true quando o número for múltiplo de três',()=>{
        //Utilizando o chai
    expect(múltiplosDeTrês(3)).to.be.true;
    expect(múltiplosDeTrês(6)).to.be.true;
    expect(múltiplosDeTrês(9)).to.be.true;
});
    it ('deve retornar false quando o número for múltiplo de três ',()=>{
        //Utilizando o chai
    expect(múltiplosDeTrês(1)).to.be.false;
    expect(múltiplosDeTrês(5)).to.be.false;
    expect(múltiplosDeTrês(8)).to.be.false;
});
});