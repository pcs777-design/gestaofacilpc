import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/screens';
export const Route = createFileRoute('/')({
 head: () => ({meta:[{title:'Início | Gestão Fácil'},{name:'description',content:'Gerencie suas vendas, estoque e clientes com simplicidade.'},{property:'og:title',content:'Início | Gestão Fácil'},{property:'og:description',content:'Seu negócio, no controle. Gestão simples para pequenos comerciantes.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Dashboard,
});
