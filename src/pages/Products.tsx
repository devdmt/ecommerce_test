import { IonBackButton, IonButtons, IonCol, IonContent, IonGrid, IonHeader, IonPage, IonRow, IonTitle, IonToolbar } from '@ionic/react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import CartButton from '../components/CartButton';

const ProductsPage: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Beauty Products</IonTitle>
          <IonButtons slot="end">
            <CartButton />
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonGrid fixed>
          <IonRow>
            {products.map((p) => (
              <IonCol key={p.id} size="12" size-sm="6" size-md="4">
                <ProductCard product={p} onAddToCart={addToCart} />
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default ProductsPage;


