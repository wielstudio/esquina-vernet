import type { Metadata } from 'next';
import { CartaClient } from './CartaClient';

export const metadata: Metadata = {
  title: 'Menú | Esquina Vernet · Parque Chacabuco',
  description:
    'Menú de Esquina Vernet: pizzas, empanadas, milapizzas, burgers, tapeos y barra. Descargalo en PDF, como imagen o escaneá el QR.',
  alternates: { canonical: '/carta/' },
};

export default function CartaPage() {
  return <CartaClient />;
}
