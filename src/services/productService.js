const BASE_URL = 'https://fakestoreapi.com';

export const fetchProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) throw new Error('Error al obtener productos');
    const data = await response.json();

    return data.map((product) => ({
      ...product,
      hasDiscount: Math.random() > 0.5,
      discountPercent: 15,
      stock: Math.floor(Math.random() * 10) + 1,
    }));
  } catch (error) {
    console.error('Error en productService:', error);
    throw error;
  }
};
