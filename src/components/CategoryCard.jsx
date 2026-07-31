import React from "react";
import { Card, CardContent, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  PhoneIphone,
  Laptop,
  TabletMac,
  Watch,
  Headphones,
  Earbuds,
  CameraAlt,
  SportsEsports,
  Cable,
  Home,
  ArrowForward,
} from "@mui/icons-material";

const iconMap = {
  Smartphones: PhoneIphone,
  Laptops: Laptop,
  Tablets: TabletMac,
  "Smart Watches": Watch,
  Headphones: Headphones,
  Earbuds: Earbuds,
  Cameras: CameraAlt,
  Gaming: SportsEsports,
  Accessories: Cable,
  "Smart Home": Home,
};

const categoryColors = {
  Smartphones:   { icon: "#2979FF", glow: "rgba(41,121,255,0.2)"  },
  Laptops:       { icon: "#00D4FF", glow: "rgba(0,212,255,0.2)"   },
  Tablets:       { icon: "#7C4DFF", glow: "rgba(124,77,255,0.2)"  },
  "Smart Watches":{ icon: "#FF6D00", glow: "rgba(255,109,0,0.2)"  },
  Headphones:    { icon: "#00E676", glow: "rgba(0,230,118,0.2)"   },
  Earbuds:       { icon: "#FF4081", glow: "rgba(255,64,129,0.2)"  },
  Cameras:       { icon: "#FFD600", glow: "rgba(255,214,0,0.2)"   },
  Gaming:        { icon: "#F50057", glow: "rgba(245,0,87,0.2)"    },
  Accessories:   { icon: "#00BCD4", glow: "rgba(0,188,212,0.2)"   },
  "Smart Home":  { icon: "#69F0AE", glow: "rgba(105,240,174,0.2)" },
};

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();
  const IconComponent = iconMap[category] || PhoneIphone;
  const colors = categoryColors[category] || { icon: "#2979FF", glow: "rgba(41,121,255,0.2)" };

  const handleClick = () => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        background: "linear-gradient(145deg, #0A1628 0%, #071020 100%)",
        border: "1px solid rgba(41,121,255,0.12)",
        borderRadius: "18px",
        transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 0%, ${colors.glow} 0%, transparent 70%)`,
          opacity: 0,
          transition: "opacity 0.35s ease",
        },
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: `0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px ${colors.icon}44`,
          borderColor: `${colors.icon}55`,
          "&::before": {
            opacity: 1,
          },
          "& .cat-icon-box": {
            transform: "scale(1.12) rotate(-5deg)",
            boxShadow: `0 8px 24px ${colors.glow}`,
          },
          "& .cat-btn": {
            backgroundColor: colors.icon,
            color: "#fff",
            borderColor: colors.icon,
          },
        },
      }}
    >
      <CardContent sx={{ textAlign: "center", pt: 3.5, pb: 2, flexGrow: 1, width: "100%" }}>
        <Box
          className="cat-icon-box"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: "18px",
            background: `linear-gradient(135deg, ${colors.glow} 0%, rgba(10,22,40,0.5) 100%)`,
            border: `1px solid ${colors.icon}33`,
            color: colors.icon,
            mb: 2,
            transition: "all 0.35s ease",
          }}
        >
          <IconComponent sx={{ fontSize: 30 }} />
        </Box>
        <Typography
          variant="subtitle2"
          fontWeight={800}
          sx={{
            color: "#C8DEFF",
            minHeight: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.82rem",
            letterSpacing: 0.3,
          }}
        >
          {category}
        </Typography>
      </CardContent>
      <Box sx={{ p: 2, pt: 0, textAlign: "center", width: "100%" }}>
        <Button
          className="cat-btn"
          fullWidth
          variant="outlined"
          endIcon={<ArrowForward sx={{ fontSize: 14 }} />}
          sx={{
            textTransform: "none",
            borderRadius: "10px",
            fontWeight: 700,
            fontSize: "0.78rem",
            py: 0.8,
            borderColor: "rgba(41,121,255,0.25)",
            color: "#60AEFF",
            transition: "all 0.3s ease",
          }}
        >
          Explore
        </Button>
      </Box>
    </Card>
  );
};

export default CategoryCard;
