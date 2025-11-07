import { useState } from 'react';
import {
  IonAlert,
  IonBackButton,
  IonButtons,
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonRow,
  IonTitle,
  IonToolbar,
  useIonRouter,
} from '@ionic/react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import CartButton from '../components/CartButton';

const CheckoutPage: React.FC = () => {
  const router = useIonRouter();
  const { items, subtotalCents, clearCart } = useCart();
  const [showSuccess, setShowSuccess] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/cart" />
          </IonButtons>
          <IonTitle>Checkout</IonTitle>
          <IonButtons slot="end">
            <CartButton />
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonGrid fixed>
          <IonRow>
            <IonCol size="12" size-md="7">
              <form onSubmit={onSubmit}>
                <IonList inset>
                  <IonItem>
                    <IonLabel position="stacked">Full Name</IonLabel>
                    <IonInput required name="name" placeholder="Jane Doe" />
                  </IonItem>
                  <IonItem>
                    <IonLabel position="stacked">Email</IonLabel>
                    <IonInput required type="email" name="email" placeholder="jane@example.com" />
                  </IonItem>
                  <IonItem>
                    <IonLabel position="stacked">Address</IonLabel>
                    <IonInput required name="address" placeholder="123 Beauty St." />
                  </IonItem>
                  <IonItem>
                    <IonLabel position="stacked">City</IonLabel>
                    <IonInput required name="city" placeholder="Addis Ababa" />
                  </IonItem>
                  <IonItem>
                    <IonLabel position="stacked">Country</IonLabel>
                    <IonInput required name="country" placeholder="Ethiopia" />
                  </IonItem>
                  <IonItem>
                    <IonLabel position="stacked">Card Number</IonLabel>
                    <IonInput required inputmode="numeric" name="card" placeholder="4242 4242 4242 4242" />
                  </IonItem>
                </IonList>
                <div style={{ padding: 16, display: 'flex', justifyContent: 'flex-end' }}>
                  <IonButton type="submit" disabled={items.length === 0}>
                    Pay {formatPrice(subtotalCents)}
                  </IonButton>
                </div>
              </form>
            </IonCol>
            <IonCol size="12" size-md="5">
              <IonList inset>
                <IonItem lines="full">
                  <IonLabel>
                    <h2>Order Summary</h2>
                  </IonLabel>
                </IonItem>
                {items.map(({ product, quantity }) => (
                  <IonItem key={product.id}>
                    <IonLabel>
                      <h3>{product.name}</h3>
                      <p>
                        {quantity} × {formatPrice(product.priceCents)}
                      </p>
                    </IonLabel>
                    <strong>{formatPrice(product.priceCents * quantity)}</strong>
                  </IonItem>
                ))}
                <IonItem>
                  <IonLabel>
                    <strong>Subtotal</strong>
                  </IonLabel>
                  <strong>{formatPrice(subtotalCents)}</strong>
                </IonItem>
              </IonList>
            </IonCol>
          </IonRow>
        </IonGrid>
        <IonAlert
          isOpen={showSuccess}
          header="Payment Successful"
          message="Thank you! Your order has been placed."
          buttons={[
            {
              text: 'OK',
              handler: () => {
                clearCart();
                router.push('/home', 'root', 'replace');
              },
            },
          ]}
          onDidDismiss={() => setShowSuccess(false)}
        />
      </IonContent>
    </IonPage>
  );
};

export default CheckoutPage;


