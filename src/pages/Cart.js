import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Divider,
  Paper,
  Card,
} from '@mui/material';
import {
  DeleteOutline,
  Add,
  Remove,
  ShoppingBagOutlined,
} from '@mui/icons-material';
import { useCart } from '../data/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const subtotal = getCartTotal();
  const shippingCost = subtotal >= 50 ? 0 : 5.95;
  const estimatedTax = subtotal * 0.08;
  const orderTotal = subtotal + shippingCost + estimatedTax;

  const totalItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const handleApplyPromo = () => {
    if (!promoCode.trim()) {
      setPromoError('Please enter a promo code');
      setPromoApplied(false);
      return;
    }
    // Placeholder promo code logic
    setPromoError('Invalid promo code');
    setPromoApplied(false);
  };

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '50vh',
            textAlign: 'center',
          }}
        >
          <ShoppingBagOutlined
            sx={{ fontSize: 80, color: '#c9a96e', mb: 3 }}
          />
          <Typography
            variant="h4"
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 600,
              color: '#1a1a1a',
              mb: 1.5,
            }}
          >
            Your bag is empty
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: '#666', mb: 4, maxWidth: 400 }}
          >
            Looks like you haven't added anything to your bag yet. Discover our
            latest collections and find your new favorites.
          </Typography>
          <Button
            component={Link}
            to="/shop"
            variant="contained"
            sx={{
              bgcolor: '#1a1a1a',
              color: '#fff',
              px: 5,
              py: 1.5,
              fontSize: '0.9rem',
              '&:hover': {
                bgcolor: '#333',
              },
            }}
          >
            Continue Shopping
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            color: '#1a1a1a',
            fontSize: { xs: '1.75rem', md: '2.25rem' },
          }}
        >
          Shopping Bag
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: '#666', mt: 0.5 }}
        >
          {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'}
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Cart Items List - Left Side */}
        <Grid item xs={12} md={8}>
          <Box>
            {cartItems.map((item, index) => (
              <React.Fragment key={item.id}>
                <Card
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    p: 2,
                    border: 'none',
                    boxShadow: 'none',
                    borderRadius: 0,
                  }}
                >
                  {/* Product Image */}
                  <Box
                    component={Link}
                    to={`/product/${item.id}`}
                    sx={{
                      flexShrink: 0,
                      width: { xs: 100, sm: 110 },
                      height: { xs: 100, sm: 110 },
                      overflow: 'hidden',
                      mr: { xs: 0, sm: 2 },
                      mb: { xs: 1.5, sm: 0 },
                    }}
                  >
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.name}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </Box>

                  {/* Product Details */}
                  <Box
                    sx={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      width: '100%',
                      gap: { xs: 1, sm: 0 },
                    }}
                  >
                    {/* Name & Shade */}
                    <Box sx={{ flex: 1, minWidth: 0, mr: { sm: 2 } }}>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 600,
                          color: '#1a1a1a',
                          fontSize: '0.95rem',
                          lineHeight: 1.3,
                        }}
                      >
                        {item.name}
                      </Typography>
                      {item.shade && (
                        <Typography
                          variant="body2"
                          sx={{ color: '#888', mt: 0.3, fontSize: '0.85rem' }}
                        >
                          Shade: {item.shade}
                        </Typography>
                      )}
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#1a1a1a',
                          mt: 0.5,
                          fontWeight: 500,
                          display: { xs: 'block', sm: 'none' },
                        }}
                      >
                        ${item.price.toFixed(2)}
                      </Typography>
                    </Box>

                    {/* Unit Price - Desktop only */}
                    <Box
                      sx={{
                        display: { xs: 'none', sm: 'block' },
                        width: 80,
                        textAlign: 'center',
                        mr: 2,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ color: '#1a1a1a', fontWeight: 500 }}
                      >
                        ${item.price.toFixed(2)}
                      </Typography>
                    </Box>

                    {/* Quantity Controls */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid #e0e0e0',
                        borderRadius: 0,
                        mr: { sm: 2 },
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        sx={{
                          borderRadius: 0,
                          p: 0.8,
                          color: '#1a1a1a',
                        }}
                        aria-label="Decrease quantity"
                      >
                        <Remove fontSize="small" />
                      </IconButton>
                      <Typography
                        sx={{
                          px: 2,
                          minWidth: 32,
                          textAlign: 'center',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          userSelect: 'none',
                        }}
                      >
                        {item.quantity}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        sx={{
                          borderRadius: 0,
                          p: 0.8,
                          color: '#1a1a1a',
                        }}
                        aria-label="Increase quantity"
                      >
                        <Add fontSize="small" />
                      </IconButton>
                    </Box>

                    {/* Subtotal */}
                    <Box
                      sx={{
                        width: { xs: 'auto', sm: 80 },
                        textAlign: { xs: 'left', sm: 'right' },
                        mr: { sm: 1 },
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 600,
                          color: '#1a1a1a',
                          fontSize: '0.95rem',
                        }}
                      >
                        ${(item.price * item.quantity).toFixed(2)}
                      </Typography>
                    </Box>

                    {/* Remove Button */}
                    <IconButton
                      onClick={() => removeFromCart(item.id)}
                      sx={{
                        color: '#999',
                        '&:hover': {
                          color: '#d32f2f',
                        },
                      }}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <DeleteOutline fontSize="small" />
                    </IconButton>
                  </Box>
                </Card>
                {index < cartItems.length - 1 && (
                  <Divider sx={{ mx: 2 }} />
                )}
              </React.Fragment>
            ))}
          </Box>
        </Grid>

        {/* Order Summary - Right Side */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              border: '1px solid #e8e8e8',
              borderRadius: 0,
              position: { md: 'sticky' },
              top: { md: 100 },
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 600,
                color: '#1a1a1a',
                mb: 2.5,
                fontSize: '1.15rem',
              }}
            >
              Order Summary
            </Typography>

            {/* Subtotal */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mb: 1.5,
              }}
            >
              <Typography variant="body2" sx={{ color: '#666' }}>
                Subtotal
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                ${subtotal.toFixed(2)}
              </Typography>
            </Box>

            {/* Shipping */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mb: 1.5,
              }}
            >
              <Typography variant="body2" sx={{ color: '#666' }}>
                Shipping
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: shippingCost === 0 ? '#2e7d32' : 'inherit',
                }}
              >
                {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
              </Typography>
            </Box>

            {/* Free shipping hint */}
            {shippingCost > 0 && (
              <Typography
                variant="caption"
                sx={{
                  color: '#c9a96e',
                  display: 'block',
                  mb: 1.5,
                  fontSize: '0.75rem',
                }}
              >
                Add ${(50 - subtotal).toFixed(2)} more for free shipping!
              </Typography>
            )}

            {/* Estimated Tax */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mb: 2,
              }}
            >
              <Typography variant="body2" sx={{ color: '#666' }}>
                Estimated Tax (8%)
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                ${estimatedTax.toFixed(2)}
              </Typography>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Promo Code */}
            <Box sx={{ mb: 2.5 }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, mb: 1, color: '#1a1a1a' }}
              >
                Promo Code
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  size="small"
                  placeholder="Enter code"
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.target.value);
                    setPromoError('');
                    setPromoApplied(false);
                  }}
                  sx={{
                    flex: 1,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 0,
                      fontSize: '0.85rem',
                    },
                  }}
                />
                <Button
                  variant="outlined"
                  onClick={handleApplyPromo}
                  sx={{
                    borderRadius: 0,
                    borderColor: '#1a1a1a',
                    color: '#1a1a1a',
                    px: 2.5,
                    minWidth: 'auto',
                    fontSize: '0.8rem',
                    '&:hover': {
                      borderColor: '#1a1a1a',
                      bgcolor: '#f5f5f5',
                    },
                  }}
                >
                  Apply
                </Button>
              </Box>
              {promoError && (
                <Typography
                  variant="caption"
                  sx={{ color: '#d32f2f', mt: 0.5, display: 'block' }}
                >
                  {promoError}
                </Typography>
              )}
              {promoApplied && (
                <Typography
                  variant="caption"
                  sx={{ color: '#2e7d32', mt: 0.5, display: 'block' }}
                >
                  Promo code applied!
                </Typography>
              )}
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Order Total */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mb: 3,
              }}
            >
              <Typography
                variant="body1"
                sx={{ fontWeight: 700, color: '#1a1a1a', fontSize: '1.1rem' }}
              >
                Order Total
              </Typography>
              <Typography
                variant="body1"
                sx={{ fontWeight: 700, color: '#1a1a1a', fontSize: '1.1rem' }}
              >
                ${orderTotal.toFixed(2)}
              </Typography>
            </Box>

            {/* Checkout Button */}
            <Button
              component={Link}
              to="/checkout"
              variant="contained"
              fullWidth
              sx={{
                bgcolor: '#1a1a1a',
                color: '#fff',
                py: 1.5,
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                '&:hover': {
                  bgcolor: '#333',
                },
              }}
            >
              Proceed to Checkout
            </Button>

            {/* Payment Methods */}
            <Box sx={{ mt: 2.5, textAlign: 'center' }}>
              <Typography
                variant="caption"
                sx={{ color: '#999', display: 'block', mb: 1 }}
              >
                We Accept
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 2,
                  flexWrap: 'wrap',
                }}
              >
                {['Visa', 'Mastercard', 'PayPal', 'Apple Pay'].map(
                  (method) => (
                    <Box
                      key={method}
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        border: '1px solid #e0e0e0',
                        borderRadius: '4px',
                        fontSize: '0.7rem',
                        color: '#666',
                        fontFamily: '"Poppins", sans-serif',
                        fontWeight: 500,
                      }}
                    >
                      {method}
                    </Box>
                  )
                )}
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Continue Shopping Link */}
      <Box sx={{ mt: 5, mb: 2 }}>
        <Button
          component={Link}
          to="/shop"
          sx={{
            color: '#1a1a1a',
            textTransform: 'none',
            fontWeight: 500,
            fontSize: '0.9rem',
            px: 0,
            '&:hover': {
              bgcolor: 'transparent',
              color: '#c9a96e',
            },
          }}
        >
          &larr; Continue Shopping
        </Button>
      </Box>
    </Container>
  );
};

export default Cart;
