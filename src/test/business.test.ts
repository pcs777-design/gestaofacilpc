import { describe, expect, it } from 'vitest';
import { calculateSummary, sellProduct, type Sale, type Product } from '@/lib/business';
const product: Product={id:'p',name:'Camiseta',category:'Vestuário',cost:25,price:59.9,stock:5};
const sales: Sale[]=[{id:'s',productId:'p',name:'Camiseta',quantity:2,price:59.9,payment:'Pix',customerId:'c',time:'14:00',today:true},{id:'old',productId:'p',name:'Camiseta',quantity:1,price:59.9,payment:'Dinheiro',customerId:'c',time:'Dezembro',today:false}];
describe('Regras da demonstração',()=>{
 it('calcula vendas diárias com quantidade e preço, sem vendas de outros dias',()=>{expect(calculateSummary(sales,[]).today).toBeCloseTo(119.8);});
 it('calcula faturamento mensal somando vendas do mês',()=>{expect(calculateSummary(sales,[]).revenue).toBeCloseTo(179.7);});
 it('soma despesas e subtrai do faturamento para calcular lucro',()=>{const summary=calculateSummary(sales,[{id:'1',name:'Aluguel',amount:50},{id:'2',name:'Energia',amount:20}]);expect(summary.spent).toBe(70);expect(summary.profit).toBeCloseTo(109.7);});
 it('reduz estoque pela quantidade vendida sem alterar o registro original',()=>{expect(sellProduct(product,2).stock).toBe(3);expect(product.stock).toBe(5);});
 it('impede vendas maiores que o estoque disponível',()=>{expect(()=>sellProduct(product,6)).toThrow('Estoque insuficiente');});
 it('impede quantidades zero, negativas ou fracionadas',()=>{for(const quantity of [0,-1,1.5])expect(()=>sellProduct(product,quantity)).toThrow('quantidade válida');});
});
