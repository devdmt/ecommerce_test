import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButtons, IonButton } from '@ionic/react';
import './Home.css';
import CartButton from '../components/CartButton';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Gava Beauty</IonTitle>
          <IonButtons slot="end">
            <CartButton />
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <section
          style={{
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: 16,
            background:
              "url('https://images.unsplash.com/photo-1601042879364-f3947d3f9a3f?q=80&w=1600&auto=format&fit=crop') center/cover",
            minHeight: '40vh',
            color: 'var(--ion-color-step-50)',
          }}
        >
          <h1 style={{ margin: 0 }}>Glow with Gava</h1>
          <p style={{ maxWidth: 640 }}>
            Discover curated makeup, skincare, and fragrances designed to celebrate your beauty.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <IonButton size="large" routerLink="/products">Shop now</IonButton>
            <IonButton size="large" fill="outline" routerLink="/cart">View cart</IonButton>
          </div>
        </section>
      </IonContent>
    </IonPage>
  );
};

export default Home;
