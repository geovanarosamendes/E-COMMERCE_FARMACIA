'use client';
import { useEffect, useState } from 'react';
import ProductCarousel from './ProductCarousel';
import { fetchProducts, Product } from '@/services/productService';
import { Box, Typography, CircularProgress } from '@mui/material';
import { filterByPromotion, filterByCategory } from '@/app/utils/productFilters';

const FeaturedProducts = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [promoProducts, setPromoProducts] = useState<Product[]>([]);
  const [medicamentos, setMedicamentos] = useState<Product[]>([]);
  const [beleza, setBeleza] = useState<Product[]>([]);
  const [vitaminas, setVitaminas] = useState<Product[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsClient(true); // garante que o render só aconteça no cliente
    fetchProducts().then((products) => {
      setAllProducts(products);
      setPromoProducts(filterByPromotion(products));
      setMedicamentos(filterByCategory(products, 'Medicamentos'));
      setBeleza(filterByCategory(products, 'Beleza'));
      setVitaminas(filterByCategory(products, 'Vitaminas'));
      setLoading(false);
    });
  }, []);

  // evita render no SSR
  if (!isClient) return null;

  return (
    <Box sx={{ maxWidth: 1400, mx: 'auto', py: 4 }}>
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && promoProducts.length > 0 && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Promoções
          </Typography>
          <ProductCarousel products={promoProducts} />
        </Box>
      )}

      {!loading && medicamentos.length > 0 && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Medicamentos
          </Typography>
          <ProductCarousel products={medicamentos} />
        </Box>
      )}

      {!loading && beleza.length > 0 && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Beleza
          </Typography>
          <ProductCarousel products={beleza} />
        </Box>
      )}

      {!loading && vitaminas.length > 0 && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Vitaminas
          </Typography>
          <ProductCarousel products={vitaminas} />
        </Box>
      )}
    </Box>
  );
};

export default FeaturedProducts;
