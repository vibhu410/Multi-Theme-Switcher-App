import styled from 'styled-components';
import { useEffect, useState } from 'react';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
`;

const Card = styled.div`
  background: #c4c0c0;
  color: ${({ theme }) => theme.color};
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  padding: 1.5rem;
  font-family: ${({ theme }) => theme.font};
  transition: background 0.3s, color 0.3s;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  min-height: 340px;
`;

const ProductTitle = styled.h2`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const ProductPrice = styled.p`
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const ProductRating = styled.div`
  margin-bottom: 1rem;
  font-size: 1.2rem;
  color: #f39c12;
  display: flex;
  justify-content: center;
`;

const BuyButton = styled.button`
  margin-top: auto;
  align-self: center;
  padding: 0.5rem 1.5rem;
  font-size: 1rem;
  border-radius: 8px;
  border: none;
  background: ${({ theme }) => theme.color};
  color: ${({ theme }) => theme.background};
  cursor: pointer;
  transition: background 0.3s, color 0.3s;
`;

function renderStars(rate: number) {
  const fullStars = Math.floor(rate);
  const halfStar = rate % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  return (
    <>
      {Array(fullStars).fill('★').map((s, i) => <span key={i}>{s}</span>)}
      {halfStar && <span>☆</span>}
      {Array(emptyStars).fill('☆').map((s, i) => <span key={i + 5}>{s}</span>)}
    </>
  );
}

export function ProductGrid() {
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <Grid>
      {products.map(product => (
        <Card key={product.id}>
          <ProductTitle>{product.title}</ProductTitle>
          <img src={product.image} alt={product.title} style={{ maxWidth: '100%', maxHeight: 120, marginBottom: 8 }} />
          <ProductPrice>${product.price}</ProductPrice>
          <ProductRating>
            {product.rating?.rate ? renderStars(product.rating.rate) : 'No rating'}
          </ProductRating>
          <BuyButton>Click Me</BuyButton>
        </Card>
      ))}
    </Grid>
  );
}
