// CustomerOrderLanding.tsx
// This is the main customer page where they can track multiple orders
import React, { useState } from 'react';
import {
    Box,
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    TextField,
    InputAdornment,
    Paper,
    Avatar,
    Chip,
    Divider,
    useTheme,
    alpha,
    IconButton,
    Tooltip
} from '@mui/material';
import {
    Search as SearchIcon,
    LocalShipping as ShippingIcon,
    Inventory as InventoryIcon,
    CheckCircle as CheckCircleIcon,
    Pending as PendingIcon,
    QrCodeScanner as QrIcon,
    History as HistoryIcon,
    ArrowForward as ArrowForwardIcon,
    Receipt as ReceiptIcon,
    SupportAgent as SupportIcon,
    Speed as SpeedIcon,
    Security as SecurityIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const CustomerOrderLanding: React.FC = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [trackingNumber, setTrackingNumber] = useState('');

    const handleTrackSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (trackingNumber.trim()) {
            navigate(`/track/${trackingNumber}`);
        }
    };

    const handleScanQR = () => {
        alert('QR Scanner would open here (demo)');
    };

    // Mock recent orders for the customer
    const recentOrders = [
        { 
            id: 'ORD-2026-001', 
            date: 'Feb 11, 2026', 
            status: 'delivered', 
            amount: '$234.50',
            items: 3
        },
        { 
            id: 'ORD-2026-002', 
            date: 'Feb 10, 2026', 
            status: 'shipped', 
            amount: '$567.80',
            items: 2
        },
        { 
            id: 'ORD-2026-003', 
            date: 'Feb 09, 2026', 
            status: 'processing', 
            amount: '$1,299.99',
            items: 1
        },
    ];

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'delivered': return '#10b981';
            case 'shipped': return '#f59e0b';
            case 'processing': return '#8b5cf6';
            case 'pending': return '#f59e0b';
            default: return '#6b7280';
        }
    };

    const getStatusIcon = (status: string) => {
        switch(status) {
            case 'delivered': return <CheckCircleIcon sx={{ fontSize: 16 }} />;
            case 'shipped': return <ShippingIcon sx={{ fontSize: 16 }} />;
            case 'processing': return <InventoryIcon sx={{ fontSize: 16 }} />;
            case 'pending': return <PendingIcon sx={{ fontSize: 16 }} />;
            default: return <ReceiptIcon sx={{ fontSize: 16 }} />;
        }
    };

    return (
        <Box sx={{ 
            minHeight: '100vh',
            bgcolor: '#f9fafc',
            fontFamily: "'Inter', sans-serif"
        }}>
            {/* Hero Section */}
            <Box sx={{
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                pt: { xs: 6, md: 10 },
                pb: { xs: 8, md: 12 },
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Decorative Circles */}
                <Box sx={{
                    position: 'absolute',
                    top: -100,
                    right: -100,
                    width: 300,
                    height: 300,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)'
                }} />
                <Box sx={{
                    position: 'absolute',
                    bottom: -50,
                    left: -50,
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)'
                }} />

                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Box sx={{ position: 'relative', zIndex: 2 }}>
                                <Chip
                                    icon={<SpeedIcon />}
                                    label="Real-Time Tracking"
                                    sx={{
                                        bgcolor: 'rgba(255,255,255,0.2)',
                                        color: 'white',
                                        mb: 2,
                                        backdropFilter: 'blur(10px)',
                                        '& .MuiChip-icon': { color: 'white' }
                                    }}
                                />
                                <Typography 
                                    variant="h2" 
                                    sx={{ 
                                        color: 'white', 
                                        fontWeight: 800,
                                        fontSize: { xs: '36px', md: '48px' },
                                        mb: 2,
                                        lineHeight: 1.2
                                    }}
                                >
                                    Track Your Order in Real-Time
                                </Typography>
                                <Typography 
                                    variant="h6" 
                                    sx={{ 
                                        color: 'rgba(255,255,255,0.9)',
                                        mb: 4,
                                        fontSize: { xs: '16px', md: '18px' },
                                        fontWeight: 400
                                    }}
                                >
                                    Enter your order number or tracking ID to get instant updates on your shipment's location and status.
                                </Typography>
                                
                                {/* Tracking Form */}
                                <Paper 
                                    component="form" 
                                    onSubmit={handleTrackSubmit}
                                    elevation={0}
                                    sx={{ 
                                        p: 1, 
                                        display: 'flex', 
                                        alignItems: 'center',
                                        borderRadius: 4,
                                        bgcolor: 'white',
                                        maxWidth: 600
                                    }}
                                >
                                    <TextField
                                        fullWidth
                                        placeholder="Enter order number or tracking ID"
                                        value={trackingNumber}
                                        onChange={(e) => setTrackingNumber(e.target.value)}
                                        variant="standard"
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <SearchIcon sx={{ color: '#9ca3af', ml: 1 }} />
                                                </InputAdornment>
                                            ),
                                            disableUnderline: true,
                                            sx: { 
                                                px: 2,
                                                '& input': { 
                                                    py: 1.5,
                                                    fontSize: '16px'
                                                }
                                            }
                                        }}
                                    />
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        disabled={!trackingNumber.trim()}
                                        sx={{
                                            px: 4,
                                            py: 1.5,
                                            borderRadius: 3,
                                            background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                                            color: 'white',
                                            fontWeight: 600,
                                            textTransform: 'none',
                                            '&:hover': {
                                                background: 'linear-gradient(135deg, #1d4ed8, #6d28d9)',
                                            }
                                        }}
                                    >
                                        Track Order
                                    </Button>
                                    <Tooltip title="Scan QR Code">
                                        <IconButton 
                                            onClick={handleScanQR}
                                            sx={{ 
                                                ml: 1,
                                                color: '#6b7280',
                                                '&:hover': { bgcolor: '#f3f4f6' }
                                            }}
                                        >
                                            <QrIcon />
                                        </IconButton>
                                    </Tooltip>
                                </Paper>

                                {/* Trust Badges */}
                                <Box sx={{ display: 'flex', gap: 3, mt: 3 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <SecurityIcon sx={{ color: 'rgba(255,255,255,0.8)', fontSize: 20 }} />
                                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                            Secure Tracking
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <SpeedIcon sx={{ color: 'rgba(255,255,255,0.8)', fontSize: 20 }} />
                                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                            Real-time Updates
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <SupportIcon sx={{ color: 'rgba(255,255,255,0.8)', fontSize: 20 }} />
                                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                            24/7 Support
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6} sx={{ display: { xs: 'none', md: 'block' } }}>
                            <Box sx={{ 
                                position: 'relative',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}>
                                <Box sx={{
                                    width: 400,
                                    height: 400,
                                    bgcolor: 'rgba(255,255,255,0.1)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255,255,255,0.2)'
                                }}>
                                    <ShippingIcon sx={{ fontSize: 200, color: 'rgba(255,255,255,0.3)' }} />
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Main Content */}
            <Container maxWidth="lg" sx={{ mt: -4, position: 'relative', zIndex: 3 }}>
                {/* Quick Actions */}
                <Grid container spacing={3} sx={{ mb: 6 }}>
                    <Grid item xs={12} md={4}>
                        <Card sx={{ 
                            borderRadius: 4,
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            transition: 'transform 0.3s',
                            '&:hover': {
                                transform: 'translateY(-5px)',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                            }
                        }}>
                            <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{
                                    width: 56,
                                    height: 56,
                                    bgcolor: alpha('#2563eb', 0.1),
                                    borderRadius: 2,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <HistoryIcon sx={{ color: '#2563eb', fontSize: 28 }} />
                                </Box>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                        Track by Order Number
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#6b7280' }}>
                                        Use your 10-digit order number
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card sx={{ 
                            borderRadius: 4,
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            transition: 'transform 0.3s',
                            '&:hover': {
                                transform: 'translateY(-5px)',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                            }
                        }}>
                            <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{
                                    width: 56,
                                    height: 56,
                                    bgcolor: alpha('#8b5cf6', 0.1),
                                    borderRadius: 2,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <QrIcon sx={{ color: '#8b5cf6', fontSize: 28 }} />
                                </Box>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                        Scan QR Code
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#6b7280' }}>
                                        Scan the QR code on your receipt
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card sx={{ 
                            borderRadius: 4,
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            transition: 'transform 0.3s',
                            '&:hover': {
                                transform: 'translateY(-5px)',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                            }
                        }}>
                            <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{
                                    width: 56,
                                    height: 56,
                                    bgcolor: alpha('#f59e0b', 0.1),
                                    borderRadius: 2,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <SupportIcon sx={{ color: '#f59e0b', fontSize: 28 }} />
                                </Box>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                        Need Assistance?
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#6b7280' }}>
                                        Contact our support team
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Recent Orders Section */}
                <Box sx={{ mb: 6 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#1f2937' }}>
                            Your Recent Orders
                        </Typography>
                        <Button 
                            endIcon={<ArrowForwardIcon />}
                            sx={{ 
                                color: '#2563eb',
                                fontWeight: 600,
                                textTransform: 'none'
                            }}
                        >
                            View All Orders
                        </Button>
                    </Box>
                    
                    <Grid container spacing={3}>
                        {recentOrders.map((order) => (
                            <Grid item xs={12} md={4} key={order.id}>
                                <Card 
                                    sx={{ 
                                        borderRadius: 4,
                                        boxShadow: '0 5px 20px rgba(0,0,0,0.03)',
                                        transition: 'all 0.3s',
                                        cursor: 'pointer',
                                        '&:hover': {
                                            boxShadow: '0 15px 35px rgba(0,0,0,0.08)',
                                            transform: 'translateY(-3px)',
                                            borderColor: '#2563eb'
                                        },
                                        border: '1px solid',
                                        borderColor: 'rgba(0,0,0,0.06)'
                                    }}
                                    onClick={() => navigate(`/track/${order.id}`)}
                                >
                                    <CardContent sx={{ p: 3 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                            <Box>
                                                <Typography variant="caption" sx={{ color: '#6b7280' }}>
                                                    Order Number
                                                </Typography>
                                                <Typography variant="subtitle1" sx={{ 
                                                    fontWeight: 700, 
                                                    fontFamily: 'monospace',
                                                    color: '#2563eb'
                                                }}>
                                                    {order.id}
                                                </Typography>
                                            </Box>
                                            <Chip
                                                size="small"
                                                icon={getStatusIcon(order.status)}
                                                label={order.status.toUpperCase()}
                                                sx={{
                                                    bgcolor: alpha(getStatusColor(order.status), 0.1),
                                                    color: getStatusColor(order.status),
                                                    fontWeight: 600,
                                                    fontSize: '11px'
                                                }}
                                            />
                                        </Box>
                                        <Divider sx={{ my: 1.5 }} />
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Box>
                                                <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>
                                                    Order Date
                                                </Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                    {order.date}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>
                                                    Total
                                                </Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 700, color: '#2563eb' }}>
                                                    {order.amount}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>
                                                    Items
                                                </Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                    {order.items}
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            size="small"
                                            sx={{ 
                                                mt: 2, 
                                                borderRadius: 2,
                                                borderColor: '#e5e7eb',
                                                color: '#374151',
                                                '&:hover': {
                                                    borderColor: '#2563eb',
                                                    bgcolor: alpha('#2563eb', 0.05)
                                                }
                                            }}
                                        >
                                            Track Order
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Features Section */}
                <Box sx={{ py: 6 }}>
                    <Typography variant="h4" sx={{ 
                        fontWeight: 800, 
                        color: '#1f2937', 
                        textAlign: 'center',
                        mb: 4
                    }}>
                        Why Track with TrackMaster?
                    </Typography>
                    <Grid container spacing={4}>
                        <Grid item xs={12} md={3}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Box sx={{
                                    width: 80,
                                    height: 80,
                                    bgcolor: alpha('#2563eb', 0.1),
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px'
                                }}>
                                    <SpeedIcon sx={{ fontSize: 40, color: '#2563eb' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                    Real-Time Updates
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                                    Get live tracking updates at every stage of your shipment
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={3}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Box sx={{
                                    width: 80,
                                    height: 80,
                                    bgcolor: alpha('#8b5cf6', 0.1),
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px'
                                }}>
                                    <SecurityIcon sx={{ fontSize: 40, color: '#8b5cf6' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                    Secure & Private
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                                    Your order information is always encrypted and protected
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={3}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Box sx={{
                                    width: 80,
                                    height: 80,
                                    bgcolor: alpha('#f59e0b', 0.1),
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px'
                                }}>
                                    <SupportIcon sx={{ fontSize: 40, color: '#f59e0b' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                    24/7 Support
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                                    Our customer service team is always here to help
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={3}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Box sx={{
                                    width: 80,
                                    height: 80,
                                    bgcolor: alpha('#10b981', 0.1),
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px'
                                }}>
                                    <HistoryIcon sx={{ fontSize: 40, color: '#10b981' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                    Full History
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                                    Access complete tracking history for all your orders
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
};

export default CustomerOrderLanding;