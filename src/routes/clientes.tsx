import { createFileRoute } from '@tanstack/react-router';
import { CustomersScreen } from '@/components/screens';
export const Route = createFileRoute('/clientes')({
 head: () => ({meta:[{title:'Clientes | Gestão Fácil'},{name:'description',content:'Gerencie suas vendas, estoque e clientes com simplicidade.'},{property:'og:title',content:'Clientes | Gestão Fácil'},{property:'og:description',content:'Seu negócio, no controle. Gestão simples para pequenos comerciantes.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: CustomersScreen,
});
