// CustomerOrderTracking.tsx
// This is the customer-facing order tracking page
import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Card,
  CardContent,
  Grid,
  Avatar,
  Chip,
  Divider,
  LinearProgress,
  Alert,
  AlertTitle,
  IconButton,
  Tooltip,
  useTheme,
  alpha,
  InputAdornment,
  Skeleton
} from '@mui/material';
import {
  LocalShipping as ShippingIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Inventory as InventoryIcon,
  Receipt as ReceiptIcon,
  Person as PersonIcon,
  DateRange as DateIcon,
  LocationOn as LocationIcon,
  Search as SearchIcon,
  QrCodeScanner as QrIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Home as HomeIcon,
  Store as StoreIcon,
  Refresh as RefreshIcon,
  WhatsApp as WhatsAppIcon,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { Timeline, TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator } from '@mui/lab';

// Mock customer order data
const mockOrderData = {
  orderNumber: 'ORD-2026-003',
  orderDate: '2026-02-10T10:15:00',
  customerName: 'Michael Brown',
  customerEmail: 'michael.brown@example.com',
  customerPhone: '+1 (555) 987-6543',
  shippingAddress: '456 Oak Avenue, Suite 200, Los Angeles, CA 90001, United States',
  paymentMethod: 'Visa **** 4242',
  paymentStatus: 'Paid',
  subtotal: 1299.99,
  shipping: 25.00,
  tax: 104.00,
  total: 1428.99,
  estimatedDelivery: '2026-02-15',
  carrier: 'FedEx',
  trackingNumber: 'FDX-7894561230',
  status: 'processing', // pending, confirmed, processing, shipped, delivered, cancelled
  items: [
    {
      id: 1,
      name: 'MacBook Pro 14"',
      sku: 'MBP-14-M3',
      price: 1299.99,
      quantity: 1,
      image: '💻',
      color: 'Space Gray',
      storage: '512GB'
    }
  ],
  trackingHistory: [
    {
      id: 1,
      status: 'pending',
      description: 'Order placed successfully',
      location: 'Online Store',
      timestamp: '2026-02-10T10:15:00',
      completed: true
    },
    {
      id: 2,
      status: 'confirmed',
      description: 'Payment verified and order confirmed',
      location: 'Payment Gateway',
      timestamp: '2026-02-10T10:32:00',
      completed: true
    },
    {
      id: 3,
      status: 'processing',
      description: 'Your order is being prepared for shipping',
      location: 'Los Angeles Warehouse',
      timestamp: '2026-02-10T14:45:00',
      completed: true,
      details: 'Quality check completed, packaging in progress'
    },
    {
      id: 4,
      status: 'shipped',
      description: 'Your order has been shipped',
      location: 'FedEx Sort Facility - Los Angeles',
      timestamp: null,
      completed: false,
      estimated: '2026-02-13T09:00:00'
    },
    {
      id: 5,
      status: 'delivered',
      description: 'Your order has been delivered',
      location: 'Shipping Address',
      timestamp: null,
      completed: false,
      estimated: '2026-02-15T18:00:00'
    }
  ],
  shippingUpdates: [
    {
      id: 1,
      location: 'Los Angeles, CA',
      status: 'Picked up',
      timestamp: '2026-02-11T09:30:00',
      description: 'Package picked up by carrier'
    },
    {
      id: 2,
      location: 'FedEx Sort Facility - Los Angeles',
      status: 'Arrived at sort facility',
      timestamp: '2026-02-11T14:20:00',
      description: 'Package arrived at regional sort facility'
    },
    {
      id: 3,
      location: 'FedEx Sort Facility - Los Angeles',
      status: 'Departed sort facility',
      timestamp: '2026-02-11T23:45:00',
      description: 'Package departed from sort facility'
    }
  ]
};

// Customer Order Tracking Component
const CustomerOrderTracking: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { orderId } = useParams<{ orderId: string }>();

  const [order, setOrder] = useState(mockOrderData);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [orderFound, setOrderFound] = useState(true);
  const [activeStep, setActiveStep] = useState(2); // 0-pending, 1-confirmed, 2-processing, 3-shipped, 4-delivered

  useEffect(() => {
    // If orderId is in URL, auto-search
    if (orderId) {
      setTrackingNumber(orderId);
      searchOrder(orderId);
    }
  }, [orderId]);

  const searchOrder = (trackingNum: string) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setOrderFound(true);
      setOrder(mockOrderData);
    }, 1500);
  };

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      searchOrder(trackingNumber);
    }
  };

  const handleScanQR = () => {
    alert('QR Scanner would open here (demo)');
  };

  // Status step configuration
  const steps = [
    {
      label: 'Order Placed',
      description: 'Your order has been received',
      icon: <ReceiptIcon />,
      color: '#10b981',
      completed: true
    },
    {
      label: 'Order Confirmed',
      description: 'Your order has been confirmed',
      icon: <CheckCircleIcon />,
      color: '#3b82f6',
      completed: true
    },
    {
      label: 'Processing',
      description: 'We are preparing your order',
      icon: <InventoryIcon />,
      color: '#8b5cf6',
      completed: true
    },
    {
      label: 'Shipped',
      description: 'Your order is on the way',
      icon: <ShippingIcon />,
      color: '#f59e0b',
      completed: false
    },
    {
      label: 'Delivered',
      description: 'Your order has been delivered',
      icon: <CheckCircleIcon />,
      color: '#10b981',
      completed: false
    }
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: '#f59e0b',
      confirmed: '#3b82f6',
      processing: '#8b5cf6',
      shipped: '#f59e0b',
      delivered: '#10b981',
      cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status: string) => {
    const icons: Record<string, React.ReactNode> = {
      pending: <PendingIcon />,
      confirmed: <CheckCircleIcon />,
      processing: <InventoryIcon />,
      shipped: <ShippingIcon />,
      delivered: <CheckCircleIcon />,
      cancelled: <PendingIcon />
    };
    return icons[status] || <PendingIcon />;
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { label: string; color: string }> = {
      pending: { label: 'Pending', color: '#f59e0b' },
      confirmed: { label: 'Confirmed', color: '#3b82f6' },
      processing: { label: 'Processing', color: '#8b5cf6' },
      shipped: { label: 'Shipped', color: '#f59e0b' },
      delivered: { label: 'Delivered', color: '#10b981' },
      cancelled: { label: 'Cancelled', color: '#ef4444' }
    };
    return badges[status] || { label: status, color: '#6b7280' };
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Pending';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    });
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      bgcolor: '#f9fafc',
      py: 4,
      fontFamily: "'Inter', -apple-system, sans-serif"
    }}>
      <Container maxWidth="lg">
        {/* Header with Logo */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              component="div"
              sx={{
                width: 48,
                height: 48,
                bgcolor: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 16px rgba(37,99,235,0.2)'
              }}
            >
              <ShippingIcon sx={{ color: 'white', fontSize: 28 }} />
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#1f2937' }}>
                TrackMaster
              </Typography>
              <Typography variant="caption" sx={{ color: '#6b7280' }}>
                Customer Order Tracking
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Tooltip title="Go to Store">
              <IconButton
                onClick={() => navigate('/store')}
                sx={{
                  bgcolor: 'white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  '&:hover': { bgcolor: '#f3f4f6' }
                }}
              >
                <StoreIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Contact Support">
              <IconButton
                sx={{
                  bgcolor: 'white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  '&:hover': { bgcolor: '#f3f4f6' }
                }}
              >
                <PhoneIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Tracking Search Section */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mb: 4,
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'rgba(0,0,0,0.06)',
            background: 'linear-gradient(135deg, #ffffff 0%, #fafbff 100%)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Decorative Elements */}
          <Box sx={{
            position: 'absolute',
            top: -20,
            right: -20,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(37,99,235,0.03) 0%, rgba(124,58,237,0.03) 100%)',
            zIndex: 0
          }} />

          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="h4" sx={{
              fontWeight: 800,
              color: '#1f2937',
              mb: 1,
              fontSize: { xs: '24px', md: '32px' }
            }}>
              Track Your Order
            </Typography>
            <Typography variant="body1" sx={{ color: '#6b7280', mb: 3, fontSize: '16px' }}>
              Enter your order number or tracking ID to get real-time updates
            </Typography>

            <Box
              component="form"
              onSubmit={handleTrackSubmit}
              sx={{
                display: 'flex',
                gap: 2,
                flexDirection: { xs: 'column', md: 'row' }
              }}
            >
              <TextField
                fullWidth
                placeholder="Enter order number or tracking ID (e.g., ORD-2026-003)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                variant="outlined"
                sx={{
                  flex: 1,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    bgcolor: 'white',
                    '&:hover fieldset': {
                      borderColor: '#2563eb',
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#9ca3af' }} />
                    </InputAdornment>
                  ),
                }}
              />
              <Button
                type="submit"
                variant="contained"
                disabled={!trackingNumber.trim() || isLoading}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                  fontSize: '16px',
                  fontWeight: 600,
                  textTransform: 'none',
                  boxShadow: '0 8px 16px rgba(37,99,235,0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1d4ed8, #6d28d9)',
                    transform: 'translateY(-1px)',
                  },
                  transition: 'all 0.2s',
                }}
              >
                {isLoading ? 'Tracking...' : 'Track Order'}
              </Button>
              <Button
                variant="outlined"
                onClick={handleScanQR}
                sx={{
                  px: 3,
                  borderRadius: 3,
                  borderColor: '#e5e7eb',
                  color: '#4b5563',
                  '&:hover': {
                    borderColor: '#2563eb',
                    bgcolor: '#eff6ff',
                  },
                }}
                startIcon={<QrIcon />}
              >
                Scan QR
              </Button>
            </Box>
          </Box>
        </Paper>

        {/* Order Not Found State */}
        {!orderFound && (
          <Alert
            severity="error"
            sx={{
              mb: 4,
              borderRadius: 3,
              border: '1px solid',
              borderColor: '#fee2e2'
            }}
          >
            <AlertTitle>Order Not Found</AlertTitle>
            We couldn't find an order with that number. Please check and try again.
          </Alert>
        )}

        {/* Loading State */}
        {isLoading && (
          <Box sx={{ mb: 4 }}>
            <Skeleton variant="rounded" height={200} sx={{ borderRadius: 4 }} />
            <Box sx={{ mt: 3 }}>
              <Skeleton variant="text" height={40} width="60%" />
              <Skeleton variant="text" height={20} width="40%" />
              <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                <Skeleton variant="rounded" width="25%" height={100} sx={{ borderRadius: 3 }} />
                <Skeleton variant="rounded" width="25%" height={100} sx={{ borderRadius: 3 }} />
                <Skeleton variant="rounded" width="25%" height={100} sx={{ borderRadius: 3 }} />
              </Box>
            </Box>
          </Box>
        )}

        {/* Order Tracking Details */}
        {!isLoading && orderFound && order && (
          <Box>
            {/* Order Header */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                mb: 3,
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.06)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mb: 0.5 }}>
                    Order Number
                  </Typography>
                  <Typography variant="h6" sx={{
                    fontWeight: 700,
                    fontFamily: 'monospace',
                    color: '#2563eb'
                  }}>
                    {order.orderNumber}
                  </Typography>
                </Box>
                <Divider orientation="vertical" flexItem sx={{ height: 40 }} />
                <Box>
                  <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mb: 0.5 }}>
                    Order Date
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <DateIcon sx={{ fontSize: 18, color: '#6b7280' }} />
                    {formatDate(order.orderDate)}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Chip
                  // icon={getStatusIcon(order.status)}
                  label={getStatusBadge(order.status).label.toUpperCase()}
                  sx={{
                    bgcolor: alpha(getStatusColor(order.status), 0.1),
                    color: getStatusColor(order.status),
                    fontWeight: 700,
                    px: 1,
                    borderRadius: 2,
                    '& .MuiChip-icon': {
                      color: getStatusColor(order.status),
                    },
                  }}
                />
                <Tooltip title="Refresh Tracking">
                  <IconButton
                    onClick={() => searchOrder(trackingNumber)}
                    sx={{
                      bgcolor: '#f3f4f6',
                      '&:hover': { bgcolor: '#e5e7eb' }
                    }}
                  >
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Paper>

            {/* Main Tracking Grid */}
            <Grid container spacing={3}>
              {/* Left Column - Progress Tracker */}
              <Grid item xs={12} md={8}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'rgba(0,0,0,0.06)',
                    height: '100%'
                  }}
                >
                  <Typography variant="h6" sx={{
                    fontWeight: 700,
                    mb: 3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                  }}>
                    <ShippingIcon sx={{ color: '#2563eb' }} />
                    Tracking Progress
                  </Typography>

                  {/* Delivery Estimate Banner */}
                  <Box sx={{
                    bgcolor: alpha('#2563eb', 0.05),
                    p: 2.5,
                    borderRadius: 3,
                    mb: 3,
                    border: '1px solid',
                    borderColor: alpha('#2563eb', 0.1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{
                        width: 48,
                        height: 48,
                        bgcolor: alpha('#2563eb', 0.1),
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <ShippingIcon sx={{ color: '#2563eb', fontSize: 28 }} />
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          Estimated Delivery
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1f2937' }}>
                          {new Date(order.estimatedDelivery).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="body2" sx={{ color: '#6b7280' }}>
                        Carrier
                      </Typography>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {order.carrier}
                      </Typography>
                      <Typography variant="caption" sx={{
                        fontFamily: 'monospace',
                        color: '#2563eb',
                        fontWeight: 600,
                        display: 'block'
                      }}>
                        #{order.trackingNumber}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Timeline Stepper */}
                  <Stepper
                    activeStep={activeStep}
                    orientation="vertical"
                    sx={{
                      '& .MuiStepLabel-root .Mui-completed': {
                        color: '#10b981',
                      },
                      '& .MuiStepLabel-root .Mui-active': {
                        color: '#2563eb',
                      },
                    }}
                  >
                    {order.trackingHistory.map((step, index) => (
                      <Step key={step.id} completed={step.completed}>
                        <StepLabel
                          StepIconComponent={() => (
                            <Box sx={{ position: 'relative' }}>
                              <Avatar
                                sx={{
                                  width: 44,
                                  height: 44,
                                  bgcolor: step.completed
                                    ? alpha(getStatusColor(step.status), 0.1)
                                    : alpha('#e5e7eb', 0.5),
                                  color: step.completed
                                    ? getStatusColor(step.status)
                                    : '#9ca3af',
                                  border: '2px solid',
                                  borderColor: step.completed
                                    ? getStatusColor(step.status)
                                    : 'transparent',
                                }}
                              >
                                {getStatusIcon(step.status)}
                              </Avatar>
                            </Box>
                          )}
                        >
                          <Box sx={{ ml: 2 }}>
                            <Typography variant="subtitle1" sx={{
                              fontWeight: 700,
                              color: step.completed ? '#1f2937' : '#6b7280'
                            }}>
                              {step.status.charAt(0).toUpperCase() + step.status.slice(1)}
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#6b7280', mb: 0.5 }}>
                              {step.description}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <LocationIcon sx={{ fontSize: 16, color: '#9ca3af' }} />
                                <Typography variant="caption" sx={{ color: '#6b7280' }}>
                                  {step.location}
                                </Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <DateIcon sx={{ fontSize: 16, color: '#9ca3af' }} />
                                <Typography variant="caption" sx={{ color: '#6b7280' }}>
                                  {step.timestamp ? formatDate(step.timestamp) : 'Pending'}
                                </Typography>
                              </Box>
                            </Box>
                            {step.details && (
                              <Typography variant="caption" sx={{
                                display: 'block',
                                mt: 1,
                                color: '#6b7280',
                                fontStyle: 'italic'
                              }}>
                                {step.details}
                              </Typography>
                            )}
                          </Box>
                        </StepLabel>
                        {index < order.trackingHistory.length - 1 && (
                          <StepContent>
                            <Box sx={{ height: 20 }} />
                          </StepContent>
                        )}
                      </Step>
                    ))}
                  </Stepper>

                  {/* Live Shipping Updates */}
                  {order.shippingUpdates.length > 0 && (
                    <Box sx={{ mt: 4 }}>
                      <Typography variant="subtitle1" sx={{
                        fontWeight: 700,
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                      }}>
                        <ShippingIcon sx={{ fontSize: 20, color: '#f59e0b' }} />
                        Live Shipping Updates
                      </Typography>
                      <Timeline position="right" sx={{ p: 0, m: 0 }}>
                        {order.shippingUpdates.map((update) => (
                          <TimelineItem key={update.id}>
                            <TimelineSeparator>
                              <TimelineDot sx={{
                                bgcolor: '#f59e0b',
                                p: 0.5,
                                border: '2px solid #ffedd5'
                              }}>
                                <ShippingIcon sx={{ fontSize: 16, color: 'white' }} />
                              </TimelineDot>
                              <TimelineConnector sx={{ bgcolor: '#e5e7eb' }} />
                            </TimelineSeparator>
                            <TimelineContent sx={{ py: '12px', px: 2 }}>
                              <Paper
                                elevation={0}
                                sx={{
                                  p: 2,
                                  bgcolor: '#f9fafb',
                                  borderRadius: 2,
                                  border: '1px solid',
                                  borderColor: '#e5e7eb'
                                }}
                              >
                                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                                  {update.status}
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                                  {update.description}
                                </Typography>
                                <Box sx={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  mt: 1
                                }}>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <LocationIcon sx={{ fontSize: 14, color: '#9ca3af' }} />
                                    <Typography variant="caption" sx={{ color: '#6b7280' }}>
                                      {update.location}
                                    </Typography>
                                  </Box>
                                  <Typography variant="caption" sx={{ color: '#6b7280' }}>
                                    {formatDate(update.timestamp)}
                                  </Typography>
                                </Box>
                              </Paper>
                            </TimelineContent>
                          </TimelineItem>
                        ))}
                      </Timeline>
                    </Box>
                  )}
                </Paper>
              </Grid>

              {/* Right Column - Order Summary & Customer Info */}
              <Grid item xs={12} md={4}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {/* Order Summary Card */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 4,
                      border: '1px solid',
                      borderColor: 'rgba(0,0,0,0.06)',
                    }}
                  >
                    <Typography variant="h6" sx={{
                      fontWeight: 700,
                      mb: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}>
                      <ReceiptIcon sx={{ color: '#2563eb' }} />
                      Order Summary
                    </Typography>

                    {order.items.map((item) => (
                      <Box key={item.id} sx={{ mb: 3 }}>
                        <Box sx={{ display: 'flex', gap: 2 }}>
                          <Box sx={{
                            width: 64,
                            height: 64,
                            bgcolor: alpha('#2563eb', 0.1),
                            borderRadius: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '32px'
                          }}>
                            {item.image}
                          </Box>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                              {item.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>
                              SKU: {item.sku}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>
                              {item.color} • {item.storage}
                            </Typography>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                              <Typography variant="body2">
                                Qty: {item.quantity}
                              </Typography>
                              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                ${item.price.toFixed(2)}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                    ))}

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>Subtotal</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>${order.subtotal.toFixed(2)}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>Shipping</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>${order.shipping.toFixed(2)}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>Tax</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>${order.tax.toFixed(2)}</Typography>
                      </Box>
                      <Divider sx={{ my: 1 }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Total</Typography>
                        <Typography variant="h6" sx={{
                          fontWeight: 800,
                          color: '#2563eb'
                        }}>
                          ${order.total.toFixed(2)}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>

                  {/* Customer Information Card */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 4,
                      border: '1px solid',
                      borderColor: 'rgba(0,0,0,0.06)',
                    }}
                  >
                    <Typography variant="h6" sx={{
                      fontWeight: 700,
                      mb: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}>
                      <PersonIcon sx={{ color: '#2563eb' }} />
                      Customer Information
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Avatar sx={{
                        width: 56,
                        height: 56,
                        bgcolor: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                        fontSize: 20,
                        fontWeight: 600
                      }}>
                        {order.customerName.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                          {order.customerName}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                          <EmailIcon sx={{ fontSize: 14, color: '#6b7280' }} />
                          <Typography variant="caption" sx={{ color: '#6b7280' }}>
                            {order.customerEmail}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <PhoneIcon sx={{ fontSize: 14, color: '#6b7280' }} />
                          <Typography variant="caption" sx={{ color: '#6b7280' }}>
                            {order.customerPhone}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle2" sx={{
                        fontWeight: 700,
                        mb: 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                      }}>
                        <LocationIcon sx={{ fontSize: 16, color: '#6b7280' }} />
                        Shipping Address
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#6b7280', mb: 2 }}>
                        {order.shippingAddress}
                      </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle2" sx={{
                        fontWeight: 700,
                        mb: 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                      }}>
                        <ReceiptIcon sx={{ fontSize: 16, color: '#6b7280' }} />
                        Payment Method
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#6b7280', mb: 0.5 }}>
                        {order.paymentMethod}
                      </Typography>
                      <Chip
                        size="small"
                        label={order.paymentStatus}
                        sx={{
                          bgcolor: alpha('#10b981', 0.1),
                          color: '#10b981',
                          fontWeight: 600,
                          fontSize: '11px'
                        }}
                      />
                    </Box>
                  </Paper>

                  {/* Need Help Card */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 4,
                      background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                      color: 'white'
                    }}
                  >
                    <Typography variant="subtitle1" sx={{
                      fontWeight: 700,
                      mb: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}>
                      <PhoneIcon sx={{ fontSize: 20 }} />
                      Need Help?
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
                      Our support team is available 24/7 to assist you with your order.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button
                        variant="contained"
                        sx={{
                          bgcolor: 'white',
                          color: '#2563eb',
                          '&:hover': { bgcolor: '#f3f4f6' },
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 600,
                          flex: 1
                        }}
                      >
                        <PhoneIcon sx={{ mr: 1, fontSize: 18 }} />
                        Call Support
                      </Button>
                      <Button
                        variant="outlined"
                        sx={{
                          borderColor: 'white',
                          color: 'white',
                          '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 600,
                          minWidth: 'auto',
                          px: 2
                        }}
                      >
                        <WhatsAppIcon />
                      </Button>
                      <Button
                        variant="outlined"
                        sx={{
                          borderColor: 'white',
                          color: 'white',
                          '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 600,
                          minWidth: 'auto',
                          px: 2
                        }}
                      >
                        <EmailIcon />
                      </Button>
                    </Box>
                  </Paper>
                </Box>
              </Grid>
            </Grid>

            {/* Share & Feedback Section */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                mt: 3,
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.06)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Share your tracking:
                </Typography>
                <IconButton size="small" sx={{ color: '#1877f2' }}>
                  <FacebookIcon />
                </IconButton>
                <IconButton size="small" sx={{ color: '#1da1f2' }}>
                  <TwitterIcon />
                </IconButton>
                <IconButton size="small" sx={{ color: '#25d366' }}>
                  <WhatsAppIcon />
                </IconButton>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Was this tracking helpful?
                </Typography>
                <Button size="small" variant="outlined" sx={{ borderRadius: 5 }}>
                  Yes
                </Button>
                <Button size="small" variant="outlined" sx={{ borderRadius: 5 }}>
                  No
                </Button>
              </Box>
            </Paper>
          </Box>
        )}

        {/* Footer */}
        <Box sx={{
          mt: 6,
          pt: 4,
          borderTop: '1px solid',
          borderColor: 'rgba(0,0,0,0.06)',
          textAlign: 'center',
          color: '#6b7280'
        }}>
          <Typography variant="body2">
            © 2026 TrackMaster. All rights reserved. |
            <span style={{ marginLeft: 8, cursor: 'pointer' }}>Privacy Policy</span> |
            <span style={{ marginLeft: 8, cursor: 'pointer' }}>Terms of Service</span> |
            <span style={{ marginLeft: 8, cursor: 'pointer' }}>Contact Us</span>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default CustomerOrderTracking;