import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { BarChart3, Bell, ChevronDown, House, Package, ShoppingBag, Store, Users, X, Check } from 'lucide-react';
import { calculateSummary, sellProduct, type Product, type Sale, type Customer, type Expense } from '@/lib/business';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const initialProducts: Product[] = [
 {id:'1',name:'Camiseta básica',category:'Vestuário',cost:25,price:59.9,stock:42},
 {id:'2',name:'Calça jeans',category:'Vestuário',cost:65,price:149.9,stock:18},
 {id:'3',name:'Tênis casual',category:'Calçados',cost:90,price:199.9,stock:6},
 {id:'4',name:'Boné clássico',category:'Acessórios',cost:18,price:49.9,stock:4},
 {id:'5',name:'Bolsa transversal',category:'Acessórios',cost:48,price:119.9,stock:12},
];
const initialCustomers: Customer[] = [{id:'1',name:'Mariana Silva',phone:'(11) 99945-1234'},{id:'2',name:'Lucas Oliveira',phone:'(11) 98876-5432'},{id:'3',name:'Ana Santos',phone:'(11) 99765-4321'},{id:'4',name:'Pedro Costa',phone:'(11) 99123-4567'}];
const initialSales: Sale[] = [
 {id:'1048',productId:'2',name:'Calça jeans',quantity:2,price:149.9,payment:'Pix',customerId:'1',time:'14:32',today:true},
 {id:'1047',productId:'1',name:'Camiseta básica',quantity:3,price:59.9,payment:'Cartão de crédito',customerId:'2',time:'14:15',today:true},
 {id:'1046',productId:'3',name:'Tênis casual',quantity:2,price:199.9,payment:'Pix',customerId:'3',time:'13:48',today:true},
 {id:'1045',productId:'5',name:'Bolsa transversal',quantity:1,price:119.9,payment:'Dinheiro',customerId:'4',time:'12:20',today:true},
 {id:'1044',productId:'4',name:'Boné clássico',quantity:5,price:49.9,payment:'Pix',customerId:'1',time:'11:10',today:true},
 {id:'1043',productId:'1',name:'Camiseta básica',quantity:2,price:59.9,payment:'Cartão de débito',customerId:'2',time:'10:45',today:true},
 {id:'1042',productId:'2',name:'Calça jeans',quantity:100,price:149.9,payment:'Pix',customerId:'3',time:'Dezembro',today:false},
 {id:'1041',productId:'3',name:'Tênis casual',quantity:45,price:199.9,payment:'Cartão de crédito',customerId:'4',time:'Dezembro',today:false},
];
type State = {products:Product[];customers:Customer[];sales:Sale[];expenses:Expense[];addProduct:(p:Omit<Product,'id'>,id?:string)=>void;addCustomer:(p:Omit<Customer,'id'>)=>void;addSale:(s:Omit<Sale,'id'|'time'|'today'|'name'>)=>void;addExpense:(name:string,amount:number)=>void;notify:(text:string)=>void};
const Context = createContext<State | null>(null);
export function useManagement(){ const value=useContext(Context); if(!value) throw new Error('Contexto indisponível'); return value; }
export function ManagementProvider({children}:{children:ReactNode}){
 const [products,setProducts]=useState(initialProducts);const [customers,setCustomers]=useState(initialCustomers);const [sales,setSales]=useState(initialSales);const [expenses,setExpenses]=useState<Expense[]>([{id:'1',name:'Reposição de mercadorias',amount:9200},{id:'2',name:'Aluguel da loja',amount:2200},{id:'3',name:'Energia e internet',amount:480}]);const [notice,setNotice]=useState('');
 useEffect(()=>{if(notice){const timer=setTimeout(()=>setNotice(''),4000);return ()=>clearTimeout(timer);}return undefined;},[notice]);
 const value:State={products,customers,sales,expenses,notify:setNotice,
 addProduct:(p,id)=>{setProducts(prev=>id?prev.map(item=>item.id===id?{...p,id}:item):[...prev,{...p,id:crypto.randomUUID()}]);setNotice(id?'Produto atualizado!':'Produto cadastrado!');},
 addCustomer:p=>{setCustomers(prev=>[...prev,{...p,id:crypto.randomUUID()}]);setNotice('Cliente cadastrado!');},
 addSale:s=>{const product=products.find(p=>p.id===s.productId);if(!product)throw new Error('Selecione um produto.');const updated=sellProduct(product,s.quantity);if(s.price<=0)throw new Error('Informe um preço válido.');setProducts(prev=>prev.map(p=>p.id===updated.id?updated:p));setSales(prev=>[{...s,id:crypto.randomUUID(),name:product.name,time:new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),today:true},...prev]);setNotice('Venda registrada com sucesso!');},
 addExpense:(name,amount)=>{setExpenses(prev=>[...prev,{id:crypto.randomUUID(),name,amount}]);setNotice('Despesa registrada!');}};
 return <Context.Provider value={value}>{children}{notice&&<div role="status" className="toast"><Check size={18}/>{notice}<button aria-label="Fechar aviso" onClick={()=>setNotice('')}><X size={16}/></button></div>}</Context.Provider>;
}
const nav=[{to:'/',label:'Início',icon:House},{to:'/vendas',label:'Vendas',icon:ShoppingBag},{to:'/estoque',label:'Estoque',icon:Package},{to:'/clientes',label:'Clientes',icon:Users},{to:'/relatorios',label:'Relatórios',icon:BarChart3}] as const;
export function AppLayout({children}:{children:ReactNode}){
 const location=useLocation();const [info,setInfo]=useState(false);const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);
 return <div className="app" data-testid="app" data-ready={ready}><header className="topbar"><Link to="/" className="brand"><span className="brand-icon"><BarChart3 size={24}/></span><span>Gestão<span className="brand-light">Fácil</span><small>SEU NEGÓCIO, NO CONTROLE.</small></span></Link><div className="top-actions"><span className="demo-tag"><span/>Modo demonstração</span><button className="notification" aria-label="Ver notificações" onClick={()=>setInfo(true)}><Bell size={20}/><i/></button><span className="header-divider"/><button className="store-profile" onClick={()=>setInfo(true)}><span className="avatar">LC</span><span className="profile-text"><strong>Loja Conceito</strong><small>Minha empresa</small></span><ChevronDown size={15}/></button></div></header><main className="main-content">{children}</main><nav className="bottom-nav" aria-label="Navegação principal">{nav.map(item=><Link key={item.to} to={item.to} className={location.pathname===item.to?'nav-item active':'nav-item'}><item.icon size={22} strokeWidth={location.pathname===item.to?2.2:1.7}/><span>{item.label}</span></Link>)}</nav><Dialog open={info} onOpenChange={setInfo}><DialogContent className="demo-dialog"><DialogTitle>Seu negócio está em dia</DialogTitle><DialogDescription>Bem-vindo à Loja Conceito, sua empresa de demonstração.</DialogDescription><div className="info-block"><Store size={24}/><p>Explore as telas e cadastre suas primeiras vendas. Os dados são fictícios e as alterações duram até recarregar a página.</p></div><button className="primary-button" onClick={()=>setInfo(false)}>Entendi</button></DialogContent></Dialog></div>;
}
export function useSummary(){const {sales,expenses}=useManagement();return calculateSummary(sales,expenses);}
