import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonImg } from '@ionic/react';
import { Product, formatPrice } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <IonCard>
      <IonImg src={product.imageUrl} alt={product.name} />
      <IonCardHeader>
        <IonCardSubtitle>{product.category}</IonCardSubtitle>
        <IonCardTitle>{product.name}</IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <p style={{ marginBottom: 12 }}>{product.description}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <strong>{formatPrice(product.priceCents)}</strong>
          <IonButton onClick={() => onAddToCart && onAddToCart(product)}>
            Add to Cart
          </IonButton>
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default ProductCard;


