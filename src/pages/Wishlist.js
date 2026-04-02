import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Rating,
  IconButton,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../data/CartContext';
import products from '../data/products';

const hudaPink = '#e8b4b8';
const secondary = '#c9a96e';
const primary = '#1a1a1a';

const Wishlist = () => {
  const { wishlistItems, toggleWishlist, addToCart } = useCart();

  const suggestedProducts = products
    .filter((p) => !wishlistItems.some((w) => w.id === p.id))
    .slice(0, 4);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Page Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
        <FavoriteIcon sx={{ fontSize: 32, color: hudaPink }} />
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: primary, letterSpacing: 1 }}
        >
          My Wishlist
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: 'text.secondary', ml: 1, alignSelf: 'flex-end', mb: 0.5 }}
        >
          ({wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'})
        </Typography>
      </Box>

      {/* Wishlist Items or Empty State */}
      {wishlistItems.length === 0 ? (
        /* Empty State */
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 10,
          }}
        >
          <FavoriteBorderIcon
            sx={{ fontSize: 100, color: hudaPink, mb: 3, opacity: 0.6 }}
          />
          <Typography
            variant="h5"
            sx={{ fontWeight: 600, color: primary, mb: 1.5 }}
          >
            Your wishlist is empty
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', mb: 4, textAlign: 'center' }}
          >
            Save your favorite products here so you can easily find them later.
          </Typography>
          <Button
            component={Link}
            to="/shop"
            variant="contained"
            size="large"
            sx={{
              bgcolor: primary,
              color: '#fff',
              px: 5,
              py: 1.5,
              borderRadius: 0,
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: 'uppercase',
              '&:hover': {
                bgcolor: secondary,
                color: primary,
              },
            }}
          >
            Discover Products
          </Button>
        </Box>
      ) : (
        /* Wishlist Grid */
        <Grid container spacing={3}>
          {wishlistItems.map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 2,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                  },
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="240"
                    image={item.image}
                    alt={item.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <IconButton
                    onClick={() => toggleWishlist(item)}
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      bgcolor: 'rgba(255,255,255,0.9)',
                      '&:hover': { bgcolor: '#fff' },
                    }}
                  >
                    <FavoriteIcon sx={{ color: hudaPink }} />
                  </IconButton>
                </Box>
                <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 600,
                      color: primary,
                      mb: 0.5,
                      lineHeight: 1.3,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {item.name}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: secondary, mb: 0.5 }}
                  >
                    ${item.price.toFixed(2)}
                  </Typography>
                  <Rating
                    value={item.rating}
                    precision={0.1}
                    size="small"
                    readOnly
                    sx={{
                      '& .MuiRating-iconFilled': { color: secondary },
                    }}
                  />
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                  <Button
                    variant="contained"
                    startIcon={<ShoppingCartIcon />}
                    fullWidth
                    onClick={() => addToCart(item)}
                    sx={{
                      bgcolor: primary,
                      color: '#fff',
                      borderRadius: 1,
                      fontWeight: 600,
                      textTransform: 'none',
                      py: 1,
                      '&:hover': {
                        bgcolor: secondary,
                        color: primary,
                      },
                    }}
                  >
                    Add to Cart
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* You Might Also Like Section */}
      {suggestedProducts.length > 0 && (
        <Box sx={{ mt: 8 }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: primary,
              mb: 4,
              textAlign: 'center',
              letterSpacing: 1,
            }}
          >
            You might also like
          </Typography>
          <Grid container spacing={3}>
            {suggestedProducts.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 2,
                    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    },
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      height="220"
                      image={product.image}
                      alt={product.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    <IconButton
                      onClick={() => toggleWishlist(product)}
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        bgcolor: 'rgba(255,255,255,0.9)',
                        '&:hover': { bgcolor: '#fff' },
                      }}
                    >
                      <FavoriteBorderIcon sx={{ color: hudaPink }} />
                    </IconButton>
                  </Box>
                  <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 600,
                        color: primary,
                        mb: 0.5,
                        lineHeight: 1.3,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {product.name}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, color: secondary, mb: 0.5 }}
                    >
                      ${product.price.toFixed(2)}
                    </Typography>
                    <Rating
                      value={product.rating}
                      precision={0.1}
                      size="small"
                      readOnly
                      sx={{
                        '& .MuiRating-iconFilled': { color: secondary },
                      }}
                    />
                  </CardContent>
                  <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                    <Button
                      variant="contained"
                      startIcon={<ShoppingCartIcon />}
                      fullWidth
                      onClick={() => addToCart(product)}
                      sx={{
                        bgcolor: primary,
                        color: '#fff',
                        borderRadius: 1,
                        fontWeight: 600,
                        textTransform: 'none',
                        py: 1,
                        '&:hover': {
                          bgcolor: secondary,
                          color: primary,
                        },
                      }}
                    >
                      Add to Cart
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
};

export default Wishlist;
