import React, { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Grid,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  IconButton,
  Stack,
  Breadcrumbs,
  Link,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Receipt as ReceiptIcon,
  Home as HomeIcon,
  ShoppingCart as CartIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

import { useAppDispatch, useAppSelector } from 'hooks/useStore';
import { shallowEqual } from 'react-redux';
import OrderDetails from './Details';
import { updateOrder } from 'store/slices/orderSlice';
import { listAllOrderById } from 'store/slices/orderByIdSlice';
import Tracking from './Tracking';
import OrderProgress from './OrderProgress';

type Props = {}

const viewDetails = (props: Props) => {
  const [openStatusDialog, setOpenStatusDialog] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [statusDescription, setStatusDescription] = useState('');
  const dispatch = useAppDispatch();

  const [ordersListById, listOrderByIdLoading] = useAppSelector(
    (state) => [
      state.ordersByIdReducers.ordersListById,
      state.ordersByIdReducers.listOrderByIdLoading
    ],
    shallowEqual
  );

  const order = ordersListById?.order ?? null;
  const orderItems = ordersListById?.items ?? [];
  const orderTracking = ordersListById?.tracking ?? [];

  const getStatusColor = (status: string) => {
    const colors: Record<string, any> = {
      pending: 'warning',
      confirmed: 'info',
      processing: 'primary',
      shipped: 'secondary',
      delivered: 'success',
      cancelled: 'error',
    };
    return colors[status] || 'default';
  };

  const handleUpdateStatus = async () => {
    if (!selectedStatus) return;

    const description = statusDescription || `Order moved to ${selectedStatus}`;

    try {
      await dispatch(updateOrder({
        id: order.id,
        status: selectedStatus,
        description,
        updated_by: order.user_id
      }));

      await dispatch(listAllOrderById(order.id));

      setOpenStatusDialog(false);
      setSelectedStatus('');
      setStatusDescription('');
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  const getStepIndexByStatus = (status: string) => {
    switch (status) {
      case 'pending':
        return 0;
      case 'confirmed':
        return 1;
      case 'processing':
        return 2;
      case 'shipped':
        return 3;
      case 'delivered':
        return 4;
      default:
        return 0;
    }
  };

  const activeStep = getStepIndexByStatus(order?.status || 'pending');

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} >
          <Breadcrumbs sx={{ mb: 3 }} aria-label="breadcrumb">
            <Link
              underline="hover"
              sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', cursor: 'pointer' }}
            >
              <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              Dashboard
            </Link>
            <Link
              underline="hover"
              sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', cursor: 'pointer' }}
            >
              <CartIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              Orders
            </Link>
            <Typography
              sx={{ display: 'flex', alignItems: 'center', color: 'text.primary' }}
            >
              {order?.order_number}
            </Typography>
          </Breadcrumbs>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 3,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              bgcolor: 'white',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <Box sx={{ position: 'absolute', top: 0, right: 0, width: 300, height: 300, opacity: 0.05 }}>
              <ReceiptIcon sx={{ width: '100%', height: '100%' }} />
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                  <IconButton
                    onClick={() => window.history.back()}
                    sx={{
                      bgcolor: '#f3f4f6',
                      '&:hover': { bgcolor: '#e5e7eb' }
                    }}
                  >
                    <ArrowBackIcon />
                  </IconButton>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                      Order {order?.order_number}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Chip
                        size="medium"
                        label={order.status}
                        color={getStatusColor(order.status)}
                        sx={{
                          fontWeight: 600,
                          textTransform: "uppercase",
                          borderRadius: 1.5,
                          px: 1,
                          '& .MuiChip-icon': { fontSize: 18 }
                        }}
                      />
                      <Typography variant="body2" color="textSecondary">
                        <ScheduleIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'text-bottom' }} />
                        Last updated: {new Date(order.updated_at).toLocaleString()}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </Grid>
              <Grid item xs={12} md={4}>
                <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ height: '100%', alignItems: 'center' }}>
                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={() => setOpenStatusDialog(true)}
                    sx={{
                      borderRadius: 2,
                      px: 3,
                      py: 1.5,
                      ml: 1,
                      boxShadow: 'none',
                      '&:hover': { boxShadow: 'none' }
                    }}
                  >
                    Update Status
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <OrderProgress order={order} activeStep={activeStep} />
        </Grid>
        <Grid item xs={12}>
          <OrderDetails order={order} orderItems={orderItems} orderTracking={orderTracking} activeStep={activeStep} />
        </Grid>
        <Grid item xs={12}>
          <Tracking orderTracking={orderTracking} activeStep={activeStep} />
        </Grid>
      </Grid>

      <Dialog
        open={openStatusDialog}
        onClose={() => setOpenStatusDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: 'hidden'
          }
        }}
      >
        <DialogTitle sx={{
          bgcolor: '#f9fafb',
          borderBottom: '1px solid',
          borderColor: 'divider',
          py: 2
        }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Update Order Status
          </Typography>
          {/* <Typography variant="caption" color="textSecondary">
                  Current status: <Chip
                    size="small"
                    label={orderData.status}
                    color={getStatusColor(orderData.status)}
                    sx={{ ml: 1, borderRadius: 1 }}
                  />
                </Typography> */}
        </DialogTitle>
        <DialogContent sx={{ py: 3 }}>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>New Status</InputLabel>
              <Select
                value={selectedStatus}
                label="New Status"
                onChange={(e) => setSelectedStatus(e.target.value)}
                sx={{ borderRadius: 2 }}
              >
                {[
                  "pending",
                  "confirmed",
                  "processing",
                  "shipped",
                  "delivered",
                  "cancelled",
                ].map((status, index) => {
                  const currentStatus = order?.status;
                  let disabled = false;

                  // Disable all if current status is cancelled
                  if (currentStatus === "cancelled") {
                    disabled = true;
                  } else {
                    // Disable statuses that are already passed
                    if (index <= activeStep && status !== "cancelled") {
                      disabled = true;
                    }

                    // Cancelled can only be selected if current is pending
                    if (status === "cancelled" && currentStatus !== "pending") {
                      disabled = true;
                    }
                  }

                  return (
                    <MenuItem key={status} value={status} disabled={disabled}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#fffbeb', p: 2, borderRadius: 2 }}>
              <WarningIcon sx={{ color: '#f59e0b', fontSize: 20 }} />
              <Typography variant="caption" color="textSecondary">
                This action will notify the customer about the status update and add a new entry to the tracking history.
              </Typography>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid', borderColor: 'divider', bgcolor: '#f9fafb' }}>
          <Button
            onClick={() => setOpenStatusDialog(false)}
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleUpdateStatus}
            sx={{ borderRadius: 2, px: 4 }}
          >
            Update Status
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default viewDetails;