import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Divider,
  IconButton,
  Card,
  CardContent,
  Stack,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip,
  Avatar,
  Tooltip,
  Stepper,
  Step,
  StepLabel,
  Alert,
  AlertTitle,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Autocomplete,
  FormHelperText,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingCart as CartIcon,
  Person as PersonIcon,
  Inventory as InventoryIcon,
  LocalShipping as ShippingIcon,
  Payment as PaymentIcon,
  CheckCircle as CheckCircleIcon,
  ArrowBack as ArrowBackIcon,
  Search as SearchIcon,
  Delete as DeleteIcon,
  Receipt as ReceiptIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from 'hooks/useStore';
import { addOrder } from 'store/slices/orderSlice';
import { shallowEqual } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { listAllOrderById } from 'store/slices/orderByIdSlice';

// Mock product data for autocomplete
const mockProducts = [
  { id: 1, name: 'Wireless Headphones', price: 79.99, sku: 'WH-1000XM4', stock: 45 },
  { id: 2, name: 'Smart Watch', price: 149.99, sku: 'SW-SERIES-7', stock: 32 },
  { id: 3, name: 'Phone Case', price: 4.26, sku: 'PC-IP13-PRO', stock: 120 },
  { id: 4, name: 'Laptop Pro', price: 1299.99, sku: 'LP-2026-M3', stock: 15 },
  { id: 5, name: 'Tablet Mini', price: 499.99, sku: 'TB-MINI-6', stock: 23 },
  { id: 6, name: 'Gaming Mouse', price: 59.99, sku: 'GM-RAZER-X', stock: 67 },
  { id: 7, name: 'Mechanical Keyboard', price: 89.99, sku: 'KB-MECH-RGB', stock: 34 },
  { id: 8, name: 'USB-C Hub', price: 29.99, sku: 'USB-HUB-7IN1', stock: 89 },
];

interface OrderItem {
  id: string;
  product_id?: number;
  product_name: string;
  sku?: string;
  quantity: number;
  price: number;
  stock?: number;
}

const CreateOrder: React.FC = () => {
  const dispatch = useAppDispatch();
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate();
  const [items, setItems] = useState<OrderItem[]>([
    { id: '1', product_name: '', quantity: 1, price: 0 }
  ]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Kathmandu',
    district: '',
  });
  const [shippingInfo, setShippingInfo] = useState({
    method: 'standard',
    carrier: '',
    trackingNumber: '',
    estimatedDelivery: '',
  });

  const [paymentInfo, setPaymentInfo] = useState({
    method: 'cod'
  });

  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [ordersListById] = useAppSelector(
    (state) => [
      state.ordersByIdReducers.ordersListById
    ],
    shallowEqual
  );

  const order = ordersListById?.order ?? null;
  const orderItems = ordersListById?.items ?? [];
  const orderTracking = ordersListById?.tracking ?? [];

  const paymentMethodLabels: Record<string, string> = {
    cod: 'Cash on Delivery',
  };

  const steps = ['Customer Information', 'Order Items', 'Shipping', 'Payment', 'Review'];
  const kathmanduCarriers = ['Upayaa', 'NepalPost', 'DHL-KTM', 'Nepal Can Move'];


  React.useEffect(() => {
    if (isEditMode && order) {
      // 🔹 EDIT MODE → Prefill form
      setCustomerInfo({
        name: order.customer_name || '',
        email: order.customer_email || '',
        phone: order.customer_phone || '',
        address: order.customer_address || '',
        city: 'Kathmandu',
        district: order.customer_district || '',
      });

      setShippingInfo({
        method: order.shipping_method || 'city_courier',
        carrier: order.shipping_carrier || '',
        trackingNumber: order.order_number || '',
        estimatedDelivery: order.estimated_delivery
          ? order.estimated_delivery.split('T')[0]
          : '',
      });

      if (orderItems?.length > 0) {
        setItems(
          orderItems.map((item: any, index: number) => ({
            id: (index + 1).toString(),
            product_id: item.product_id,
            product_name: item.product_name,
            sku: item.sku,
            quantity: item.quantity,
            price: item.price,
            stock: item.stock || undefined,
          }))
        );
      }
    }

    if (!isEditMode) {
      // 🔹 CREATE MODE → Reset everything
      setCustomerInfo({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: 'Kathmandu',
        district: '',
      });

      setShippingInfo({
        method: 'city_courier',
        carrier: '',
        trackingNumber: '',
        estimatedDelivery: '',
      });

      setPaymentInfo({ method: 'cod' });

      setItems([{ id: '1', product_name: '', quantity: 1, price: 0 }]);
      setActiveStep(0);
    }
  }, [isEditMode, order, orderItems]);

  const handleAddItem = () => {
    const newId = (items.length + 1).toString();
    setItems([...items, { id: newId, product_name: '', quantity: 1, price: 0 }]);
  };

  const handleRemoveItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleItemChange = (id: string, field: keyof OrderItem, value: any) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleProductSelect = (id: string, product: typeof mockProducts[0]) => {
    setItems(items.map(item =>
      item.id === id ? {
        ...item,
        product_id: product.id,
        product_name: product.name,
        price: product.price,
        sku: product.sku,
        stock: product.stock
      } : item
    ));
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.08; // 8% tax
  };

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    // Example: 75% of subtotal as shipping
    return subtotal * 0.75;
  };


  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() + calculateShipping();
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  React.useEffect(() => {
    if (items.length === 0) {
      setItems([{ id: '1', product_name: '', quantity: 1, price: 0 }]);
    }
  }, [items]);

  // const handleCreateOrder = async () => {
  //   try {
  //     const payload = {
  //       user_id: localStorage.getItem('userID'),

  //       customer_name: customerInfo.name,
  //       customer_email: customerInfo.email,
  //       customer_phone: customerInfo.phone,
  //       customer_address: customerInfo.address,
  //       customer_district: customerInfo.district,
  //       customer_city: customerInfo.city,

  //       // ✅ SHIPPING INFO
  //       shipping_method: shippingInfo.method,
  //       shipping_carrier: shippingInfo.carrier,
  //       estimated_delivery: shippingInfo.estimatedDelivery,

  //       // ✅ ITEMS WITH SKU
  //       items: items.map((item) => ({
  //         product_name: item.product_name,
  //         sku: item.sku,          // ⭐ ADD THIS
  //         quantity: item.quantity,
  //         price: item.price,
  //       })),
  //     };

  //     const action = await dispatch(addOrder(payload));
  //     const response = action.payload;
  //     if (response.message.status === 201) {
  //       toast.success(response.message.message);

  //       // reset form
  //       setCustomerInfo({ name: '', email: '', phone: '', address: '', city: 'Kathmandu', district: '' });
  //       setShippingInfo({ method: 'standard', carrier: '', trackingNumber: '', estimatedDelivery: '' });
  //       setPaymentInfo({ method: 'Cash On Delivery' });
  //       setItems([{ id: '1', product_name: '', quantity: 1, price: 0 }]);
  //       setActiveStep(0);
  //     } else {
  //       toast.error('Failed to create order. Please try again.');
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     toast.error('An error occurred while creating the order.');
  //   }
  // };

  const handleCreateOrder = async () => {
    try {
      const payload = {
        order_id: order?.id, // include for updating
        user_id: localStorage.getItem('userID'),

        customer_name: customerInfo.name,
        customer_email: customerInfo.email,
        customer_phone: customerInfo.phone,
        customer_address: customerInfo.address,
        customer_district: customerInfo.district,
        customer_city: customerInfo.city,

        shipping_method: shippingInfo.method,
        shipping_carrier: shippingInfo.carrier,
        estimated_delivery: shippingInfo.estimatedDelivery,

        items: items.map((item) => ({
          product_name: item.product_name,
          sku: item.sku,
          quantity: item.quantity,
          price: item.price,
        })),
      };

      const action = await dispatch(addOrder(payload)); // rename to addOrUpdateOrder if needed
      const response = action.payload;

      if (response.message.status === 201 || response.message.status === 200) {
        toast.success(response.message.message);
        // reset form only if creating new
        if (!order) {
          setCustomerInfo({ name: '', email: '', phone: '', address: '', city: 'Kathmandu', district: '' });
          setShippingInfo({ method: 'standard', carrier: '', trackingNumber: '', estimatedDelivery: '' });
          setPaymentInfo({ method: 'cod' });
          setItems([{ id: '1', product_name: '', quantity: 1, price: 0 }]);
          setActiveStep(0);
        }
        if(response.message.order_id){
          
          dispatch(listAllOrderById(response.message.order_id));
          navigate(`/order-details/${response.message.order_id}`);
        }
      } else {
        toast.error('Failed to save order. Please try again.');
      }
    } catch (error) {
      console.error(error);
      toast.error('An error occurred while saving the order.');
    }
  };


  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonIcon sx={{ color: '#3b82f6' }} />
                Customer Information
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Street Address"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    required
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="City"
                    value={customerInfo.city}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                    required
                    disabled
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
                    <InputLabel>District</InputLabel>
                    <Select
                      value={customerInfo.district}
                      label="District"
                      onChange={(e) => setCustomerInfo({ ...customerInfo, district: e.target.value })}
                    >
                      <MenuItem value="kathmandu">Kathmandu</MenuItem>
                      <MenuItem value="lalitpur">Lalitpur</MenuItem>
                      <MenuItem value="bhaktapur">Bhaktapur</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ borderRadius: 2, px: 4 }}
                >
                  Continue to Items
                </Button>
              </Box>
            </CardContent>
          </Card>
        );

      case 1:
        return (
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <InventoryIcon sx={{ color: '#3b82f6' }} />
                Order Items
              </Typography>

              <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2, mb: 3 }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#f9fafb' }}>
                      <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>SKU</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600 }}>Quantity</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>Price</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>Total</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell sx={{ minWidth: 250 }}>
                          <Autocomplete
                            options={mockProducts}
                            getOptionLabel={(option) => option.name}
                            value={
                              mockProducts.find(
                                (p) =>
                                  p.id === item.product_id ||
                                  p.name === item.product_name
                              ) || null
                            }
                            onChange={(event, newValue) => {
                              if (newValue) {
                                handleProductSelect(item.id, newValue);
                              } else {
                                handleItemChange(item.id, 'product_id', undefined);
                                handleItemChange(item.id, 'product_name', '');
                                handleItemChange(item.id, 'sku', '');
                                handleItemChange(item.id, 'price', 0);
                                handleItemChange(item.id, 'stock', undefined);
                              }
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                size="small"
                                placeholder="Search products..."
                                InputProps={{
                                  ...params.InputProps,
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <SearchIcon fontSize="small" sx={{ color: '#9ca3af' }} />
                                    </InputAdornment>
                                  ),
                                }}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                              />
                            )}
                          />
                          {item.stock !== undefined && (
                            <Typography variant="caption" color="textSecondary">
                              Stock: {item.stock} units available
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" sx={{ fontFamily: 'monospace', bgcolor: '#f3f4f6', p: 0.5, borderRadius: 0.5 }}>
                            {item.sku || '—'}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <TextField
                            type="number"
                            size="small"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value) || 1)}
                            InputProps={{
                              inputProps: { min: 1, max: item.stock || 99 },
                              sx: { width: 80, borderRadius: 2 }
                            }}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <TextField
                            type="number"
                            size="small"
                            value={item.price}
                            onChange={(e) => handleItemChange(item.id, 'price', parseFloat(e.target.value) || 0)}
                            InputProps={{
                              startAdornment: <InputAdornment position="start">₨</InputAdornment>,
                              inputProps: { min: 0, step: 0.01 },
                              sx: { width: 120, borderRadius: 2 }
                            }}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            ₨ {(item.quantity * item.price).toFixed(2)}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip title="Remove Item">
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveItem(item.id)}
                              disabled={items.length === 1}
                              sx={{ color: '#ef4444' }}
                            >
                              <RemoveIcon />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Button
                  startIcon={<AddIcon />}
                  onClick={handleAddItem}
                  variant="outlined"
                  sx={{ borderRadius: 2 }}
                >
                  Add Item
                </Button>

                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="body2" color="textSecondary">
                    Subtotal: ₨ {calculateSubtotal().toFixed(2)}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#2563eb' }}>
                    Total: ₨ {calculateTotal().toFixed(2)}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Button
                  startIcon={<ArrowBackIcon />}
                  onClick={handleBack}
                  sx={{ borderRadius: 2 }}
                >
                  Back
                </Button>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  disabled={items.some(item => !item.product_name || item.quantity <= 0 || item.price <= 0)}
                  sx={{ borderRadius: 2, px: 4 }}
                >
                  Continue to Shipping
                </Button>
              </Box>
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <ShippingIcon sx={{ color: '#3b82f6' }} />
                Shipping Information
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
                    <InputLabel>Shipping Method</InputLabel>
                    <Select
                      value={shippingInfo.method}
                      label="Shipping Method"
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, method: e.target.value })
                      }
                    >
                      {/* Only local city shipping */}
                      <MenuItem value="city_courier">
                        City Courier (Kathmandu) 1-2 business days
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
                    <InputLabel>Shipping Carrier</InputLabel>
                    <Select
                      value={shippingInfo.carrier}
                      label="Shipping Carrier"
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, carrier: e.target.value })
                      }
                    >
                      {kathmanduCarriers.map((carrier) => (
                        <MenuItem key={carrier} value={carrier}>
                          {carrier}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Tracking Number"
                    value={shippingInfo.trackingNumber}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, trackingNumber: e.target.value })
                    }
                    placeholder="Optional"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid> */}

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Estimated Delivery Date"
                    type="date"
                    value={shippingInfo.estimatedDelivery}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, estimatedDelivery: e.target.value })
                    }
                    InputLabelProps={{ shrink: true }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid>
              </Grid>

              <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between' }}>
                <Button startIcon={<ArrowBackIcon />} onClick={handleBack} sx={{ borderRadius: 2 }}>
                  Back
                </Button>
                <Button variant="contained" onClick={handleNext} sx={{ borderRadius: 2, px: 4 }}>
                  Continue to Payment
                </Button>
              </Box>
            </CardContent>
          </Card>
        );
      case 3:
        return (
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <PaymentIcon sx={{ color: '#3b82f6' }} />
                Payment Information
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  {/* <TextField
                    fullWidth
                    label="Payment Method"
                    value={paymentInfo.method}
                    /> */}
                  <TextField
                    fullWidth
                    label="Payment Method"
                    value={paymentMethodLabels[paymentInfo.method]}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, method: e.target.value })}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    disabled
                  />
                  {/* <FormControl fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
                    <InputLabel>Payment Method</InputLabel>
                    <Select
                      value={paymentInfo.method}
                      label="Payment Method"
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, method: e.target.value })}
                    >
                      <MenuItem value="cod">Cash on Delivery</MenuItem>
                    </Select>
                  </FormControl> */}
                </Grid>
                {/* {paymentInfo.method !== 'cod' && (
                  <>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Cardholder Name"
                        value={paymentInfo.cardName}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Card Number"
                        value={paymentInfo.cardNumber}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                        placeholder="1234 5678 9012 3456"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Expiry Date"
                        value={paymentInfo.expiryDate}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                        placeholder="MM/YY"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="CVV"
                        value={paymentInfo.cvv}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                        placeholder="123"
                        type="password"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                      />
                    </Grid>
                  </>
                )} */}
              </Grid>

              <Alert severity="info" sx={{ mt: 3, borderRadius: 2 }}>
                <AlertTitle>Test Mode</AlertTitle>
                This is a demo. No actual payment will be processed.
              </Alert>

              <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between' }}>
                <Button
                  startIcon={<ArrowBackIcon />}
                  onClick={handleBack}
                  sx={{ borderRadius: 2 }}
                >
                  Back
                </Button>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ borderRadius: 2, px: 4 }}
                >
                  Review Order
                </Button>
              </Box>
            </CardContent>
          </Card>
        );

      case 4:
        return (
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <ReceiptIcon sx={{ color: '#3b82f6' }} />
                Review Order
              </Typography>

              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Customer Information
                  </Typography>
                  <Stack spacing={1}>
                    <Typography variant="body2">{customerInfo.name || '—'}</Typography>
                    <Typography variant="body2" color="textSecondary">{customerInfo.email || '—'}</Typography>
                    <Typography variant="body2" color="textSecondary">{customerInfo.phone || '—'}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {[customerInfo.address, customerInfo.city, customerInfo.district]
                        .filter(Boolean).join(', ') || '—'}
                    </Typography>
                  </Stack>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Order Summary
                  </Typography>
                  <Stack spacing={1}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="textSecondary">Items:</Typography>
                      <Typography variant="body2">{items.length}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="textSecondary">Subtotal:</Typography>
                      <Typography variant="body2">₨ {calculateSubtotal().toFixed(2)}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="textSecondary">Tax (8%):</Typography>
                      <Typography variant="body2">₨ {calculateTax().toFixed(2)}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="textSecondary">Shipping:</Typography>
                      <Typography variant="body2">₨ {calculateShipping().toFixed(2)}</Typography>
                    </Box>

                    <Divider sx={{ my: 1 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Total:</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#2563eb' }}>
                        ₨ {calculateTotal().toFixed(2)}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>

                <Grid item xs={12}>
                  <Divider />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Order Items
                  </Typography>
                  <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow sx={{ bgcolor: '#f9fafb' }}>
                          <TableCell>Product</TableCell>
                          <TableCell align="center">Quantity</TableCell>
                          <TableCell align="right">Price</TableCell>
                          <TableCell align="right">Total</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {items.filter(item => item.product_name).map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>{item.product_name}</TableCell>
                            <TableCell align="center">x{item.quantity}</TableCell>
                            <TableCell align="right">₨ {item.price}</TableCell>
                            <TableCell align="right">₨ {(item.quantity * item.price).toFixed(2)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>

              <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between' }}>
                <Button
                  startIcon={<ArrowBackIcon />}
                  onClick={handleBack}
                  sx={{ borderRadius: 2 }}
                >
                  Back
                </Button>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<CheckCircleIcon />}
                  sx={{ borderRadius: 2, px: 6 }}
                  onClick={handleCreateOrder}
                >
                  SAVE
                </Button>
              </Box>
            </CardContent>
          </Card>
        );

      default:
        return 'Unknown step';
    }
  };

  return (
    <Box sx={{ p: 0 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Create New Order
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Fill in the information below to create a new order
        </Typography>
      </Box>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {getStepContent(activeStep)}
    </Box>
  );
};

export default CreateOrder;