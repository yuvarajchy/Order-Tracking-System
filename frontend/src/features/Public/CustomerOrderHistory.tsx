// CustomerOrderHistory.tsx
// Customer's complete order history page
import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Button,
    TextField,
    InputAdornment,
    IconButton,
    Avatar,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    Pagination,
    Stack,
    Divider,
    alpha,
    useTheme
} from '@mui/material';
import {
    Search as SearchIcon,
    LocalShipping as ShippingIcon,
    CheckCircle as CheckCircleIcon,
    Pending as PendingIcon,
    Inventory as InventoryIcon,
    Receipt as ReceiptIcon,
    Visibility as VisibilityIcon,
    FilterList as FilterIcon,
    Download as DownloadIcon,
    ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const CustomerOrderHistory: React.FC = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    // Mock customer order history
    const customerOrders = [
        { 
            id: 'ORD-2026-001', 
            date: '2026-02-11', 
            status: 'delivered', 
            total: 234.50,
            items: 3,
            products: ['Wireless Headphones', 'Smart Watch', 'Phone Case'],
            tracking: 'FDX-7894561230'
        },
        { 
            id: 'ORD-2026-002', 
            date: '2026-02-10', 
            status: 'shipped', 
            total: 567.80,
            items: 2,
            products: ['Gaming Mouse', 'Mechanical Keyboard'],
            tracking: 'UPS-1234567890'
        },
        { 
            id: 'ORD-2026-003', 
            date: '2026-02-09', 
            status: 'processing', 
            total: 1299.99,
            items: 1,
            products: ['MacBook Pro 14"'],
            tracking: 'FDX-4567891230'
        },
        { 
            id: 'ORD-2026-004', 
            date: '2026-02-08', 
            status: 'delivered', 
            total: 89.99,
            items: 2,
            products: ['USB-C Hub', 'Phone Case'],
            tracking: 'USPS-9876543210'
        },
        { 
            id: 'ORD-2026-005', 
            date: '2026-02-07', 
            status: 'cancelled', 
            total: 499.99,
            items: 1,
            products: ['Tablet Mini'],
            tracking: null
        },
    ];

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'delivered': return '#10b981';
            case 'shipped': return '#f59e0b';
            case 'processing': return '#8b5cf6';
            case 'pending': return '#f59e0b';
            case 'cancelled': return '#ef4444';
            default: return '#6b7280';
        }
    };

    const getStatusIcon = (status: string) => {
        switch(status) {
            case 'delivered': return <CheckCircleIcon sx={{ fontSize: 16 }} />;
            case 'shipped': return <ShippingIcon sx={{ fontSize: 16 }} />;
            case 'processing': return <InventoryIcon sx={{ fontSize: 16 }} />;
            case 'pending': return <PendingIcon sx={{ fontSize: 16 }} />;
            case 'cancelled': return <PendingIcon sx={{ fontSize: 16 }} />;
            default: return <ReceiptIcon sx={{ fontSize: 16 }} />;
        }
    };

    const filteredOrders = customerOrders.filter(order => {
        if (filter !== 'all' && order.status !== filter) return false;
        if (search && !order.id.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    });

    return (
        <Box sx={{ 
            minHeight: '100vh', 
            bgcolor: '#f9fafc',
            py: 4
        }}>
            <Container maxWidth="lg">
                {/* Header */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                    <IconButton 
                        onClick={() => navigate('/tracking')}
                        sx={{ 
                            bgcolor: 'white',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                            '&:hover': { bgcolor: '#f3f4f6' }
                        }}
                    >
                        <ArrowBackIcon />
                    </IconButton>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#1f2937' }}>
                            Order History
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#6b7280' }}>
                            View and track all your orders
                        </Typography>
                    </Box>
                </Box>

                {/* Filters */}
                <Paper 
                    elevation={0}
                    sx={{ 
                        p: 3, 
                        mb: 4, 
                        borderRadius: 4,
                        border: '1px solid',
                        borderColor: 'rgba(0,0,0,0.06)',
                        display: 'flex',
                        gap: 2,
                        flexWrap: 'wrap'
                    }}
                >
                    <TextField
                        placeholder="Search by order number"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        sx={{
                            flex: 1,
                            minWidth: 250,
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 3,
                                bgcolor: '#f9fafb'
                            }
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: '#9ca3af' }} />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <FormControl sx={{ minWidth: 180 }}>
                        <InputLabel>Filter by Status</InputLabel>
                        <Select
                            value={filter}
                            label="Filter by Status"
                            onChange={(e) => setFilter(e.target.value)}
                            sx={{ borderRadius: 3 }}
                        >
                            <MenuItem value="all">All Orders</MenuItem>
                            <MenuItem value="pending">Pending</MenuItem>
                            <MenuItem value="processing">Processing</MenuItem>
                            <MenuItem value="shipped">Shipped</MenuItem>
                            <MenuItem value="delivered">Delivered</MenuItem>
                            <MenuItem value="cancelled">Cancelled</MenuItem>
                        </Select>
                    </FormControl>
                    <Button
                        variant="outlined"
                        startIcon={<DownloadIcon />}
                        sx={{ 
                            borderRadius: 3,
                            px: 3,
                            borderColor: '#e5e7eb',
                            color: '#374151'
                        }}
                    >
                        Export
                    </Button>
                </Paper>

                {/* Orders Table */}
                <TableContainer 
                    component={Paper} 
                    elevation={0}
                    sx={{ 
                        borderRadius: 4,
                        border: '1px solid',
                        borderColor: 'rgba(0,0,0,0.06)',
                        overflow: 'hidden'
                    }}
                >
                    <Table>
                        <TableHead>
                            <TableRow sx={{ bgcolor: '#f9fafb' }}>
                                <TableCell sx={{ fontWeight: 700 }}>Order Number</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Items</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Total</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Tracking #</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredOrders.map((order) => (
                                <TableRow 
                                    key={order.id}
                                    hover
                                    sx={{ 
                                        '&:hover': { bgcolor: '#f9fafb' },
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => navigate(`/track/${order.id}`)}
                                >
                                    <TableCell>
                                        <Typography 
                                            variant="body2" 
                                            sx={{ 
                                                fontWeight: 700, 
                                                fontFamily: 'monospace',
                                                color: '#2563eb'
                                            }}
                                        >
                                            {order.id}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        {new Date(order.date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </TableCell>
                                    <TableCell>
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                {order.items} {order.items === 1 ? 'item' : 'items'}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: '#6b7280' }}>
                                                {order.products.join(', ').substring(0, 30)}...
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                            ${order.total.toFixed(2)}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            size="small"
                                            icon={getStatusIcon(order.status)}
                                            label={order.status.toUpperCase()}
                                            sx={{
                                                bgcolor: alpha(getStatusColor(order.status), 0.1),
                                                color: getStatusColor(order.status),
                                                fontWeight: 600,
                                                fontSize: '11px',
                                                '& .MuiChip-icon': {
                                                    color: getStatusColor(order.status)
                                                }
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        {order.tracking ? (
                                            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
                                                {order.tracking}
                                            </Typography>
                                        ) : (
                                            <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                                                Not available
                                            </Typography>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            startIcon={<VisibilityIcon />}
                                            sx={{ 
                                                borderRadius: 2,
                                                borderColor: '#e5e7eb',
                                                color: '#374151',
                                                '&:hover': {
                                                    borderColor: '#2563eb',
                                                    bgcolor: alpha('#2563eb', 0.05)
                                                }
                                            }}
                                        >
                                            Track
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Pagination */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
                    <Pagination 
                        count={5} 
                        color="primary" 
                        shape="rounded"
                        sx={{
                            '& .MuiPaginationItem-root': {
                                borderRadius: 2,
                            }
                        }}
                    />
                </Box>
            </Container>
        </Box>
    );
};

export default CustomerOrderHistory;