import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Rating,
  Box,
  TextField,
  Paper,
} from '@mui/material';
import {
  ShoppingBag,
  FavoriteBorder,
  ArrowForward,
  Pets,
  Spa,
  VerifiedUser,
  LocalOffer,
} from '@mui/icons-material';
import products from '../data/products';
import { useCart } from '../data/CartContext';

/* ------------------------------------------------------------------ */
/*  CATEGORY DATA                                                      */
/* ------------------------------------------------------------------ */
const categories = [
  {
    name: 'Eyes',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800',
    filter: 'Eyes',
  },
  {
    name: 'Lips',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800',
    filter: 'Lips',
  },
  {
    name: 'Face',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800',
    filter: 'Face',
  },
];

/* ------------------------------------------------------------------ */
/*  BEAUTY TIPS DATA                                                   */
/* ------------------------------------------------------------------ */
const beautyTips = [
  {
    title: '5 Steps to a Flawless Base',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600',
    excerpt:
      'Master the art of foundation application with these pro tips for a naturally flawless, long-lasting base.',
  },
  {
    title: 'The Perfect Smokey Eye Guide',
    image: 'https://images.unsplash.com/photo-1503236823255-94609f598e71?w=600',
    excerpt:
      'Create a sultry, smoldering smokey eye that transitions seamlessly from day to night.',
  },
  {
    title: 'Lip Liner Secrets Revealed',
    image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=600',
    excerpt:
      'Discover how to define, reshape, and plump your lips using just a lip liner pencil.',
  },
];

/* ------------------------------------------------------------------ */
/*  HOME COMPONENT                                                     */
/* ------------------------------------------------------------------ */
const Home = () => {
  const { addToCart } = useCart();
  const [email, setEmail] = useState('');

  // Featured products: Bestseller / Fan Favorite badges first, then fill to 4
  const featuredProducts = products
    .filter((p) => p.badge === 'Bestseller' || p.badge === 'Fan Favorite')
    .concat(
      products.filter(
        (p) => p.badge !== 'Bestseller' && p.badge !== 'Fan Favorite'
      )
    )
    .slice(0, 4);

  /* ---------------------------------------------------------------- */
  /*  RENDER                                                           */
  /* ---------------------------------------------------------------- */
  return (
    <Box>
      {/* ============================================================ */}
      {/* 1. HERO SECTION                                               */}
      {/* ============================================================ */}
      <Box
        sx={{
          position: 'relative',
          height: { xs: '70vh', md: '90vh' },
          minHeight: 480,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage:
            'url(https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg, rgba(232,180,184,0.85) 0%, rgba(26,26,26,0.80) 100%)',
            zIndex: 1,
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
            px: 3,
            maxWidth: 720,
          }}
        >
          <Typography
            variant="h1"
            sx={{
              color: '#fff',
              fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4rem' },
              mb: 2,
              textShadow: '0 2px 12px rgba(0,0,0,0.3)',
            }}
          >
            Unleash Your Inner Beauty
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255,255,255,0.88)',
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 300,
              mb: 4,
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.6,
            }}
          >
            Discover Huda Beauty's iconic collection of luxurious makeup
            crafted to empower every look, every mood, every you.
          </Typography>

          <Button
            component={Link}
            to="/shop"
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            sx={{
              bgcolor: '#e8b4b8',
              color: '#1a1a1a',
              px: 5,
              py: 1.5,
              fontSize: '1rem',
              '&:hover': {
                bgcolor: '#d4959a',
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 20px rgba(232,180,184,0.5)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Shop Now
          </Button>
        </Box>
      </Box>

      {/* ============================================================ */}
      {/* 2. CATEGORY SECTION                                           */}
      {/* ============================================================ */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Typography
          variant="h3"
          align="center"
          sx={{ mb: 1, fontSize: { xs: '1.8rem', md: '2.4rem' } }}
        >
          Shop by Category
        </Typography>
        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
          sx={{ mb: 6, maxWidth: 520, mx: 'auto' }}
        >
          Explore our curated collections designed to elevate your beauty
          routine.
        </Typography>

        <Grid container spacing={4}>
          {categories.map((cat) => (
            <Grid item xs={12} sm={4} key={cat.name}>
              <Card
                component={Link}
                to={`/shop?category=${cat.filter}`}
                sx={{
                  position: 'relative',
                  height: { xs: 280, md: 380 },
                  overflow: 'hidden',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover .cat-overlay': {
                    bgcolor: 'rgba(232,180,184,0.55)',
                  },
                  '&:hover .cat-img': {
                    transform: 'scale(1.08)',
                  },
                  '&:hover .cat-name': {
                    letterSpacing: '0.25em',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={cat.image}
                  alt={cat.name}
                  className="cat-img"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s ease',
                  }}
                />
                <Box
                  className="cat-overlay"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    bgcolor: 'rgba(26,26,26,0.40)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background-color 0.4s ease',
                  }}
                >
                  <Typography
                    variant="h4"
                    className="cat-name"
                    sx={{
                      color: '#fff',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      transition: 'letter-spacing 0.4s ease',
                    }}
                  >
                    {cat.name}
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ============================================================ */}
      {/* 3. FEATURED PRODUCTS                                          */}
      {/* ============================================================ */}
      <Box sx={{ bgcolor: '#fafafa', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ mb: 1, fontSize: { xs: '1.8rem', md: '2.4rem' } }}
          >
            Best Sellers
          </Typography>
          <Typography
            variant="body1"
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: 520, mx: 'auto' }}
          >
            The icons you love — tried, tested, and adored by millions
            worldwide.
          </Typography>

          <Grid container spacing={4}>
            {featuredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: '0 12px 32px rgba(0,0,0,0.10)',
                    },
                    '&:hover .prod-img': {
                      transform: 'scale(1.05)',
                    },
                  }}
                >
                  {/* Badge */}
                  {product.badge && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        zIndex: 2,
                        bgcolor:
                          product.badge === 'Bestseller'
                            ? '#1a1a1a'
                            : '#e8b4b8',
                        color:
                          product.badge === 'Bestseller' ? '#fff' : '#1a1a1a',
                        px: 1.5,
                        py: 0.4,
                        fontSize: '0.7rem',
                        fontFamily: '"Poppins", sans-serif',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {product.badge}
                    </Box>
                  )}

                  {/* Image */}
                  <Box sx={{ overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      image={product.image}
                      alt={product.name}
                      className="prod-img"
                      sx={{
                        height: 260,
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                      }}
                    />
                  </Box>

                  {/* Content */}
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      p: 2.5,
                    }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        textTransform: 'uppercase',
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        mb: 0.5,
                      }}
                    >
                      {product.category}
                    </Typography>

                    <Typography
                      variant="h6"
                      sx={{
                        fontSize: '0.95rem',
                        fontFamily: '"Poppins", sans-serif',
                        fontWeight: 600,
                        mb: 1,
                        lineHeight: 1.3,
                      }}
                    >
                      {product.name}
                    </Typography>

                    <Box
                      sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}
                    >
                      <Rating
                        value={product.rating}
                        precision={0.1}
                        size="small"
                        readOnly
                        sx={{ color: '#e8b4b8' }}
                      />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ ml: 0.8, fontSize: '0.75rem' }}
                      >
                        ({product.reviews.toLocaleString()})
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: '"Poppins", sans-serif',
                          fontWeight: 700,
                          fontSize: '1.1rem',
                        }}
                      >
                        ${product.price.toFixed(2)}
                      </Typography>
                      {product.originalPrice > product.price && (
                        <Typography
                          variant="body2"
                          sx={{
                            textDecoration: 'line-through',
                            color: 'text.secondary',
                          }}
                        >
                          ${product.originalPrice.toFixed(2)}
                        </Typography>
                      )}
                    </Box>

                    <Box sx={{ mt: 'auto' }}>
                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<ShoppingBag sx={{ fontSize: 18 }} />}
                        onClick={() => addToCart(product)}
                        sx={{
                          bgcolor: '#1a1a1a',
                          color: '#fff',
                          py: 1,
                          fontSize: '0.78rem',
                          '&:hover': {
                            bgcolor: '#e8b4b8',
                            color: '#1a1a1a',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        Add to Cart
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button
              component={Link}
              to="/shop"
              variant="outlined"
              endIcon={<ArrowForward />}
              sx={{
                borderColor: '#1a1a1a',
                color: '#1a1a1a',
                px: 5,
                py: 1.2,
                '&:hover': {
                  borderColor: '#e8b4b8',
                  bgcolor: '#e8b4b8',
                  color: '#1a1a1a',
                },
                transition: 'all 0.3s ease',
              }}
            >
              View All Products
            </Button>
          </Box>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* 4. SPECIAL OFFER BANNER                                       */}
      {/* ============================================================ */}
      <Box
        sx={{
          position: 'relative',
          py: { xs: 8, md: 10 },
          backgroundImage:
            'url(https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: { md: 'fixed' },
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(26,26,26,0.88) 0%, rgba(26,26,26,0.75) 100%)',
          },
        }}
      >
        <Container
          maxWidth="sm"
          sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}
        >
          <LocalOffer
            sx={{ fontSize: 48, color: '#e8b4b8', mb: 2 }}
          />
          <Typography
            variant="h3"
            sx={{
              color: '#fff',
              mb: 2,
              fontSize: { xs: '1.6rem', md: '2.2rem' },
            }}
          >
            Get 20% Off Your First Order
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255,255,255,0.78)',
              mb: 4,
              fontFamily: '"Poppins", sans-serif',
            }}
          >
            Subscribe to our newsletter and receive an exclusive discount
            code, plus early access to new launches and beauty tips.
          </Typography>

          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              setEmail('');
            }}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 1.5,
              justifyContent: 'center',
            }}
          >
            <TextField
              variant="outlined"
              placeholder="Enter your email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(255,255,255,0.12)',
                  color: '#fff',
                  borderRadius: 0,
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                  '&:hover fieldset': {
                    borderColor: '#e8b4b8',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#e8b4b8',
                  },
                },
                '& input::placeholder': {
                  color: 'rgba(255,255,255,0.5)',
                  opacity: 1,
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              sx={{
                bgcolor: '#e8b4b8',
                color: '#1a1a1a',
                px: 4,
                whiteSpace: 'nowrap',
                '&:hover': {
                  bgcolor: '#d4959a',
                },
              }}
            >
              Subscribe
            </Button>
          </Box>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* 5. BEAUTY TIPS / BLOG SECTION                                 */}
      {/* ============================================================ */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Typography
          variant="h3"
          align="center"
          sx={{ mb: 1, fontSize: { xs: '1.8rem', md: '2.4rem' } }}
        >
          Beauty Tips & Inspiration
        </Typography>
        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
          sx={{ mb: 6, maxWidth: 520, mx: 'auto' }}
        >
          Expert advice and step-by-step guides to help you get the most out
          of your beauty routine.
        </Typography>

        <Grid container spacing={4}>
          {beautyTips.map((tip, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 12px 32px rgba(0,0,0,0.10)',
                  },
                  '&:hover .blog-img': {
                    transform: 'scale(1.06)',
                  },
                }}
              >
                <Box sx={{ overflow: 'hidden' }}>
                  <CardMedia
                    component="img"
                    image={tip.image}
                    alt={tip.title}
                    className="blog-img"
                    sx={{
                      height: 220,
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease',
                    }}
                  />
                </Box>
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: '"Poppins", sans-serif',
                      fontWeight: 600,
                      fontSize: '1rem',
                      mb: 1,
                    }}
                  >
                    {tip.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2, lineHeight: 1.7 }}
                  >
                    {tip.excerpt}
                  </Typography>
                  <Button
                    size="small"
                    sx={{
                      color: '#1a1a1a',
                      fontWeight: 600,
                      px: 0,
                      '&:hover': { color: '#e8b4b8', bgcolor: 'transparent' },
                    }}
                    endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ============================================================ */}
      {/* 6. BRAND VALUES                                               */}
      {/* ============================================================ */}
      <Box sx={{ bgcolor: '#1a1a1a', py: { xs: 8, md: 10 } }}>
        <Container maxWidth="md">
          <Grid container spacing={6} justifyContent="center">
            {[
              {
                icon: <Pets sx={{ fontSize: 44, color: '#e8b4b8' }} />,
                title: 'Cruelty Free',
                text: 'None of our products are tested on animals. Beauty without compromise.',
              },
              {
                icon: <Spa sx={{ fontSize: 44, color: '#e8b4b8' }} />,
                title: 'Clean Beauty',
                text: 'Formulated without parabens, sulfates, or harmful chemicals.',
              },
              {
                icon: (
                  <VerifiedUser sx={{ fontSize: 44, color: '#e8b4b8' }} />
                ),
                title: 'Dermatologist Tested',
                text: 'Clinically tested and approved for all skin types.',
              },
            ].map((val, idx) => (
              <Grid item xs={12} sm={4} key={idx}>
                <Paper
                  elevation={0}
                  sx={{
                    bgcolor: 'transparent',
                    textAlign: 'center',
                    py: 3,
                    px: 2,
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <Box sx={{ mb: 2 }}>{val.icon}</Box>
                  <Typography
                    variant="h6"
                    sx={{
                      color: '#fff',
                      fontFamily: '"Poppins", sans-serif',
                      fontWeight: 600,
                      fontSize: '1rem',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      mb: 1.5,
                    }}
                  >
                    {val.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(255,255,255,0.65)',
                      lineHeight: 1.7,
                    }}
                  >
                    {val.text}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
