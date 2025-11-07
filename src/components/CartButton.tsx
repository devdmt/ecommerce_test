import { IonButton, IonIcon, IonBadge } from '@ionic/react';
import { cartOutline } from 'ionicons/icons';
import { useCart } from '../context/CartContext';

const CartButton: React.FC = () => {
  const { totalCount } = useCart();
  return (
    <IonButton routerLink="/cart" fill="clear">
      <IonIcon slot="icon-only" icon={cartOutline} />
      {totalCount > 0 && (
        <IonBadge color="danger" style={{ position: 'absolute', top: 2, right: 2 }}>{totalCount}</IonBadge>
      )}
    </IonButton>
  );
};

export default CartButton;


