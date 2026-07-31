import React from "react";
import { Container, Typography, Box, Accordion, AccordionSummary, AccordionDetails, Paper } from "@mui/material";
import { ExpandMore, Help } from "@mui/icons-material";

const faqs = [
  {
    q: "How do I create a Gadget World account?",
    a: "Creating an account is simple! Go to the 'Signup' tab in the top navigation bar, enter your name, email address, mobile number, and set a password. After clicking register, you can immediately log in to access shopping features.",
  },
  {
    q: "How do I place an order?",
    a: "Once logged in, browse through our catalog on the Products page. Select the desired quantity and click 'Add to Cart' or 'Buy Now'. When you are ready, navigate to the Cart page and click 'Proceed to Checkout'. Supply your shipping coordinates, choose a simulated payment option, and submit your order.",
  },
  {
    q: "Do I need an account to purchase?",
    a: "Yes, you must be registered and logged in to check out, view order histories, add items to cart, or save items to your wishlist. This keeps your shopping data secure in local storage.",
  },
  {
    q: "What payment methods are available?",
    a: "We currently support simulation for three major payment configurations: Cash on Delivery (COD), Unified Payments Interface (UPI), and Credit/Debit Cards. Please note that no real transaction fees or charges will be levied, as this is a frontend project demonstration.",
  },
  {
    q: "Is Cash on Delivery available?",
    a: "Yes, Cash on Delivery is supported. You can select it in the payment method accordion during the checkout phase.",
  },
  {
    q: "How can I track my order?",
    a: "Navigate to 'My Orders' from the user profile dropdown. Select the order you wish to verify to open its detailed view, showing a progress stepper tracking status from 'Order Placed' to 'Delivered'.",
  },
  {
    q: "Can I cancel an order?",
    a: "Orders can be canceled if they are in 'Order Placed' or 'Processing' states. Please get in touch with customer support to raise a cancellation request.",
  },
  {
    q: "Can I return a product?",
    a: "Yes, we support a simulated 7-day hassle-free return window. If you wish to request a return, check the returns policy in your order details page or submit a contact request.",
  },
  {
    q: "How long does delivery take?",
    a: "Standard delivery ranges between 2 to 5 business days depending on geographical location. Simulated orders qualify for FREE shipping if the subtotal is above ₹20,000.",
  },
  {
    q: "How can I contact Gadget World?",
    a: "You can navigate to our Contact page to fill in a feedback form or email us directly at viswanthan7824@gmail.com. We also offer telephone lines for urgent queries.",
  },
];

const FAQ = () => {
  return (
    <Box sx={{ backgroundColor: "#F5F7FA", minHeight: "85vh", py: 6 }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Box
            sx={{
              display: "inline-flex",
              p: 1.5,
              borderRadius: "50%",
              backgroundColor: "#E3F2FD",
              color: "primary.main",
              mb: 1.5,
            }}
          >
            <Help sx={{ fontSize: 32 }} />
          </Box>
          <Typography variant="h4" fontWeight={900} color="text.primary" gutterBottom>
            Frequently Asked Questions
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Find answers to commonly asked questions about buying gadgets, delivery, and refunds.
          </Typography>
        </Box>

        <Paper elevation={0} sx={{ p: 2, borderRadius: 4, border: "1px solid rgba(0,0,0,0.06)", overflow: "hidden" }}>
          {faqs.map((faq, index) => (
            <Accordion
              key={index}
              sx={{
                boxShadow: "none",
                "&:not(:last-child)": { borderBottom: "1px solid rgba(0, 0, 0, 0.08)" },
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore color="primary" />}
                aria-controls={`faq-panel-${index}-content`}
                id={`faq-panel-${index}-header`}
                sx={{ py: 1 }}
              >
                <Typography variant="subtitle1" fontWeight={700}>
                  {index + 1}. {faq.q}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pb: 3, pt: 0 }}>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {faq.a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Paper>
      </Container>
    </Box>
  );
};

export default FAQ;
