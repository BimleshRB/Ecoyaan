import { CartProvider } from '@/context/CartContext';
import { CheckoutProvider } from '@/context/CheckoutContext';
import Navbar from '@/components/Navbar';
import CheckoutFlow from '@/components/CheckoutFlow';

// Server Component for SSR data fetching
async function getCartData() {
 
  const data = await import('@/data/mockCart.json');
  return data.default;
}

export default async function Page() {
  const initialCartData = await getCartData();

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CartProvider>
          <CheckoutProvider>
            <CheckoutFlow initialCartData={initialCartData} />
          </CheckoutProvider>
        </CartProvider>
      </div>
    </main>
  );
}
