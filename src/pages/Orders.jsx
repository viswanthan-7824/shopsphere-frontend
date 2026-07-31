import React, { useState, useEffect } from "react";
import { Container, Typography, Box, Stack, CircularProgress } from "@mui/material";
import { ListAltOutlined } from "@mui/icons-material";
import { getUserOrders } from "../utils/orders";
import OrderCard from "../components/OrderCard";
import EmptyState from "../components/EmptyState";

const Orders = ({ currentUser }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true);
      try {
        const res = await getUserOrders();
        setOrders(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, [currentUser]);

  const hasOrders = orders.length > 0;

  return (
    <Box sx={{ backgroundColor: "#f8fafc", minHeight: "85vh", py: 5 }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight={900} sx={{ mb: 4 }} color="primary.main">
          My Orders
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress color="primary" />
          </Box>
        ) : hasOrders ? (
          <Stack spacing={3}>
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </Stack>
        ) : (
          <EmptyState
            icon={ListAltOutlined}
            title="No Orders Placed Yet"
            description="You haven't placed any orders yet. Discover our premium catalog and order your first smart gadget today!"
            buttonText="Browse Catalog"
            buttonLink="/products"
          />
        )}
      </Container>
    </Box>
  );
};

export default Orders;
