import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Container, Box, Typography, Button, Grid, Stack, Chip, Skeleton, Paper, Slider,
  IconButton, Drawer, Card, CardContent, Avatar, TextField, InputAdornment
} from "@mui/material";


import {
  ArrowForward, LocalShipping, Security, Replay, SupportAgent,
  SportsEsports, Work, TravelExplore, FitnessCenter, DoneAll, Devices, Bolt,
  Settings, Close, FormatQuote, Send, ArrowBackIos, ArrowForwardIos,
  Laptop, PhoneAndroid, Headset, Watch, Memory, Cable
} from "@mui/icons-material";
import { getProducts } from "../utils/products";
import { getCategories } from "../utils/categories";
import ProductCard from "../components/ProductCard";
import HeroSection from "../components/HeroSection";

const colorThemes = [
  { name: "Indigo Blue", primary: "#1e3a8a", secondary: "#38bdf8", gradient: "linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)", text: "#bae6fd" },
  { name: "Emerald Glow", primary: "#065f46", secondary: "#34d399", gradient: "linear-gradient(135deg, #065f46 0%, #022c22 100%)", text: "#a7f3d0" },
  { name: "Midnight Purple", primary: "#581c87", secondary: "#c084fc", gradient: "linear-gradient(135deg, #581c87 0%, #2e1065 100%)", text: "#e9d5ff" },
  { name: "Sunset Rose", primary: "#9d174d", secondary: "#f472b6", gradient: "linear-gradient(135deg, #9d174d 0%, #500724 100%)", text: "#fbcfe8" },
  { name: "Amber Gold", primary: "#78350f", secondary: "#fbbf24", gradient: "linear-gradient(135deg, #78350f 0%, #451a03 100%)", text: "#fde68a" },
  { name: "Crimson Flame", primary: "#991b1b", secondary: "#f87171", gradient: "linear-gradient(135deg, #991b1b 0%, #450a0a 100%)", text: "#fecaca" },
  { name: "Electric Cyan", primary: "#0891b2", secondary: "#22d3ee", gradient: "linear-gradient(135deg, #0891b2 0%, #083344 100%)", text: "#cffafe" },
  { name: "Coral Orange", primary: "#c2410c", secondary: "#fb923c", gradient: "linear-gradient(135deg, #c2410c 0%, #431407 100%)", text: "#ffedd5" },
  { name: "Neon Mint", primary: "#115e59", secondary: "#2dd4bf", gradient: "linear-gradient(135deg, #115e59 0%, #042f2e 100%)", text: "#ccfbf1" },
  { name: "Premium Slate", primary: "#1e293b", secondary: "#94a3b8", gradient: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)", text: "#cbd5e1" },
];

const testimonials = [
  { name: "Aarav Sharma", role: "Tech Reviewer", text: "Gadget World offers some of the most competitive prices combined with extremely reliable customer support. Highly recommended!", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
  { name: "Meera Nair", role: "UI Designer", text: "The delivery is fast and packaging is premium. The laptop stand and keyboard I ordered are absolutely top quality.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
  { name: "Kabir Verma", role: "Gaming Enthusiast", text: "Matched my VR headset through their matching quiz. Fits my budget perfectly and works incredibly well.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" }
];

const brandLogos = [
  { name: "Apple", logo: "" },
  { name: "Samsung", logo: "SAMSUNG" },
  { name: "Sony", logo: "SONY" },
  { name: "ASUS", logo: "ASUS" },
  { name: "OnePlus", logo: "ONEPLUS" },
  { name: "Bose", logo: "BOSE" }
];



const Home = ({ wishlist, onToggleWishlist, onAddToCart }) => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Theme Drawer state
  const [openSettings, setOpenSettings] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);
  const currentTheme = colorThemes[themeIndex];

  // Carousel Slider state
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselBanners = [
    {
      title: "Ultimate Gaming Setup",
      subtitle: "Elevate your battlestation with professional mechanical keyboards, mice, and VR gears.",
      badge: "GAMING EXCLUSIVE",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000",
      link: "/products?category=Gaming"
    },
    {
      title: "Work From Home Apex",
      subtitle: "Discover high-performance laptops, dual monitors, and custom audio headsets.",
      badge: "OFFICE SAVINGS",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1000",
      link: "/products?category=Laptops"
    },
    {
      title: "Smart Premium Wearables",
      subtitle: "Track workouts, stream audio and stay connected with fitness trackers & smart watches.",
      badge: "30% OFF WEARABLES",
      image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=1000",
      link: "/products?category=Smartphones"
    }
  ];

  // Auto scroll carousel
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % carouselBanners.length);
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [carouselBanners.length]);

  // Quiz state
  const [quizUse, setQuizUse] = useState("");
  const [quizBudget, setQuizBudget] = useState(15000);
  const [quizResult, setQuizResult] = useState(null);

  // Timer tick effect
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 34, seconds: 12 });

  // Newsletter Email state
  const [emailInput, setEmailInput] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  useEffect(() => {
    const loadHomeData = async () => {
      setLoading(true);
      try {
        await getCategories();
        const prods = await getProducts({ limit: 8 });
        setFeaturedProducts(prods.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 4, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleFindGadget = () => {
    if (!quizUse) return;
    
    let recommended = [];
    const keywordMap = {
      gaming: ["laptop", "mouse", "keyboard", "monitor", "console", "headset"],
      work: ["laptop", "keyboard", "tablet", "mouse", "charger"],
      travel: ["charger", "earbuds", "headphones", "power bank", "case"],
      fitness: ["watch", "band", "tracker", "earbuds"]
    };

    const targetKeywords = keywordMap[quizUse] || [];
    
    recommended = featuredProducts.filter(p => {
      const nameLower = p.name.toLowerCase();
      const descLower = p.description?.toLowerCase() || "";
      const matchesKeyword = targetKeywords.some(kw => nameLower.includes(kw) || descLower.includes(kw));
      const matchesBudget = p.price <= quizBudget;
      return matchesKeyword && matchesBudget;
    });

    if (recommended.length === 0) {
      recommended = featuredProducts.filter(p => p.price <= quizBudget).slice(0, 2);
    }

    setQuizResult(recommended.slice(0, 2));
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setNewsletterSubscribed(true);
      setEmailInput("");
    }
  };

  const trustBadges = [
    { icon: LocalShipping, title: "Free Delivery", desc: "For orders above ₹20,000", color: currentTheme.primary },
    { icon: Security, title: "Secure Checkout", desc: "100% simulated safe transactions", color: currentTheme.secondary },
    { icon: Replay, title: "Easy Returns", desc: "7-day hassle free return policy", color: currentTheme.primary },
    { icon: SupportAgent, title: "24/7 Support", desc: "Dedicated support team", color: currentTheme.secondary },
  ];

  return (
    <Box sx={{ backgroundColor: "#f1f5f9", minHeight: "100vh", position: "relative", pb: 6 }}>
      
      {/* ─── PREMIUM HERO SECTION ─── */}
      <HeroSection />

      {/* ─── FLOATING SETTINGS CONTROLLER (ACCENT ACCESSIBILITY SWITCHER) ─── */}
      <IconButton
        onClick={() => setOpenSettings(true)}
        sx={{
          position: "fixed",
          right: 24,
          bottom: 32,
          zIndex: 1000,
          backgroundColor: currentTheme.secondary,
          color: "#ffffff",
          boxShadow: `0 8px 30px ${currentTheme.secondary}50`,
          width: 56,
          height: 56,
          transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          "&:hover": {
            backgroundColor: currentTheme.primary,
            transform: "scale(1.1) rotate(60deg)"
          }
        }}
      >
        <Settings sx={{ fontSize: 28 }} />
      </IconButton>

      {/* ─── ACCENT THEME MENU DRAWER ─── */}
      <Drawer
        anchor="right"
        open={openSettings}
        onClose={() => setOpenSettings(false)}
        PaperProps={{
          sx: {
            width: { xs: 290, sm: 340 },
            p: 3.5,
            borderTopLeftRadius: 24,
            borderBottomLeftRadius: 24,
            boxShadow: "0 15px 40px rgba(0,0,0,0.12)"
          }
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ p: 1, backgroundColor: `${currentTheme.secondary}15`, borderRadius: "10px", display: "flex" }}>
              <PaletteIconWrapper color={currentTheme.secondary} />
            </Box>
            <Typography variant="h6" fontWeight={900}>
              Accent Settings
            </Typography>
          </Stack>
          <IconButton onClick={() => setOpenSettings(false)}>
            <Close />
          </IconButton>
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Customize the aesthetic accent profile of the storefront in real-time. Choose from the 10 curated schemes below:
        </Typography>

        <Stack spacing={1.5}>
          {colorThemes.map((theme, i) => (
            <Paper
              key={theme.name}
              elevation={0}
              onClick={() => setThemeIndex(i)}
              sx={{
                p: 2,
                borderRadius: 4,
                border: "1px solid",
                borderColor: themeIndex === i ? theme.secondary : "rgba(0,0,0,0.06)",
                backgroundColor: themeIndex === i ? `${theme.secondary}0b` : "#ffffff",
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                "&:hover": {
                  transform: "translateX(-4px)",
                  borderColor: theme.secondary
                }
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: theme.gradient,
                    boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
                  }}
                />
                <Typography variant="subtitle2" fontWeight={themeIndex === i ? 900 : 700} color={themeIndex === i ? "text.primary" : "text.secondary"}>
                  {theme.name}
                </Typography>
              </Stack>
              {themeIndex === i && <Chip label="Active" size="small" sx={{ height: 20, fontSize: "0.65rem", fontWeight: 800, backgroundColor: theme.secondary, color: "#ffffff" }} />}
            </Paper>
          ))}
        </Stack>
      </Drawer>

      {/* ─── FLIPKART STYLE: TOP ROUND CATEGORY STRIP ─── */}
      <Box sx={{ backgroundColor: "#ffffff", py: 2, borderBottom: "1px solid #e2e8f0", mb: 3 }}>
        <Container maxWidth="lg">
          <Stack direction="row" spacing={4} justifyContent="space-around" sx={{ overflowX: "auto", py: 1 }}>
            {[
              { label: "Mobiles", icon: PhoneAndroid, link: "/products" },
              { label: "Laptops", icon: Laptop, link: "/products" },
              { label: "Audio", icon: Headset, link: "/products" },
              { label: "Smart Tech", icon: Watch, link: "/products" },
              { label: "Gaming", icon: SportsEsports, link: "/products" },
              { label: "Components", icon: Memory, link: "/products" },
              { label: "Accessories", icon: Cable, link: "/products" }
            ].map((catItem, idx) => {
              const IconComponent = catItem.icon;
              return (
                <Stack
                  key={idx}
                  component={Link}
                  to={catItem.link}
                  alignItems="center"
                  spacing={1}
                  sx={{
                    textDecoration: "none",
                    minWidth: 70,
                    cursor: "pointer",
                    "&:hover": {
                      "& .cat-icon-container": {
                        transform: "translateY(-4px)",
                        boxShadow: `0 4px 12px ${currentTheme.secondary}40`
                      },
                      "& .cat-label": {
                        color: currentTheme.secondary
                      }
                    }
                  }}
                >
                  <Box
                    className="cat-icon-container"
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      backgroundColor: `${currentTheme.secondary}15`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: currentTheme.primary,
                      transition: "all 0.2s ease"
                    }}
                  >
                    <IconComponent sx={{ fontSize: 24 }} />
                  </Box>
                  <Typography className="cat-label" variant="caption" fontWeight={700} color="text.secondary" sx={{ transition: "color 0.2s ease" }}>
                    {catItem.label}
                  </Typography>
                </Stack>
              );
            })}
          </Stack>
        </Container>
      </Box>

      {/* ─── AMAZON/FLIPKART STYLE: HERO CAROUSEL BANNER ─── */}
      <Container maxWidth="lg" sx={{ mb: 4 }}>
        <Paper
          elevation={0}
          sx={{
            height: { xs: 260, md: 360 },
            borderRadius: 4,
            overflow: "hidden",
            position: "relative",
            background: `linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 100%), url(${carouselBanners[activeSlide].image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            px: { xs: 4, md: 8 },
            transition: "all 0.5s ease"
          }}
        >
          {/* Controls */}
          <IconButton
            onClick={() => setActiveSlide(prev => (prev - 1 + carouselBanners.length) % carouselBanners.length)}
            sx={{ position: "absolute", left: 16, color: "#ffffff", backgroundColor: "rgba(0,0,0,0.3)", "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" } }}
          >
            <ArrowBackIos sx={{ ml: 0.5, fontSize: 20 }} />
          </IconButton>
          <IconButton
            onClick={() => setActiveSlide(prev => (prev + 1) % carouselBanners.length)}
            sx={{ position: "absolute", right: 16, color: "#ffffff", backgroundColor: "rgba(0,0,0,0.3)", "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" } }}
          >
            <ArrowForwardIos sx={{ fontSize: 20 }} />
          </IconButton>

          <Box sx={{ maxWidth: 500, zIndex: 2 }}>
            <Chip
              label={carouselBanners[activeSlide].badge}
              size="small"
              sx={{
                mb: 2,
                backgroundColor: currentTheme.secondary,
                color: "#ffffff",
                fontWeight: 900,
                fontSize: "0.75rem"
              }}
            />
            <Typography variant="h3" fontWeight={950} sx={{ mb: 1.5, fontSize: { xs: "1.8rem", md: "3rem" }, lineHeight: 1.1 }}>
              {carouselBanners[activeSlide].title}
            </Typography>
            <Typography variant="body1" sx={{ mb: 3.5, opacity: 0.9, fontSize: { xs: "0.85rem", md: "1rem" } }}>
              {carouselBanners[activeSlide].subtitle}
            </Typography>
            <Button
              onClick={() => navigate(carouselBanners[activeSlide].link)}
              variant="contained"
              sx={{
                backgroundColor: currentTheme.secondary,
                color: "#ffffff",
                fontWeight: 800,
                borderRadius: 2.5,
                px: 3.5,
                py: 1.2,
                "&:hover": {
                  backgroundColor: currentTheme.primary
                }
              }}
            >
              Shop Deals
            </Button>
          </Box>
        </Paper>
      </Container>

      {/* ─── AMAZON STYLE: 4-IN-1 DASHBOARD GRIDS ─── */}
      <Container maxWidth="lg" sx={{ mb: 5 }}>
        <Grid container spacing={3}>
          {/* Card 1 */}
          <Grid item xs={12} sm={6} md={4}>
            <Paper sx={{ p: 2.5, borderRadius: 4, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <Typography variant="h6" fontWeight={850} color={currentTheme.primary} sx={{ mb: 2 }}>
                Best Sellers in Wearables
              </Typography>
              <Grid container spacing={1.5}>
                {[
                  { name: "Smart Watch", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=150" },
                  { name: "Fitness Band", image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=150" },
                  { name: "Wireless Buds", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=150" },
                  { name: "VR Headset", image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=150" }
                ].map((item, i) => (
                  <Grid item xs={6} key={i} component={Link} to="/products" style={{ textDecoration: "none", color: "inherit" }}>
                    <Box sx={{ p: 1, backgroundColor: "#f8fafc", borderRadius: 2, textAlign: "center" }}>
                      <Box component="img" src={item.image} alt={item.name} sx={{ width: "100%", height: 75, objectFit: "cover", borderRadius: 1.5, mb: 0.5 }} />
                      <Typography variant="caption" fontWeight={700} sx={{ display: "block" }}>{item.name}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
              <Button component={Link} to="/products" sx={{ mt: 2, textTransform: "none", fontWeight: 700, alignSelf: "flex-start", color: currentTheme.secondary }}>
                Explore More
              </Button>
            </Paper>
          </Grid>

          {/* Card 2 */}
          <Grid item xs={12} sm={6} md={4}>
            <Paper sx={{ p: 2.5, borderRadius: 4, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <Typography variant="h6" fontWeight={850} color={currentTheme.primary} sx={{ mb: 2 }}>
                Gaming Core Essentials
              </Typography>
              <Grid container spacing={1.5}>
                {[
                  { name: "Pro Gaming Mice", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=150" },
                  { name: "Mech Keyboard", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=150" },
                  { name: "Headset Hub", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=150" },
                  { name: "Controller Set", image: "https://images.unsplash.com/photo-1600861195091-690c92f1d2cc?w=150" }
                ].map((item, i) => (
                  <Grid item xs={6} key={i} component={Link} to="/products" style={{ textDecoration: "none", color: "inherit" }}>
                    <Box sx={{ p: 1, backgroundColor: "#f8fafc", borderRadius: 2, textAlign: "center" }}>
                      <Box component="img" src={item.image} alt={item.name} sx={{ width: "100%", height: 75, objectFit: "cover", borderRadius: 1.5, mb: 0.5 }} />
                      <Typography variant="caption" fontWeight={700} sx={{ display: "block" }}>{item.name}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
              <Button component={Link} to="/products" sx={{ mt: 2, textTransform: "none", fontWeight: 700, alignSelf: "flex-start", color: currentTheme.secondary }}>
                See All Gaming
              </Button>
            </Paper>
          </Grid>

          {/* Card 3 */}
          <Grid item xs={12} sm={6} md={4}>
            <Paper sx={{ p: 2.5, borderRadius: 4, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <Typography variant="h6" fontWeight={850} color={currentTheme.primary} sx={{ mb: 2 }}>
                Exclusive Flash Offers
              </Typography>
              <Box sx={{ p: 2, backgroundColor: `${currentTheme.secondary}10`, borderRadius: 3, border: `1px dashed ${currentTheme.secondary}`, textAlign: "center", mb: 2 }}>
                <Typography variant="h5" fontWeight={900} color={currentTheme.primary}>
                  FLASHSALE30
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 1 }}>
                  Get extra 30% off on all headphones.
                </Typography>
                <Chip label="Copied" size="small" color="success" sx={{ height: 20, fontSize: "0.65rem", fontWeight: 800 }} />
              </Box>
              <Box component="img" src="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400" alt="Flash Promo" sx={{ width: "100%", height: 110, objectFit: "cover", borderRadius: 2 }} />
              <Button component={Link} to="/products" sx={{ mt: 2, textTransform: "none", fontWeight: 700, alignSelf: "flex-start", color: currentTheme.secondary }}>
                Redeem Voucher
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* ─── FLIPKART STYLE: DYNAMIC DEALS OF THE DAY STRIP ─── */}
      <Container maxWidth="lg" sx={{ mb: 5 }}>
        <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: "1px solid #e2e8f0" }}>
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} sx={{ mb: 3 }} spacing={2}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Bolt sx={{ color: currentTheme.secondary, fontSize: 32 }} />
              <Typography variant="h5" fontWeight={900} color={currentTheme.primary}>
                Deals of the Day
              </Typography>
              {/* Countdown Ticker */}
              <Box sx={{ display: "flex", gap: 0.5, backgroundColor: "#fee2e2", px: 1.5, py: 0.5, borderRadius: 2 }}>
                <Typography variant="caption" fontWeight={850} color="#ef4444">
                  {String(timeLeft.hours).padStart(2, "0")}h {String(timeLeft.minutes).padStart(2, "0")}m {String(timeLeft.seconds).padStart(2, "0")}s
                </Typography>
              </Box>
            </Stack>
            <Button component={Link} to="/products" variant="contained" sx={{ backgroundColor: currentTheme.secondary, color: "#ffffff", fontWeight: 700, borderRadius: 2 }}>
              View All
            </Button>
          </Stack>

          {loading ? (
            <Grid container spacing={3}>
              {[1, 2, 3, 4].map(i => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <Skeleton variant="rectangular" height={150} sx={{ borderRadius: 2 }} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Grid container spacing={2.5}>
              {featuredProducts.slice(0, 4).map((prod) => {
                const isWishlisted = wishlist.some((w) => (w._id || w.id) === prod._id);
                return (
                  <Grid item xs={12} sm={6} md={3} key={prod._id}>
                    <ProductCard
                      product={prod}
                      isWishlisted={isWishlisted}
                      onToggleWishlist={onToggleWishlist}
                      onAddToCart={onAddToCart}
                    />
                  </Grid>
                );
              })}
            </Grid>
          )}
        </Paper>
      </Container>

      {/* ─── DYNAMIC INTERACTIVE GADGET FINDER QUIZ ─── */}
      <Container maxWidth="lg" sx={{ mb: 5 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 5,
            border: "1px solid #e2e8f0",
            backgroundColor: "#ffffff",
            boxShadow: "0 10px 30px rgba(0,0,0,0.02)"
          }}
        >
          <Grid container spacing={4}>
            <Grid item xs={12} md={5}>
              <Typography variant="overline" sx={{ color: currentTheme.primary, fontWeight: 800, letterSpacing: 2 }}>
                INTERACTIVE MATCHMAKER
              </Typography>
              <Typography variant="h4" fontWeight={900} color={currentTheme.primary} sx={{ mb: 2, lineHeight: 1.1 }}>
                Find Your Perfect Gadget ⚡
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                Filter devices matched specifically for your work profile, gaming hobbies, and budget thresholds.
              </Typography>

              {/* Step 1: Use Case */}
              <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5 }}>
                1. Select primary purpose:
              </Typography>
              <Grid container spacing={1.5} sx={{ mb: 3 }}>
                {[
                  { value: "gaming", label: "Gaming & VR", icon: SportsEsports },
                  { value: "work", label: "Productivity", icon: Work },
                  { value: "travel", label: "Travel & Audio", icon: TravelExplore },
                  { value: "fitness", label: "Fitness Gear", icon: FitnessCenter }
                ].map(item => {
                  const IconComp = item.icon;
                  const isSelected = quizUse === item.value;
                  return (
                    <Grid item xs={6} key={item.value}>
                      <Button
                        variant={isSelected ? "contained" : "outlined"}
                        onClick={() => setQuizUse(item.value)}
                        startIcon={<IconComp />}
                        fullWidth
                        sx={{
                          textTransform: "none",
                          borderRadius: 3,
                          fontWeight: 700,
                          py: 1.2,
                          backgroundColor: isSelected ? currentTheme.primary : "transparent",
                          color: isSelected ? "#ffffff" : currentTheme.primary,
                          borderColor: currentTheme.primary,
                          "&:hover": {
                            borderColor: currentTheme.primary,
                            backgroundColor: isSelected ? currentTheme.primary : `${currentTheme.primary}10`,
                          }
                        }}
                      >
                        {item.label}
                      </Button>
                    </Grid>
                  );
                })}
              </Grid>

              {/* Step 2: Budget */}
              <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5 }}>
                2. Select maximum budget:
              </Typography>
              <Box sx={{ px: 2, mb: 4 }}>
                <Slider
                  value={quizBudget}
                  onChange={(e, val) => setQuizBudget(val)}
                  min={500}
                  max={250000}
                  step={5000}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(v) => `₹${v.toLocaleString("en-IN")}`}
                  sx={{
                    color: currentTheme.secondary,
                    "& .MuiSlider-thumb": {
                      border: `2px solid ${currentTheme.primary}`
                    }
                  }}
                />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="caption" color="text.secondary">₹500</Typography>
                  <Typography variant="body2" fontWeight={855} color={currentTheme.primary}>
                    ₹{quizBudget.toLocaleString("en-IN")}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">₹2,50,000+</Typography>
                </Stack>
              </Box>

              <Button
                variant="contained"
                onClick={handleFindGadget}
                disabled={!quizUse}
                fullWidth
                size="large"
                sx={{
                  borderRadius: 3.5,
                  py: 1.6,
                  fontWeight: 800,
                  backgroundColor: currentTheme.primary,
                  boxShadow: quizUse ? `0 4px 15px ${currentTheme.primary}40` : "none",
                  "&:hover": {
                    backgroundColor: `${currentTheme.primary}dd`
                  }
                }}
              >
                Match My Gadget
              </Button>
            </Grid>

            {/* Quiz Recommendation Display */}
            <Grid item xs={12} md={7} sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {quizResult ? (
                <Box>
                  <Typography variant="subtitle1" fontWeight={800} sx={{ mb: 2.5, display: "flex", alignItems: "center", gap: 1 }}>
                    <DoneAll sx={{ color: currentTheme.secondary }} /> Recommended Matches:
                  </Typography>
                  <Grid container spacing={2}>
                    {quizResult.map((prod) => {
                      const isWishlisted = wishlist.some((w) => (w._id || w.id) === prod._id);
                      return (
                        <Grid item xs={12} sm={6} key={prod._id}>
                          <ProductCard
                            product={prod}
                            isWishlisted={isWishlisted}
                            onToggleWishlist={onToggleWishlist}
                            onAddToCart={onAddToCart}
                          />
                        </Grid>
                      );
                    })}
                  </Grid>
                </Box>
              ) : (
                <Box sx={{ textAlign: "center", p: 6, border: `2px dashed ${currentTheme.secondary}40`, borderRadius: 4 }}>
                  <Devices sx={{ fontSize: 56, color: currentTheme.secondary, opacity: 0.35, mb: 2 }} />
                  <Typography variant="subtitle2" color="text.secondary">
                    Your matched items will render here in real-time. Pick a filter and see results.
                  </Typography>
                </Box>
              )}
            </Grid>
          </Grid>
        </Paper>
      </Container>

      {/* ─── AMAZON STYLE: TOP BRANDS ROW SHOWCASE ─── */}
      <Container maxWidth="lg" sx={{ mb: 5 }}>
        <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: "1px solid #e2e8f0", backgroundColor: "#ffffff" }}>
          <Typography variant="subtitle2" fontWeight={850} color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: 1.5, mb: 2.5, textAlign: "center" }}>
            Authorized Store Brand partners
          </Typography>
          <Stack direction="row" spacing={4} justifyContent="space-around" alignItems="center" flexWrap="wrap" useFlexGap sx={{ gap: 2 }}>
            {brandLogos.map((brand, i) => (
              <Box key={i} sx={{ px: 2, py: 1, backgroundColor: "#f8fafc", borderRadius: 2, minWidth: 100, textAlign: "center", border: "1px solid rgba(0,0,0,0.04)" }}>
                <Typography variant="h6" fontWeight={900} color="text.secondary" sx={{ fontStyle: "italic", letterSpacing: 1.2 }}>
                  {brand.logo}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Paper>
      </Container>

      {/* ─── 5. FEATURED PRODUCTS GRID ─── */}
      <Container maxWidth="lg" sx={{ mb: 5 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: 3 }}>
          <Box>
            <Typography variant="overline" sx={{ color: currentTheme.primary, fontWeight: 700, letterSpacing: 2 }}>
              TRENDING NOW
            </Typography>
            <Typography variant="h5" fontWeight={900} color={currentTheme.primary} sx={{ lineHeight: 1.2 }}>
              Best Selling Tech
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/products"
            endIcon={<ArrowForward />}
            sx={{ fontWeight: 700, textTransform: "none", color: currentTheme.primary }}
          >
            Explore All
          </Button>
        </Stack>

        {loading ? (
          <Grid container spacing={3}>
            {[1, 2, 3, 4].map(i => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <Paper sx={{ p: 2 }}>
                  <Skeleton variant="rectangular" height={150} sx={{ mb: 2, borderRadius: 2 }} />
                  <Skeleton width="60%" />
                  <Skeleton width="40%" />
                </Paper>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Grid container spacing={3}>
            {featuredProducts.map((prod) => {
              const isWishlisted = wishlist.some((w) => (w._id || w.id) === prod._id);
              return (
                <Grid item xs={12} sm={6} md={4} lg={3} key={prod._id}>
                  <ProductCard
                    product={prod}
                    isWishlisted={isWishlisted}
                    onToggleWishlist={onToggleWishlist}
                    onAddToCart={onAddToCart}
                  />
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>

      {/* ─── 6. TRUST BADGES ─── */}
      <Container maxWidth="lg" sx={{ mb: 5 }}>
        <Box
          sx={{
            backgroundColor: "#ffffff",
            borderRadius: "20px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px rgba(0,0,0,0.03)",
            p: { xs: 3, md: 4 },
          }}
        >
          <Grid container spacing={3}>
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        p: 1.5,
                        backgroundColor: `${badge.color}15`,
                        border: `1px solid ${badge.color}30`,
                        borderRadius: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: 52,
                        minHeight: 52,
                        transition: "transform 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.1)",
                        }
                      }}
                    >
                      <Icon sx={{ fontSize: 26, color: badge.color }} />
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={850} color={currentTheme.primary}>
                        {badge.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {badge.desc}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>

      {/* ─── 7. TESTIMONIALS SECTION ─── */}
      <Box sx={{ py: 4, mb: 4 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="overline" sx={{ color: currentTheme.primary, fontWeight: 800, letterSpacing: 2 }}>
              TESTIMONIALS
            </Typography>
            <Typography variant="h5" fontWeight={900} color={currentTheme.primary}>
              Loved by Tech Enthusiasts
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {testimonials.map((test, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 4,
                    border: "1px solid rgba(0,0,0,0.06)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                  }}
                >
                  <CardContent sx={{ p: 1 }}>
                    <FormatQuote sx={{ color: `${currentTheme.secondary}aa`, fontSize: 36, mb: 1 }} />
                    <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic", mb: 3, lineHeight: 1.6 }}>
                      "{test.text}"
                    </Typography>
                  </CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ px: 1 }}>
                    <Avatar src={test.avatar} sx={{ width: 44, height: 44 }} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight={850}>
                        {test.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {test.role}
                      </Typography>
                    </Box>
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ─── 8. NEWSLETTER SUBSCRIPTION ─── */}
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 5 },
            borderRadius: 5,
            background: `linear-gradient(135deg, ${currentTheme.primary} 0%, #0f172a 100%)`,
            color: "#ffffff",
            position: "relative",
            overflow: "hidden",
            boxShadow: `0 12px 36px ${currentTheme.primary}25`,
            textAlign: "center"
          }}
        >
          <Box sx={{ position: "relative", zIndex: 2, maxWidth: 600, mx: "auto" }}>
            <Typography variant="overline" sx={{ color: currentTheme.secondary, fontWeight: 800, letterSpacing: 2 }}>
              NEWSLETTER
            </Typography>
            <Typography variant="h4" fontWeight={950} sx={{ mb: 2, fontSize: { xs: "1.8rem", md: "2.4rem" } }}>
              Stay Ahead of the Tech Curve
            </Typography>
            <Typography variant="body2" sx={{ color: currentTheme.text, mb: 4, opacity: 0.9 }}>
              Get curated reviews, exclusive coupon codes, and custom match recommendations.
            </Typography>

            {newsletterSubscribed ? (
              <Box sx={{ py: 2 }}>
                <Chip icon={<DoneAll sx={{ color: "#ffffff !important" }} />} label="Successfully Subscribed!" color="success" sx={{ fontSize: "1rem", py: 2.5, px: 1.5, fontWeight: 700 }} />
              </Box>
            ) : (
              <Box component="form" onSubmit={handleSubscribe} sx={{ display: "flex", justifyContent: "center" }}>
                <TextField
                  placeholder="Enter email address"
                  variant="outlined"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                  type="email"
                  sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    borderRadius: "12px",
                    maxWidth: 400,
                    width: "100%",
                    mr: 2,
                    "& .MuiOutlinedInput-root": {
                      color: "#ffffff",
                      "& fieldset": {
                        borderColor: "rgba(255, 255, 255, 0.2)",
                        borderRadius: "12px"
                      },
                      "&:hover fieldset": {
                        borderColor: currentTheme.secondary
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: currentTheme.secondary
                      }
                    }
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton type="submit" sx={{ color: currentTheme.secondary }}>
                          <Send />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Box>
            )}
          </Box>
        </Paper>
      </Container>

    </Box>
  );
};

const PaletteIconWrapper = ({ color }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill={color}>
      <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.25 0 2.25-1 2.25-2.25 0-.53-.21-1.01-.55-1.37-.09-.08-.18-.23-.18-.38 0-.28.22-.5.5-.5h1.73c5.1 0 9.25-4.15 9.25-9.25C22 5.61 17.51 2 12 2zm-6 11c-.83 0-1.5-.67-1.5-1.5S5.17 10 6 10s1.5.67 1.5 1.5S6.83 13 6 13zm3-4c-.83 0-1.5-.67-1.5-1.5S8.17 6 9 6s1.5.67 1.5 1.5S9.83 9 9 9zm6 0c-.83 0-1.5-.67-1.5-1.5S14.17 6 15 6s1.5.67 1.5 1.5S15.83 9 15 9zm3 4c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    </svg>
  );
};

export default Home;
