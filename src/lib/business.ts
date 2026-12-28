export type Product = { id: string; name: string; category: string; cost: number; price: number; stock: number };
export type Customer = { id: string; name: string; phone: string };
export type Sale = { id: string; productId: string; name: string; quantity: number; price: number; payment: string; customerId: string; time: string; today: boolean };
export type Expense = { id: string; name: string; amount: number };
export const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export function totalSales(sales: Sale[]) { return sales.reduce((sum, sale) => sum + sale.price * sale.quantity, 0); }
export function calculateSummary(sales: Sale[], expenses: Expense[]) {
 const revenue = totalSales(sales); const spent = expenses.reduce((sum, item) => sum + item.amount, 0);
 return { revenue, spent, profit: revenue - spent, today: totalSales(sales.filter(s => s.today)) };
}
export function sellProduct(product: Product, quantity: number): Product {
 if (!Number.isInteger(quantity) || quantity <= 0) throw new Error('Informe uma quantidade válida.');
 if (quantity > product.stock) throw new Error('Estoque insuficiente para esta venda.');
 return { ...product, stock: product.stock - quantity };
}
