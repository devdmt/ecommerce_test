import { useMemo } from 'react';
import {
  IonBackButton,
  IonButtons,
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonRouterLink,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import CartButton from '../components/CartButton';

const CartPage: React.FC = () => {
  const { items, subtotalCents, setQuantity, removeFromCart } = useCart();

  const isEmpty = useMemo(() => items.length === 0, [items.length]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Your Cart</IonTitle>
          <IonButtons slot="end">
            <CartButton />
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {isEmpty ? (
          <div style={{ padding: 24 }}>
            <h2>Your cart is empty</h2>
            <p>
              Discover our curated selection of beauty essentials on the{' '}
              <IonRouterLink routerLink="/products">Products</IonRouterLink> page.
            </p>
          </div>
        ) : (
          <>
            <IonList>
              {items.map(({ product, quantity }) => (
                <IonItem key={product.id} lines="full">
                  <IonLabel>
                    <h2>{product.name}</h2>
                    <p>
                      {formatPrice(product.priceCents)} × {quantity}{' '}
                      <IonNote color="medium">= {formatPrice(product.priceCents * quantity)}</IonNote>
                    </p>
                  </IonLabel>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <IonButton
                      size="small"
                      onClick={() => setQuantity(product.id, quantity - 1)}
                    >
                      −
                    </IonButton>
                    <span style={{ minWidth: 24, textAlign: 'center' }}>{quantity}</span>
                    <IonButton
                      size="small"
                      onClick={() => setQuantity(product.id, quantity + 1)}
                    >
                      +
                    </IonButton>
                    <IonButton color="danger" size="small" onClick={() => removeFromCart(product.id)}>
                      Remove
                    </IonButton>
                  </div>
                </IonItem>
              ))}
            </IonList>
            <div style={{ padding: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>Subtotal: {formatPrice(subtotalCents)}</strong>
              <IonButton routerLink="/checkout">Proceed to Checkout</IonButton>
            </div>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default CartPage;


