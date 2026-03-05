import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  Avatar,
  LinearProgress,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Stack,
  Divider,
  useTheme,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  ShoppingCart as OrdersIcon,
  AttachMoney as RevenueIcon,
  People as CustomersIcon,
  LocalShipping as ShippingIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Cancel as CancelIcon,
  MoreVert as MoreVertIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
} from '@mui/icons-material';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const Dashboard: React.FC = () => {
  const theme = useTheme();

  // Mock data
  const statsData = [
    { 
      title: 'Total Orders', 
      value: '1,234', 
      change: '+12.3%', 
      trend: 'up',
      icon: <OrdersIcon />, 
      color: '#3b82f6',
      bgColor: '#eff6ff'
    },
    { 
      title: 'Total Revenue', 
      value: '$45,678', 
      change: '+8.2%', 
      trend: 'up',
      icon: <RevenueIcon />, 
      color: '#10b981',
      bgColor: '#ecfdf5'
    },
    { 
      title: 'Active Customers', 
      value: '567', 
      change: '+5.7%', 
      trend: 'up',
      icon: <CustomersIcon />, 
      color: '#f59e0b',
      bgColor: '#fffbeb'
    },
    { 
      title: 'Pending Orders', 
      value: '89', 
      change: '-2.4%', 
      trend: 'down',
      icon: <PendingIcon />, 
      color: '#ef4444',
      bgColor: '#fef2f2'
    },
  ];

  const orderStatusData = [
    { name: 'Pending', value: 30, color: '#f59e0b' },
    { name: 'Processing', value: 25, color: '#3b82f6' },
    { name: 'Shipped', value: 20, color: '#8b5cf6' },
    { name: 'Delivered', value: 15, color: '#10b981' },
    { name: 'Cancelled', value: 10, color: '#ef4444' },
  ];

  const weeklyOrders = [
    { day: 'Mon', orders: 45 },
    { day: 'Tue', orders: 52 },
    { day: 'Wed', orders: 48 },
    { day: 'Thu', orders: 61 },
    { day: 'Fri', orders: 55 },
    { day: 'Sat', orders: 40 },
    { day: 'Sun', orders: 35 },
  ];

  const recentOrders = [
    { id: 'ORD-001', customer: 'John Smith', amount: '$234.50', status: 'Delivered', date: '2026-02-11' },
    { id: 'ORD-002', customer: 'Sarah Johnson', amount: '$567.80', status: 'Shipped', date: '2026-02-11' },
    { id: 'ORD-003', customer: 'Michael Brown', amount: '$123.45', status: 'Processing', date: '2026-02-10' },
    { id: 'ORD-004', customer: 'Emily Davis', amount: '$890.00', status: 'Pending', date: '2026-02-10' },
    { id: 'ORD-005', customer: 'Robert Wilson', amount: '$432.10', status: 'Delivered', date: '2026-02-09' },
  ];

  const topProducts = [
    { name: 'Wireless Headphones', sales: 234, revenue: '$23,400' },
    { name: 'Smart Watch', sales: 189, revenue: '$37,800' },
    { name: 'Laptop Pro', sales: 156, revenue: '$234,000' },
    { name: 'Tablet Mini', sales: 145, revenue: '$72,500' },
    { name: 'Gaming Mouse', sales: 134, revenue: '$8,710' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Delivered': return 'success';
      case 'Shipped': return 'info';
      case 'Processing': return 'primary';
      case 'Pending': return 'warning';
      case 'Cancelled': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Dashboard Overview
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Welcome back, John! Here's what's happening with your orders today.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<TrendingUpIcon />}>
            Export Report
          </Button>
          <Button variant="contained">
            Create Order
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsData.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card elevation={0} sx={{ 
              border: '1px solid', 
              borderColor: 'divider', 
              borderRadius: 3,
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: theme.shadows[4],
              }
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Avatar sx={{ bgcolor: stat.bgColor, color: stat.color, width: 48, height: 48 }}>
                    {stat.icon}
                  </Avatar>
                  <Chip 
                    label={stat.change}
                    size="small"
                    icon={stat.trend === 'up' ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
                    sx={{ 
                      bgcolor: stat.trend === 'up' ? '#ecfdf5' : '#fef2f2',
                      color: stat.trend === 'up' ? '#10b981' : '#ef4444',
                      '& .MuiChip-icon': { color: 'inherit' }
                    }}
                  />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {stat.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Weekly Orders
                </Typography>
                <IconButton size="small">
                  <MoreVertIcon />
                </IconButton>
              </Box>
              <Box sx={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={weeklyOrders}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="orders" fill={theme.palette.primary.main} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Order Status
                </Typography>
                <IconButton size="small">
                  <MoreVertIcon />
                </IconButton>
              </Box>
              <Box sx={{ width: '100%', height: 250, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={orderStatusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {orderStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box sx={{ mt: 2 }}>
                {orderStatusData.map((item, index) => (
                  <Box key={index} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: item.color }} />
                      <Typography variant="body2">{item.name}</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.value}%</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Orders & Top Products */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Recent Orders
                </Typography>
                <Button size="small" color="primary">
                  View All
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ '& th': { bgcolor: 'transparent', fontWeight: 600 } }}>
                      <TableCell>Order ID</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id} hover>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                            {order.id}
                          </Typography>
                        </TableCell>
                        <TableCell>{order.customer}</TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {order.amount}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={order.status} 
                            size="small" 
                            color={getStatusColor(order.status) as any}
                            sx={{ borderRadius: 1, fontWeight: 500 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" color="textSecondary">
                            {order.date}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Top Products
                </Typography>
                <IconButton size="small">
                  <MoreVertIcon />
                </IconButton>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {topProducts.map((product, index) => (
                  <Box key={index}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {product.name}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                        {product.revenue}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <LinearProgress 
                        variant="determinate" 
                        value={(product.sales / 250) * 100} 
                        sx={{ 
                          flex: 1,
                          height: 8,
                          borderRadius: 4,
                          bgcolor: '#e5e7eb',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'][index],
                            borderRadius: 4
                          }
                        }}
                      />
                      <Typography variant="caption" color="textSecondary">
                        {product.sales} units
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
              <Divider sx={{ my: 3 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="textSecondary">
                  Total Products Sold
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  858
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;