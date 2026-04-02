import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  IconButton,
  Divider,
  InputAdornment,
} from '@mui/material';
import {
  Instagram as InstagramIcon,
  YouTube as YouTubeIcon,
  Pinterest as PinterestIcon,
  Facebook as FacebookIcon,
  Send as SendIcon,
  CreditCard as CreditCardIcon,
  Payment as PaymentIcon,
  AccountBalanceWallet as WalletIcon,
} from '@mui/icons-material';

const colors = {
  primary: '#1a1a1a',
  secondary: '#c9a96e',
  hudaPink: '#e8b4b8',
  white: '#ffffff',
  dimWhite: 'rgba(255,255,255,0.7)',
  subtleWhite: 'rgba(255,255,255,0.4)',
};

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'About', path: '/about' },
];

const customerCareLinks = [
  { label: 'Contact Us', path: '/contact' },
  { label: 'Shipping Info', path: '/shipping' },
  { label: 'Returns & Exchanges', path: '/returns' },
  { label: 'FAQ', path: '/faq' },
];

const socialLinks = [
  { icon: <InstagramIcon />, label: 'Instagram', url: 'https://instagram.com/hudabeauty' },
  { icon: <YouTubeIcon />, label: 'YouTube', url: 'https://youtube.com/hudabeauty' },
  { icon: <FacebookIcon />, label: 'Facebook', url: 'https://facebook.com/hudabeauty' },
  { icon: <PinterestIcon />, label: 'Pinterest', url: 'https://pinterest.com/hudabeauty' },
];

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: colors.primary,
        color: colors.white,
        pt: { xs: 6, md: 8 },
        pb: 0,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 5 }}>
          {/* Column 1: About Huda Beauty */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                color: colors.secondary,
                letterSpacing: '0.1em',
                mb: 2.5,
                fontSize: '1.1rem',
              }}
            >
              HUDA BEAUTY
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: colors.dimWhite,
                fontFamily: '"Poppins", sans-serif',
                lineHeight: 1.8,
                fontSize: '0.83rem',
                mb: 2,
              }}
            >
              Born from a passion for beauty, Huda Beauty brings you
              award-winning makeup crafted with love. From iconic lashes to
              must-have palettes, we empower everyone to express their
              unique beauty.
            </Typography>
            <Box
              sx={{
                width: 40,
                height: 2,
                bgcolor: colors.secondary,
                mt: 1,
              }}
            />
          </Grid>

          {/* Column 2: Quick Links */}
          <Grid item xs={6} sm={6} md={2}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 600,
                color: colors.white,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                mb: 2.5,
                fontSize: '0.85rem',
              }}
            >
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
              {quickLinks.map((link) => (
                <Typography
                  key={link.label}
                  component={Link}
                  to={link.path}
                  sx={{
                    color: colors.dimWhite,
                    textDecoration: 'none',
                    fontFamily: '"Poppins", sans-serif',
                    fontSize: '0.83rem',
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    width: 'fit-content',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: -1,
                      left: 0,
                      width: 0,
                      height: '1px',
                      bgcolor: colors.secondary,
                      transition: 'width 0.3s ease',
                    },
                    '&:hover': {
                      color: colors.secondary,
                      '&::after': { width: '100%' },
                    },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* Column 3: Customer Care */}
          <Grid item xs={6} sm={6} md={3}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 600,
                color: colors.white,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                mb: 2.5,
                fontSize: '0.85rem',
              }}
            >
              Customer Care
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
              {customerCareLinks.map((link) => (
                <Typography
                  key={link.label}
                  component={Link}
                  to={link.path}
                  sx={{
                    color: colors.dimWhite,
                    textDecoration: 'none',
                    fontFamily: '"Poppins", sans-serif',
                    fontSize: '0.83rem',
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    width: 'fit-content',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: -1,
                      left: 0,
                      width: 0,
                      height: '1px',
                      bgcolor: colors.secondary,
                      transition: 'width 0.3s ease',
                    },
                    '&:hover': {
                      color: colors.secondary,
                      '&::after': { width: '100%' },
                    },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* Column 4: Connect */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 600,
                color: colors.white,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                mb: 2.5,
                fontSize: '0.85rem',
              }}
            >
              Connect With Us
            </Typography>

            {/* Social Icons */}
            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
              {socialLinks.map((social) => (
                <IconButton
                  key={social.label}
                  component="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  sx={{
                    color: colors.dimWhite,
                    border: `1px solid ${colors.subtleWhite}`,
                    borderRadius: '50%',
                    p: 1,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: colors.primary,
                      bgcolor: colors.secondary,
                      borderColor: colors.secondary,
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>

            {/* Newsletter */}
            <Typography
              variant="body2"
              sx={{
                color: colors.dimWhite,
                fontFamily: '"Poppins", sans-serif',
                fontSize: '0.83rem',
                mb: 1.5,
              }}
            >
              Subscribe to get exclusive offers and beauty tips.
            </Typography>
            <Box component="form" onSubmit={handleSubscribe}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Enter your email"
                size="small"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Button
                        type="submit"
                        sx={{
                          minWidth: 'unset',
                          p: 0.5,
                          color: colors.secondary,
                          '&:hover': { color: colors.hudaPink },
                        }}
                      >
                        <SendIcon fontSize="small" />
                      </Button>
                    </InputAdornment>
                  ),
                  sx: {
                    color: colors.white,
                    fontFamily: '"Poppins", sans-serif',
                    fontSize: '0.83rem',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    borderRadius: 1,
                    '& fieldset': {
                      borderColor: colors.subtleWhite,
                    },
                    '&:hover fieldset': {
                      borderColor: `${colors.secondary} !important`,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: `${colors.secondary} !important`,
                    },
                    '& ::placeholder': {
                      color: colors.subtleWhite,
                      opacity: 1,
                    },
                  },
                }}
              />
            </Box>
            {subscribed && (
              <Typography
                variant="body2"
                sx={{
                  color: colors.secondary,
                  fontFamily: '"Poppins", sans-serif',
                  fontSize: '0.75rem',
                  mt: 1,
                }}
              >
                Thank you for subscribing!
              </Typography>
            )}
          </Grid>
        </Grid>

        {/* Bottom Bar */}
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mt: { xs: 5, md: 6 } }} />
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            py: 3,
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: colors.subtleWhite,
              fontFamily: '"Poppins", sans-serif',
              fontSize: '0.78rem',
            }}
          >
            &copy; 2024 Huda Beauty. All rights reserved.
          </Typography>

          {/* Payment Icons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography
              variant="body2"
              sx={{
                color: colors.subtleWhite,
                fontFamily: '"Poppins", sans-serif',
                fontSize: '0.72rem',
                mr: 0.5,
              }}
            >
              We accept
            </Typography>
            <CreditCardIcon
              sx={{ color: colors.dimWhite, fontSize: 28 }}
              titleAccess="Visa"
            />
            <PaymentIcon
              sx={{ color: colors.dimWhite, fontSize: 28 }}
              titleAccess="Mastercard"
            />
            <WalletIcon
              sx={{ color: colors.dimWhite, fontSize: 28 }}
              titleAccess="Digital Wallet"
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
