import React from "react";
import { Container, Typography, Box, Paper, Divider, Stack } from "@mui/material";
import { PrivacyTip } from "@mui/icons-material";

const Privacy = () => {
  return (
    <Box sx={{ backgroundColor: "#F5F7FA", minHeight: "85vh", py: 6 }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 5 },
            borderRadius: 4,
            border: "1px solid rgba(0,0,0,0.06)",
            backgroundColor: "#ffffff",
          }}
        >
          {/* Header */}
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <PrivacyTip color="primary" sx={{ fontSize: 36 }} />
            <Typography variant="h4" fontWeight={900}>
              Privacy Policy
            </Typography>
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Last updated: July 29, 2026
          </Typography>

          <Divider sx={{ mb: 4 }} />

          <Stack spacing={3.5}>
            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                1. Information Collection
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Gadget World is a frontend portfolio application. We do not gather, store, or transmit any personal identification info to external servers. Your name, email, mobile number, and password keys are kept entirely inside your own browser window.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                2. LocalStorage Usage
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                We utilize your browser's <code>LocalStorage</code> database engine to persist credentials, cart lists, wishlists, and orders. This data is kept persistently on your local computer disk until you clear your browser cookies and site cache data.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                3. Security
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Because this application runs entirely client-side, standard client security applies. We advise not entering real, sensitive passwords or credit card numbers in the forms, as passwords are saved as unencrypted cleartext strings in LocalStorage for demonstration purposes.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                4. Cookies
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                No tracking cookies, marketing beacons, or Google Analytics hooks are included in this application. Your online browsing behavior remains private.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default Privacy;
