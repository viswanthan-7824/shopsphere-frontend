import React, { useState } from "react";
import { Container, Paper, Typography, Box, Grid, TextField, Button, Stack, Alert, Snackbar } from "@mui/material";
import { Email, Phone, LocationOn, Send, LinkedIn } from "@mui/icons-material";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) {
      return;
    }

    setSnackbarMsg("Your message has been sent successfully! Our team will contact you shortly.");
    setSnackbarOpen(true);

    // Reset fields
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const supportDetails = [
    { icon: Email, title: "Email Support", desc: "viswanthan7824@gmail.com", note: "Response within 24 hours" },
    { icon: Phone, title: "Call Center", desc: "+91 82201 *****", note: "Mon - Sat: 9 AM - 6 PM" },
    { icon: LocationOn, title: "Headquarters", desc: "Ramanathapuram, Tamil Nadu", note: "Saved Address" },
    { icon: LinkedIn, title: "LinkedIn Profile", desc: "viswanthan-t-8ab85940a", note: "Connect with me", href: "https://linkedin.com/in/viswanthan-t-8ab85940a" },
  ];

  return (
    <Box sx={{ backgroundColor: "#F5F7FA", minHeight: "85vh", py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={900} sx={{ mb: 1, textAlign: "center" }} color="text.primary">
          Contact Us
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 6, textAlign: "center" }}>
          Got questions or feedback? Drop us a message, and our customer team will get back to you.
        </Typography>

        <Grid container spacing={4}>
          {/* Left side support details */}
          <Grid item xs={12} md={5}>
            <Stack spacing={3}>
              {supportDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <Paper
                    key={index}
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      border: "1px solid rgba(0,0,0,0.06)",
                      display: "flex",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: "50%",
                        backgroundColor: "#E3F2FD",
                        color: "primary.main",
                        height: 50,
                        width: 50,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon />
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
                        {detail.title}
                      </Typography>
                      <Typography 
                        variant="body1" 
                        fontWeight={700} 
                        sx={{ mt: 0.5 }}
                        {...(detail.href ? { component: "a", href: detail.href, target: "_blank", rel: "noopener noreferrer", style: { color: "#1E3A8A", textDecoration: "none", display: "block" } } : {})}
                      >
                        {detail.desc}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {detail.note}
                      </Typography>
                    </Box>
                  </Paper>
                );
              })}
            </Stack>
          </Grid>

          {/* Right side Form inputs */}
          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: "1px solid rgba(0,0,0,0.06)" }}>
              <Typography variant="h5" fontWeight={800} sx={{ mb: 3 }} color="text.primary">
                Send a Message
              </Typography>
              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Message"
                      multiline
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      size="large"
                      startIcon={<Send />}
                      sx={{ py: 1.5, px: 4, fontWeight: 700, borderRadius: 2 }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" sx={{ width: "100%", borderRadius: 2 }}>
          {snackbarMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
