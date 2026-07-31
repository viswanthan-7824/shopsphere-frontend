import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const EmptyState = ({
  icon: Icon,
  title,
  description,
  buttonText = "Browse Products",
  buttonLink = "/products",
  onClick,
}) => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(buttonLink);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: 8,
        px: 3,
        textAlign: "center",
        backgroundColor: "#ffffff",
        borderRadius: 4,
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
      }}
    >
      {Icon && (
        <Icon
          sx={{
            fontSize: 80,
            color: "primary.light",
            mb: 2,
            opacity: 0.8,
          }}
        />
      )}
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ maxWidth: 400, mb: 4 }}
      >
        {description}
      </Typography>
      {buttonText && (
        <Button
          variant="contained"
          color="primary"
          onClick={handleButtonClick}
          sx={{
            px: 4,
            py: 1.2,
            fontWeight: 600,
            textTransform: "none",
            borderRadius: 2,
          }}
        >
          {buttonText}
        </Button>
      )}
    </Box>
  );
};

export default EmptyState;
