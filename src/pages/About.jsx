import React from "react";
import { Container, Typography, Box, Grid, Paper } from "@mui/material";
import { TaskAlt, Speed, Lock, Favorite } from "@mui/icons-material";

const About = () => {
  const chooseItems = [
    { icon: Favorite, title: "Customer First", desc: "Our customer success managers are ready around the clock to support your buying decisions and queries." },
    { icon: TaskAlt, title: "Quality Products", desc: "Every smartphone, laptop, earbud, and gadget is vetted for authenticity and pristine working conditions." },
    { icon: Speed, title: "Fast Delivery", desc: "Simulated quick logistics, dispatching tech accessories in secure parcel boxes immediately upon confirmation." },
    { icon: Lock, title: "Secure Shopping", desc: "Your credentials, orders, and payment histories are kept safe in your browser's private local sandboxed space." },
  ];

  return (
    <Box sx={{ backgroundColor: "#F5F7FA", minHeight: "85vh", py: 6 }}>
      <Container maxWidth="lg">
        {/* Main Banner */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 4,
            border: "1px solid rgba(0,0,0,0.06)",
            backgroundColor: "#ffffff",
            mb: 5,
            background: "linear-gradient(135deg, #1976D2 0%, #0D47A1 100%)",
            color: "#ffffff",
          }}
        >
          <Typography variant="h3" fontWeight={900} gutterBottom>
            About Gadget World
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.95, fontWeight: 500, lineHeight: 1.6, maxWidth: 750 }}>
            Gadget World is a modern online destination for discovering the latest smartphones, laptops, audio devices, smart watches, gaming products, cameras, tablets, and technology accessories.
          </Typography>
        </Paper>

        <Grid container spacing={4} sx={{ mb: 6 }}>
          {/* Mission */}
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ p: 4, height: "100%", borderRadius: 4, border: "1px solid rgba(0,0,0,0.06)" }}>
              <Typography variant="h5" fontWeight={800} color="primary" gutterBottom>
                Our Mission
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                To curate and deliver cutting-edge technology directly to your doorstep. We strive to offer our consumers the widest collection of gadgets with unparalleled ease of service, competitive pricing structures, and consistent reliability.
              </Typography>
            </Paper>
          </Grid>

          {/* Vision */}
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ p: 4, height: "100%", borderRadius: 4, border: "1px solid rgba(0,0,0,0.06)" }}>
              <Typography variant="h5" fontWeight={800} color="primary" gutterBottom>
                Our Vision
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                To be the leading global e-commerce hub for tech enthusiasts and casual buyers alike. We envision a future where shopping for complex computers, gaming accessories, and smart home appliances is simple, educational, and secure.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Why Choose us section */}
        <Typography variant="h4" fontWeight={800} sx={{ mb: 4, textAlign: "center" }} color="text.primary">
          Why Choose Gadget World
        </Typography>
        <Grid container spacing={3}>
          {chooseItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: "100%",
                    borderRadius: 3,
                    border: "1px solid rgba(0,0,0,0.06)",
                    textAlign: "center",
                    transition: "transform 0.2s",
                    "&:hover": {
                      transform: "translateY(-3px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "inline-flex",
                      p: 1.5,
                      borderRadius: "50%",
                      backgroundColor: "#E3F2FD",
                      color: "primary.main",
                      mb: 2,
                    }}
                  >
                    <Icon sx={{ fontSize: 28 }} />
                  </Box>
                  <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {item.desc}
                  </Typography>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
