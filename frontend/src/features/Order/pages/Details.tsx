import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Chip,
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  Avatar,
  Stack,
  Zoom,
  Slide,
  useTheme,
} from '@mui/material';
import {
  LocalShipping as ShippingIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Pending as PendingIcon,
  Receipt as ReceiptIcon,
  Email as EmailIcon,
  Person as PersonIcon,
  DateRange as DateIcon,
  AttachMoney as MoneyIcon,
  Inventory as InventoryIcon,
  Print as PrintIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Schedule as ScheduleIcon
} from '@mui/icons-material';


interface Props {
  activeStep?: any;
  order?: any;
  orderItems?: any;
  orderTracking?: any;
}
const OrderDetails = (props: Props) => {
  const theme = useTheme();

  const orderSummary = [
    { label: 'Subtotal', value: 234.50 },
    { label: 'Shipping', value: 15.00 },
    { label: 'Tax', value: 18.76 },
    { label: 'Discount', value: -10.00 },
  ];

  const total = orderSummary.reduce((sum, item) => sum + item.value, 0);

  const shippingMethodLabels: Record<string, string> = {
    city_courier: 'City Courier'
  };

  return (
    <Box sx={{ p: 0 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Slide direction="right" in={true} mountOnEnter unmountOnExit>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PersonIcon sx={{ color: theme.palette.primary.main }} />
                  Customer Information
                </Typography>

                <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                  <Avatar sx={{ width: 64, height: 64, bgcolor: '#2563eb', fontSize: '1.5rem' }}>
                    {props.order.customer_name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {props.order.customer_name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                      <EmailIcon sx={{ fontSize: 16, color: '#6b7280' }} />
                      <Typography variant="body2" color="textSecondary">
                        {props.order.customer_email}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <PhoneIcon sx={{ fontSize: 16, color: '#6b7280' }} />
                      <Typography variant="body2" color="textSecondary">
                        {props.order.customer_phone}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationIcon sx={{ fontSize: 18, color: '#6b7280' }} />
                    Shipping Address
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ pl: 3.5 }}>
                    {props.order.customer_address} - {props.order.customer_district} - {props.order.customer_city}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Slide>
        </Grid>

        <Grid item xs={12} md={6}>
          <Slide direction="up" in={true} mountOnEnter unmountOnExit>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ReceiptIcon sx={{ color: theme.palette.primary.main }} />
                  Order Summary
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">Payment Method</Typography>
                    <Chip
                      size="small"
                      label={"Cash on Delivery"}
                      color="success"
                      sx={{ borderRadius: 1 }}
                    />
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">Shipping Method</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {shippingMethodLabels[props.order.shipping_method] || props.order.shipping_method}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">Shipping Method</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {props.order.shipping_carrier}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {orderSummary.map((item, index) => (
                  <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">{item.label}</Typography>
                    <Typography variant="body2" sx={{
                      fontWeight: 500,
                      color: item.label === 'Discount' ? '#10b981' : 'inherit'
                    }}>
                      {item.label === 'Discount' ? '-' : ''}₨{Math.abs(item.value).toFixed(2)}
                    </Typography>
                  </Box>
                ))}

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Total
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>
                    ₨ {total.toFixed(2)}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1, justifyContent: 'flex-end' }}>
                  <Typography sx={{ fontSize: 11, color: '#10b981', fontWeight: 600 }}>
                    ₨
                  </Typography>
                  <Typography variant="caption" color="success.main">
                    Paid in full
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Slide>
        </Grid>

        {/* Order Items */}
        <Grid item xs={12}>
          <Zoom in={true} style={{ transitionDelay: '300ms' }}>
            <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, overflow: 'hidden' }}>
              <Box sx={{
                p: 2,
                bgcolor: '#f9fafb',
                borderBottom: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                {/* <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <InventoryIcon sx={{ color: theme.palette.primary.main }} />
                  Order Items
                  <Chip
                    label={`${props.orderItems.length} items`}
                    size="small"
                    sx={{ ml: 1, bgcolor: '#e5e7eb', borderRadius: 1 }}
                  />
                </Typography> */}
                <Button
                  startIcon={<PrintIcon />}
                  size="small"
                  sx={{ borderRadius: 1.5 }}
                >
                  Packing Slip
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'white' }}>
                      <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>SKU</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600 }}>Quantity</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>Unit Price</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>Total</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {props.orderItems.map((item: any) => (
                      <TableRow key={item.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar
                              variant="rounded"
                              sx={{
                                width: 48,
                                height: 48,
                                bgcolor: '#e6f0ff',
                                color: '#2563eb'
                              }}
                            >
                              <InventoryIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {item.product_name}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                In Stock
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" sx={{ fontFamily: 'monospace', bgcolor: '#f3f4f6', p: 0.5, borderRadius: 0.5 }}>
                            {item.sku}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            size="small"
                            label={`x${item.quantity}`}
                            sx={{ bgcolor: '#f3f4f6', borderRadius: 1, minWidth: 60 }}
                          />
                        </TableCell>
                        <TableCell align="right">
                          {/* <Typography variant="body2">${item.price.toFixed(2)}</Typography> */}
                          <Typography variant="body2">${item.price}</Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            ₨{(item.quantity * item.price).toFixed(2)}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Zoom>
        </Grid>
      </Grid>
    </Box>
  );
};

export default OrderDetails;