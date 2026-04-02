import React, { useState } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import PetsIcon from '@mui/icons-material/Pets';
import DiversityIcon from '@mui/icons-material/Diversity3';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SpaIcon from '@mui/icons-material/Spa';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import IconButton from '@mui/material/IconButton';

const brandColors = {
  primary: '#1a1a1a',
  secondary: '#c9a96e',
  hudaPink: '#e8b4b8',
  hudaPinkLight: '#f0cfd2',
  hudaPinkDark: '#d4959a',
  white: '#ffffff',
  offWhite: '#faf8f5',
  lightGray: '#f5f5f5',
};

const brandValues = [
  {
    title: 'Cruelty Free',
    icon: <PetsIcon sx={{ fontSize: 48, color: brandColors.secondary }} />,
    description:
      'We are proudly cruelty-free. None of our products are tested on animals, and we are committed to ethical beauty practices across our entire supply chain.',
  },
  {
    title: 'Inclusive Beauty',
    icon: <DiversityIcon sx={{ fontSize: 48, color: brandColors.secondary }} />,
    description:
      'Beauty has no boundaries. Our shade ranges and product lines are designed to celebrate every skin tone, type, and texture — because everyone deserves to feel beautiful.',
  },
  {
    title: 'Innovation',
    icon: <AutoAwesomeIcon sx={{ fontSize: 48, color: brandColors.secondary }} />,
    description:
      'From our iconic false lashes to groundbreaking formulas, we push the boundaries of beauty innovation. We never settle — we create products that redefine the industry.',
  },
  {
    title: 'Clean Ingredients',
    icon: <SpaIcon sx={{ fontSize: 48, color: brandColors.secondary }} />,
    description:
      'We believe in transparency. Our formulas are crafted with high-quality, skin-loving ingredients, free from unnecessary harmful chemicals, so you can feel good about what you put on your skin.',
  },
];

const faqData = [
  {
    question: 'What are your shipping options and delivery times?',
    answer:
      'We offer Standard Shipping (5-7 business days), Express Shipping (2-3 business days), and Overnight Shipping (next business day). Free standard shipping is available on all orders over $50. International shipping is available to select countries with delivery times varying by destination.',
  },
  {
    question: 'What is your return and exchange policy?',
    answer:
      'We accept returns and exchanges within 30 days of purchase. Items must be unused and in their original packaging. To initiate a return, please contact our customer service team with your order number. Refunds are processed within 5-10 business days after we receive the returned item.',
  },
  {
    question: 'Are your products suitable for sensitive skin?',
    answer:
      'Many of our products are formulated with sensitive skin in mind. We use clean, high-quality ingredients and avoid common irritants. However, we always recommend doing a patch test before full application. Detailed ingredient lists are available on each product page for your review.',
  },
  {
    question: 'How can I find the right shade for my skin tone?',
    answer:
      'We offer a virtual shade finder tool on our website that uses advanced technology to match your skin tone. You can also visit our shade guide for each product, which includes detailed descriptions and comparison swatches. Our customer service team is also happy to assist you in finding your perfect match.',
  },
  {
    question: 'Do you offer international shipping?',
    answer:
      'Yes! We ship to over 40 countries worldwide. International shipping rates and delivery times vary by destination. Please note that international orders may be subject to customs duties and taxes, which are the responsibility of the customer. Visit our shipping page for a full list of supported countries.',
  },
];

const About = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '' });
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <Box>
      {/* ===== HERO BANNER ===== */}
      <Box
        sx={{
          width: '100%',
          minHeight: { xs: 320, md: 420 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, ${brandColors.primary} 0%, #2c2c2c 40%, ${brandColors.primary} 100%)`,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(ellipse at 30% 50%, ${brandColors.hudaPink}22 0%, transparent 60%),
                         radial-gradient(ellipse at 70% 50%, ${brandColors.secondary}22 0%, transparent 60%)`,
            pointerEvents: 'none',
          },
        }}
      >
        <Box sx={{ textAlign: 'center', position: 'relative', zIndex: 1, px: 3 }}>
          <Typography
            variant="overline"
            sx={{
              color: brandColors.secondary,
              letterSpacing: '0.3em',
              fontSize: { xs: '0.75rem', md: '0.875rem' },
              mb: 2,
              display: 'block',
            }}
          >
            Huda Beauty
          </Typography>
          <Typography
            variant="h1"
            sx={{
              color: brandColors.white,
              fontSize: { xs: '2.5rem', md: '4rem', lg: '4.5rem' },
              fontWeight: 700,
              letterSpacing: '0.04em',
              mb: 2,
            }}
          >
            Our Story
          </Typography>
          <Box
            sx={{
              width: 80,
              height: 2,
              backgroundColor: brandColors.secondary,
              mx: 'auto',
              mb: 2,
            }}
          />
          <Typography
            variant="h6"
            sx={{
              color: brandColors.hudaPinkLight,
              fontWeight: 300,
              fontSize: { xs: '1rem', md: '1.25rem' },
              maxWidth: 600,
              mx: 'auto',
              fontFamily: '"Poppins", sans-serif',
            }}
          >
            Empowering you to express your unique beauty, one product at a time.
          </Typography>
        </Box>
      </Box>

      {/* ===== ABOUT SECTION ===== */}
      <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: brandColors.white }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="overline"
                sx={{
                  color: brandColors.secondary,
                  letterSpacing: '0.25em',
                  fontSize: '0.8rem',
                  mb: 1,
                  display: 'block',
                }}
              >
                Who We Are
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  color: brandColors.primary,
                  mb: 3,
                  fontSize: { xs: '1.75rem', md: '2.25rem' },
                }}
              >
                Born from a Passion for Beauty
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#555',
                  lineHeight: 1.9,
                  mb: 3,
                  fontSize: '1rem',
                }}
              >
                Huda Beauty was founded in 2013 by Huda Kattan, a beauty blogger and
                makeup artist who turned her passion into one of the most iconic beauty
                empires of our generation. What started as a blog sharing beauty tips and
                tutorials grew into a global brand beloved by millions across the world.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#555',
                  lineHeight: 1.9,
                  mb: 3,
                  fontSize: '1rem',
                }}
              >
                From our first product — a line of false lashes that became an overnight
                sensation — to our extensive range of complexion, lip, and eye products,
                every item is crafted with an unwavering commitment to quality, innovation,
                and inclusivity.
              </Typography>
              <Box
                sx={{
                  borderLeft: `3px solid ${brandColors.secondary}`,
                  pl: 3,
                  py: 1,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontStyle: 'italic',
                    color: brandColors.primary,
                    fontWeight: 400,
                    fontSize: '1.05rem',
                    lineHeight: 1.7,
                    fontFamily: '"Poppins", sans-serif',
                  }}
                >
                  Our mission is to empower every person to embrace their unique beauty and
                  express themselves fearlessly. We believe beauty should be accessible,
                  inclusive, and joyful.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  width: '100%',
                  height: { xs: 350, md: 480 },
                  backgroundColor: brandColors.hudaPinkLight,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 120,
                    height: 120,
                    border: `2px solid ${brandColors.secondary}`,
                    opacity: 0.5,
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -20,
                    left: -20,
                    width: 120,
                    height: 120,
                    border: `2px solid ${brandColors.secondary}`,
                    opacity: 0.5,
                  },
                }}
              >
                <Box sx={{ textAlign: 'center', p: 4 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      color: brandColors.primary,
                      mb: 1,
                      fontWeight: 600,
                    }}
                  >
                    Huda Beauty
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: '#888', fontStyle: 'italic' }}
                  >
                    Brand Image Placeholder
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===== BRAND VALUES SECTION ===== */}
      <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: brandColors.offWhite }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="overline"
              sx={{
                color: brandColors.secondary,
                letterSpacing: '0.25em',
                fontSize: '0.8rem',
                mb: 1,
                display: 'block',
              }}
            >
              What We Stand For
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: brandColors.primary,
                mb: 2,
                fontSize: { xs: '1.75rem', md: '2.25rem' },
              }}
            >
              Our Brand Values
            </Typography>
            <Box
              sx={{
                width: 60,
                height: 2,
                backgroundColor: brandColors.secondary,
                mx: 'auto',
              }}
            />
          </Box>
          <Grid container spacing={4}>
            {brandValues.map((value, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    transition: 'all 0.3s ease',
                    border: '1px solid #eee',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
                      borderColor: brandColors.hudaPink,
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ mb: 2 }}>{value.icon}</Box>
                    <Typography
                      variant="h6"
                      sx={{
                        color: brandColors.primary,
                        mb: 2,
                        fontWeight: 600,
                        fontSize: '1.1rem',
                      }}
                    >
                      {value.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666',
                        lineHeight: 1.8,
                        fontSize: '0.875rem',
                      }}
                    >
                      {value.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===== FOUNDER SECTION ===== */}
      <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: brandColors.white }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  width: '100%',
                  height: { xs: 380, md: 500 },
                  backgroundColor: brandColors.lightGray,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    bottom: -15,
                    right: -15,
                    width: '100%',
                    height: '100%',
                    border: `2px solid ${brandColors.hudaPink}`,
                    zIndex: 0,
                  },
                }}
              >
                <Box sx={{ textAlign: 'center', zIndex: 1 }}>
                  <Typography
                    variant="h5"
                    sx={{ color: brandColors.primary, mb: 1 }}
                  >
                    Huda Kattan
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: '#888', fontStyle: 'italic' }}
                  >
                    Founder Photo Placeholder
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Typography
                variant="overline"
                sx={{
                  color: brandColors.secondary,
                  letterSpacing: '0.25em',
                  fontSize: '0.8rem',
                  mb: 1,
                  display: 'block',
                }}
              >
                Meet The Founder
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  color: brandColors.primary,
                  mb: 3,
                  fontSize: { xs: '1.75rem', md: '2.25rem' },
                }}
              >
                Huda Kattan
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: '#555', lineHeight: 1.9, mb: 2, fontSize: '1rem' }}
              >
                Huda Kattan is an Iraqi-American beauty mogul, entrepreneur, and the
                visionary behind Huda Beauty. Born in Oklahoma City and raised in
                Tennessee, Huda studied finance before pursuing her true calling in the
                world of beauty and makeup artistry.
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: '#555', lineHeight: 1.9, mb: 3, fontSize: '1rem' }}
              >
                After training at the prestigious Joe Blasco makeup school in Los
                Angeles, she moved to Dubai and launched her beauty blog in 2010, which
                quickly became one of the top beauty resources in the world. In 2013,
                she launched Huda Beauty with a line of false lashes that gained instant
                celebrity endorsement and global recognition.
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: '#555', lineHeight: 1.9, mb: 4, fontSize: '1rem' }}
              >
                Today, Huda Beauty is a billion-dollar brand available in over 2,000 retail
                locations worldwide. Huda has been named one of the most influential people
                in the beauty industry and continues to innovate with products that
                celebrate self-expression and individuality.
              </Typography>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  backgroundColor: brandColors.offWhite,
                  borderLeft: `4px solid ${brandColors.secondary}`,
                  position: 'relative',
                }}
              >
                <FormatQuoteIcon
                  sx={{
                    color: brandColors.hudaPink,
                    fontSize: 40,
                    position: 'absolute',
                    top: 12,
                    left: 16,
                    opacity: 0.5,
                  }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    fontStyle: 'italic',
                    color: brandColors.primary,
                    fontWeight: 400,
                    fontSize: '1.05rem',
                    lineHeight: 1.8,
                    pl: 4,
                    fontFamily: '"Poppins", sans-serif',
                  }}
                >
                  "I want everyone to feel like they can be their own kind of beautiful.
                  Beauty isn't about fitting into a mold — it's about breaking it and
                  creating your own."
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: brandColors.secondary,
                    mt: 2,
                    pl: 4,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                  }}
                >
                  — Huda Kattan, Founder & CEO
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===== CONTACT SECTION ===== */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          backgroundColor: brandColors.offWhite,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="overline"
              sx={{
                color: brandColors.secondary,
                letterSpacing: '0.25em',
                fontSize: '0.8rem',
                mb: 1,
                display: 'block',
              }}
            >
              Get In Touch
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: brandColors.primary,
                mb: 2,
                fontSize: { xs: '1.75rem', md: '2.25rem' },
              }}
            >
              Contact Us
            </Typography>
            <Box
              sx={{
                width: 60,
                height: 2,
                backgroundColor: brandColors.secondary,
                mx: 'auto',
              }}
            />
          </Box>

          <Grid container spacing={6}>
            {/* Contact Form */}
            <Grid item xs={12} md={7}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 5 },
                  border: '1px solid #eee',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    color: brandColors.primary,
                    mb: 1,
                    fontSize: '1.3rem',
                  }}
                >
                  Send Us a Message
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: '#888', mb: 4 }}
                >
                  We'd love to hear from you. Fill out the form below and we'll get back
                  to you as soon as possible.
                </Typography>
                <Box component="form" onSubmit={handleSubmit}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 0,
                            '&.Mui-focused fieldset': {
                              borderColor: brandColors.secondary,
                            },
                          },
                          '& .MuiInputLabel-root.Mui-focused': {
                            color: brandColors.secondary,
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 0,
                            '&.Mui-focused fieldset': {
                              borderColor: brandColors.secondary,
                            },
                          },
                          '& .MuiInputLabel-root.Mui-focused': {
                            color: brandColors.secondary,
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 0,
                            '&.Mui-focused fieldset': {
                              borderColor: brandColors.secondary,
                            },
                          },
                          '& .MuiInputLabel-root.Mui-focused': {
                            color: brandColors.secondary,
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        multiline
                        rows={5}
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 0,
                            '&.Mui-focused fieldset': {
                              borderColor: brandColors.secondary,
                            },
                          },
                          '& .MuiInputLabel-root.Mui-focused': {
                            color: brandColors.secondary,
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        sx={{
                          backgroundColor: brandColors.primary,
                          color: brandColors.white,
                          px: 6,
                          py: 1.5,
                          fontSize: '0.9rem',
                          letterSpacing: '0.1em',
                          '&:hover': {
                            backgroundColor: brandColors.secondary,
                            color: brandColors.primary,
                          },
                        }}
                      >
                        Send Message
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </Paper>
            </Grid>

            {/* Contact Info Sidebar */}
            <Grid item xs={12} md={5}>
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="h5"
                  sx={{
                    color: brandColors.primary,
                    mb: 3,
                    fontSize: '1.3rem',
                  }}
                >
                  Contact Information
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                  <EmailIcon
                    sx={{ color: brandColors.secondary, mr: 2, mt: 0.3, fontSize: 22 }}
                  />
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: brandColors.primary, mb: 0.3 }}
                    >
                      Email
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      support@hudabeauty.com
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      press@hudabeauty.com
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                  <PhoneIcon
                    sx={{ color: brandColors.secondary, mr: 2, mt: 0.3, fontSize: 22 }}
                  />
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: brandColors.primary, mb: 0.3 }}
                    >
                      Phone
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      +1 (800) 482-3287
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: '0.8rem' }}>
                      Mon - Fri, 9:00 AM - 6:00 PM (EST)
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 4 }}>
                  <LocationOnIcon
                    sx={{ color: brandColors.secondary, mr: 2, mt: 0.3, fontSize: 22 }}
                  />
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: brandColors.primary, mb: 0.3 }}
                    >
                      Address
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      Huda Beauty FZ-LLC
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      Dubai Design District, Building 7
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      Dubai, United Arab Emirates
                    </Typography>
                  </Box>
                </Box>

                {/* Social Media Links */}
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: brandColors.primary,
                    mb: 1.5,
                  }}
                >
                  Follow Us
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {[
                    { icon: <InstagramIcon />, label: 'Instagram' },
                    { icon: <FacebookIcon />, label: 'Facebook' },
                    { icon: <TwitterIcon />, label: 'Twitter' },
                    { icon: <YouTubeIcon />, label: 'YouTube' },
                  ].map((social, index) => (
                    <IconButton
                      key={index}
                      aria-label={social.label}
                      sx={{
                        color: brandColors.primary,
                        border: `1px solid #ddd`,
                        borderRadius: 0,
                        width: 42,
                        height: 42,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          backgroundColor: brandColors.secondary,
                          color: brandColors.white,
                          borderColor: brandColors.secondary,
                        },
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  ))}
                </Box>
              </Box>

              {/* Google Maps Placeholder */}
              <Box
                sx={{
                  width: '100%',
                  height: 220,
                  backgroundColor: brandColors.lightGray,
                  border: `1px solid #e0e0e0`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <LocationOnIcon
                  sx={{ color: brandColors.hudaPinkDark, fontSize: 40, mb: 1 }}
                />
                <Typography variant="body2" sx={{ color: '#999', fontWeight: 500 }}>
                  Google Maps
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: '#bbb', fontStyle: 'italic' }}
                >
                  Map Placeholder
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===== FAQ SECTION ===== */}
      <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: brandColors.white }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="overline"
              sx={{
                color: brandColors.secondary,
                letterSpacing: '0.25em',
                fontSize: '0.8rem',
                mb: 1,
                display: 'block',
              }}
            >
              Need Help?
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: brandColors.primary,
                mb: 2,
                fontSize: { xs: '1.75rem', md: '2.25rem' },
              }}
            >
              Frequently Asked Questions
            </Typography>
            <Box
              sx={{
                width: 60,
                height: 2,
                backgroundColor: brandColors.secondary,
                mx: 'auto',
              }}
            />
          </Box>

          {faqData.map((faq, index) => (
            <Accordion
              key={index}
              disableGutters
              elevation={0}
              sx={{
                border: '1px solid #eee',
                mb: 2,
                borderRadius: '0 !important',
                '&::before': { display: 'none' },
                '&:hover': {
                  borderColor: brandColors.hudaPink,
                },
              }}
            >
              <AccordionSummary
                expandIcon={
                  <ExpandMoreIcon sx={{ color: brandColors.secondary }} />
                }
                sx={{
                  px: 3,
                  py: 1,
                  '&.Mui-expanded': {
                    borderBottom: `1px solid #eee`,
                  },
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    color: brandColors.primary,
                    fontSize: '0.95rem',
                  }}
                >
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, py: 3 }}>
                <Typography
                  variant="body2"
                  sx={{ color: '#666', lineHeight: 1.8 }}
                >
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Container>
      </Box>
    </Box>
  );
};

export default About;
