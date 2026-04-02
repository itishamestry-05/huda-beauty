import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  InputBase,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Container,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Search as SearchIcon,
  FavoriteBorder as WishlistIcon,
  ShoppingBagOutlined as CartIcon,
  PersonOutline as AccountIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  Home as HomeIcon,
  Store as ShopIcon,
  Visibility as EyesIcon,
  FaceRetouchingNatural as FaceIcon,
  Info as AboutIcon,
} from '@mui/icons-material';
import { useCart } from '../data/CartContext';

const navLinks = [
  { label: 'Home', path: '/', icon: <HomeIcon /> },
  { label: 'Shop', path: '/shop', icon: <ShopIcon /> },
  { label: 'Eyes', path: '/eyes', icon: <EyesIcon /> },
  { label: 'Lips', path: '/lips', icon: <WishlistIcon /> },
  { label: 'Face', path: '/face', icon: <FaceIcon /> },
  { label: 'About', path: '/about', icon: <AboutIcon /> },
];

const colors = {
  primary: '#1a1a1a',
  secondary: '#c9a96e',
  hudaPink: '#e8b4b8',
  white: '#ffffff',
};

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { getCartCount, wishlistItems } = useCart();

  const cartCount = getCartCount();
  const wishlistCount = wishlistItems.length;

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const drawerContent = (
    <Box
      sx={{ width: 280, height: '100%', bgcolor: colors.primary }}
      role="presentation"
    >
      {/* Drawer Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 2,
          borderBottom: `1px solid ${colors.secondary}33`,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            color: colors.secondary,
            letterSpacing: '0.1em',
          }}
        >
          HUDA BEAUTY
        </Typography>
        <IconButton onClick={toggleDrawer(false)} sx={{ color: colors.white }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Search in Drawer */}
      <Box sx={{ px: 2, py: 1.5 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            bgcolor: 'rgba(255,255,255,0.08)',
            borderRadius: 1,
            px: 1.5,
            py: 0.5,
          }}
        >
          <SearchIcon sx={{ color: colors.secondary, mr: 1, fontSize: 20 }} />
          <InputBase
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            sx={{
              color: colors.white,
              fontSize: '0.875rem',
              width: '100%',
              '& ::placeholder': { color: 'rgba(255,255,255,0.5)' },
            }}
          />
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mx: 2 }} />

      {/* Nav Links */}
      <List sx={{ pt: 1 }}>
        {navLinks.map((link) => (
          <ListItem
            key={link.label}
            component={Link}
            to={link.path}
            onClick={toggleDrawer(false)}
            sx={{
              color: colors.white,
              py: 1.5,
              px: 3,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'rgba(201,169,110,0.1)',
                color: colors.secondary,
                '& .MuiListItemIcon-root': { color: colors.secondary },
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: 'rgba(255,255,255,0.6)',
                minWidth: 40,
                transition: 'color 0.2s ease',
              }}
            >
              {link.icon}
            </ListItemIcon>
            <ListItemText
              primary={link.label}
              primaryTypographyProps={{
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 500,
                fontSize: '0.95rem',
                letterSpacing: '0.05em',
              }}
            />
          </ListItem>
        ))}
      </List>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mx: 2, my: 1 }} />

      {/* Account Link in Drawer */}
      <List>
        <ListItem
          component={Link}
          to="/account"
          onClick={toggleDrawer(false)}
          sx={{
            color: colors.white,
            py: 1.5,
            px: 3,
            textDecoration: 'none',
            '&:hover': {
              bgcolor: 'rgba(201,169,110,0.1)',
              color: colors.secondary,
              '& .MuiListItemIcon-root': { color: colors.secondary },
            },
          }}
        >
          <ListItemIcon sx={{ color: 'rgba(255,255,255,0.6)', minWidth: 40 }}>
            <AccountIcon />
          </ListItemIcon>
          <ListItemText
            primary="My Account"
            primaryTypographyProps={{
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 500,
              fontSize: '0.95rem',
              letterSpacing: '0.05em',
            }}
          />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      {/* Announcement Bar */}
      <Box
        sx={{
          bgcolor: colors.primary,
          py: 0.8,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="body2"
          sx={{
            color: colors.secondary,
            fontFamily: '"Poppins", sans-serif',
            fontSize: { xs: '0.7rem', sm: '0.78rem' },
            fontWeight: 400,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          Free shipping on all orders over $50 | Use code HUDA20 for 20% off
        </Typography>
      </Box>

      {/* Main Navbar */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: colors.white,
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              justifyContent: 'space-between',
              minHeight: { xs: 60, md: 70 },
              px: { xs: 0, sm: 1 },
            }}
          >
            {/* Left: Mobile Menu + Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              {isMobile && (
                <IconButton
                  onClick={toggleDrawer(true)}
                  sx={{ color: colors.primary, mr: 0.5 }}
                >
                  <MenuIcon />
                </IconButton>
              )}

              <Box
                component={Link}
                to="/"
                sx={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  lineHeight: 1,
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: '"Playfair Display", serif',
                    fontWeight: 700,
                    color: colors.primary,
                    letterSpacing: '0.15em',
                    fontSize: { xs: '1.1rem', sm: '1.4rem' },
                    textTransform: 'uppercase',
                  }}
                >
                  Huda Beauty
                </Typography>
                <Box
                  sx={{
                    width: 40,
                    height: 1.5,
                    bgcolor: colors.secondary,
                    mt: 0.3,
                  }}
                />
              </Box>
            </Box>

            {/* Center: Search Bar (desktop only) */}
            {!isMobile && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  bgcolor: '#f8f8f8',
                  borderRadius: '25px',
                  px: 2.5,
                  py: 0.5,
                  flex: '0 1 400px',
                  mx: 3,
                  border: '1px solid transparent',
                  transition: 'border-color 0.2s ease',
                  '&:focus-within': {
                    borderColor: colors.secondary,
                  },
                }}
              >
                <SearchIcon
                  sx={{ color: '#999', mr: 1, fontSize: 20 }}
                />
                <InputBase
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
                  sx={{
                    width: '100%',
                    fontSize: '0.875rem',
                    fontFamily: '"Poppins", sans-serif',
                    '& ::placeholder': { color: '#aaa' },
                  }}
                />
              </Box>
            )}

            {/* Right: Action Icons */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 0.3, sm: 0.8 },
                flex: 1,
                justifyContent: 'flex-end',
              }}
            >
              <IconButton
                component={Link}
                to="/wishlist"
                sx={{
                  color: colors.primary,
                  transition: 'color 0.2s',
                  '&:hover': { color: colors.hudaPink },
                }}
              >
                <Badge
                  badgeContent={wishlistCount}
                  sx={{
                    '& .MuiBadge-badge': {
                      bgcolor: colors.hudaPink,
                      color: colors.white,
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      minWidth: 18,
                      height: 18,
                    },
                  }}
                >
                  <WishlistIcon />
                </Badge>
              </IconButton>

              <IconButton
                component={Link}
                to="/cart"
                sx={{
                  color: colors.primary,
                  transition: 'color 0.2s',
                  '&:hover': { color: colors.secondary },
                }}
              >
                <Badge
                  badgeContent={cartCount}
                  sx={{
                    '& .MuiBadge-badge': {
                      bgcolor: colors.secondary,
                      color: colors.white,
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      minWidth: 18,
                      height: 18,
                    },
                  }}
                >
                  <CartIcon />
                </Badge>
              </IconButton>

              {!isMobile && (
                <IconButton
                  component={Link}
                  to="/account"
                  sx={{
                    color: colors.primary,
                    transition: 'color 0.2s',
                    '&:hover': { color: colors.secondary },
                  }}
                >
                  <AccountIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>

        {/* Desktop Navigation Links */}
        {!isMobile && (
          <Box
            sx={{
              bgcolor: colors.white,
              borderTop: '1px solid #f0f0f0',
              py: 1,
            }}
          >
            <Container maxWidth="xl">
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: { md: 3, lg: 5 },
                }}
              >
                {navLinks.map((link) => (
                  <Typography
                    key={link.label}
                    component={Link}
                    to={link.path}
                    sx={{
                      textDecoration: 'none',
                      color: colors.primary,
                      fontFamily: '"Poppins", sans-serif',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      position: 'relative',
                      py: 0.5,
                      transition: 'color 0.2s ease',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 0,
                        height: '1.5px',
                        bgcolor: colors.secondary,
                        transition: 'width 0.3s ease',
                      },
                      '&:hover': {
                        color: colors.secondary,
                        '&::after': {
                          width: '100%',
                        },
                      },
                    }}
                  >
                    {link.label}
                  </Typography>
                ))}
              </Box>
            </Container>
          </Box>
        )}
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            bgcolor: colors.primary,
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Navbar;
