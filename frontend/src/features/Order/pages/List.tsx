import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Avatar,
  Stack,
  Tooltip,
  Fade,
  Zoom,
  ListItem,
} from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as VisibilityIcon,
  Add as AddIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  ShoppingBag as ShoppingBagIcon,
  LocalShipping as LocalShippingIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Pending as PendingIcon,
  Inventory as InventoryIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  MoreVert as MoreVertIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  InsertEmoticonRounded,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from 'hooks/useStore';
import { shallowEqual } from 'react-redux';
import { deleteOrder, listOrder } from 'store/slices/orderSlice';
import { useNavigate } from 'react-router-dom';
import { listAllOrderById } from 'store/slices/orderByIdSlice';
import useDeleteConfirmation from 'hooks/useDeleteConfirmation';
import ConfirmationModal from 'components/UI/ConfirmationModal';

const OrderList: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const navigate = useNavigate();
  const { editId, modal, toggleModal, handleDeleteClick, resetDeleteData } = useDeleteConfirmation();

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(listOrder());
  }, [dispatch]);

  const [ordersList, listOrderLoading] = useAppSelector(
    (state) => [
      state.orderReducers.ordersList,
      state.orderReducers.listOrderLoading
    ],
    shallowEqual
  );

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

  const getStatusIcon = (status: string) => {
    const icons: Record<string, React.ReactNode> = {
      pending: <PendingIcon fontSize="small" />,
      confirmed: <CheckCircleIcon fontSize="small" />,
      processing: <InventoryIcon fontSize="small" />,
      shipped: <LocalShippingIcon fontSize="small" />,
      delivered: <CheckCircleIcon fontSize="small" />,
      cancelled: <CancelIcon fontSize="small" />,
    };
    return icons[status] || <PendingIcon fontSize="small" />;
  };

  const orders = ordersList?.orders ?? [];
  const statsData = ordersList?.stats ?? {
    total_last_month: 0,
    total_revenue_last_month: 0,
    pending_status: 0,
    delivered_status: 0,
  };

  const formattedOrders = orders.map((order: any) => ({
    ...order,
    total_amount: Number(order.total_amount),
    items_count: order.items?.length ?? 0,
  }));

  const filteredOrders = formattedOrders.filter((order: any) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      order.order_number.toLowerCase().includes(search) ||
      order.customer_name.toLowerCase().includes(search) ||
      order.customer_email.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === 'all' || order.status === statusFilter;

    const orderDate = new Date(order.created_at);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);

    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay()); // Sunday start
    weekStart.setHours(0, 0, 0, 0);

    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

    let matchesDate = true;

    if (dateRange === 'today') {
      matchesDate = orderDate >= today;
    } else if (dateRange === 'yesterday') {
      matchesDate = orderDate >= yesterday && orderDate < today;
    } else if (dateRange === 'week') {
      matchesDate = orderDate >= weekStart;
    } else if (dateRange === 'month') {
      matchesDate = orderDate >= monthStart;
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  const stats = {
    total: formattedOrders.length,
    pending: statsData.pending_status,
    delivered: statsData.delivered_status,
    revenue: Number(statsData.total_revenue_last_month),
  };

  const handleViewDetails = (id: number) => {
    dispatch(listAllOrderById(id));
    navigate(`/order-details/${id}`);
  }

  const handleTrackOrder = (id: number) => {
    dispatch(listAllOrderById(id));
    navigate(`/track-order/${id}`);
  }

  const handleDeleteOrder = async () => {
    try {
      const action = await dispatch(deleteOrder({ id: editId }));
      const response = action.payload;
      console.log({ response })
      toggleModal();
      resetDeleteData();
      if (response.message.status === 200) {
        dispatch(listOrder())
      }
      toast.success(response.message.message);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEditOrder = (order: any) => {
    navigate(`/create-orders/${order.id}`);
    dispatch(listAllOrderById(order.id));
  };

  return (
    <Box sx={{ p: 0 }}>
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 4
      }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Orders Management
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Manage and track all your orders in one place
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            sx={{ borderRadius: 2 }}
          >
            Export
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ borderRadius: 2, px: 3 }}
            onClick={() => navigate('/create-orders')}
          >
            Create Order
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Zoom in={true} style={{ transitionDelay: '100ms' }}>
            <Card elevation={0} sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 24px -8px rgba(0,0,0,0.1)',
              }
            }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography color="textSecondary" variant="overline" sx={{ fontSize: '0.75rem' }}>
                      Total Orders
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
                      {stats.total}
                    </Typography>
                    <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                      <CheckCircleIcon fontSize="inherit" />
                      From last month
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: '#e6f0ff', color: '#2563eb', width: 56, height: 56 }}>
                    <ShoppingBagIcon />
                  </Avatar>
                </Stack>
              </CardContent>
            </Card>
          </Zoom>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Zoom in={true} style={{ transitionDelay: '200ms' }}>
            <Card elevation={0} sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 24px -8px rgba(0,0,0,0.1)',
              }
            }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography color="textSecondary" variant="overline" sx={{ fontSize: '0.75rem' }}>
                      Total Revenue
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5, color: '#059669' }}>
                      ${stats.revenue.toLocaleString()}
                    </Typography>
                    <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                      <CheckCircleIcon fontSize="inherit" />
                      From last month
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: '#ecfdf5', color: '#10b981', width: 56, height: 56 }}>
                    <ShoppingBagIcon />
                  </Avatar>
                </Stack>
              </CardContent>
            </Card>
          </Zoom>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Zoom in={true} style={{ transitionDelay: '300ms' }}>
            <Card elevation={0} sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 24px -8px rgba(0,0,0,0.1)',
              }
            }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography color="textSecondary" variant="overline" sx={{ fontSize: '0.75rem' }}>
                      Pending Orders
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5, color: '#f59e0b' }}>
                      {stats.pending}
                    </Typography>
                    <Typography variant="caption" color="warning.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                      <PendingIcon fontSize="inherit" />
                      Needs attention
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: '#fffbeb', color: '#f59e0b', width: 56, height: 56 }}>
                    <PendingIcon />
                  </Avatar>
                </Stack>
              </CardContent>
            </Card>
          </Zoom>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Zoom in={true} style={{ transitionDelay: '400ms' }}>
            <Card elevation={0} sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 24px -8px rgba(0,0,0,0.1)',
              }
            }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography color="textSecondary" variant="overline" sx={{ fontSize: '0.75rem' }}>
                      Delivered
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5, color: '#10b981' }}>
                      {stats.delivered}
                    </Typography>
                    <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                      <CheckCircleIcon fontSize="inherit" />
                      Completed orders
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: '#ecfdf5', color: '#10b981', width: 56, height: 56 }}>
                    <CheckCircleIcon />
                  </Avatar>
                </Stack>
              </CardContent>
            </Card>
          </Zoom>
        </Grid>
      </Grid>

      {/* Filters Section */}
      <Paper elevation={0} sx={{
        p: 2,
        mb: 3,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        bgcolor: 'white'
      }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              size="medium"
              placeholder="Search by order #, customer name or email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#9ca3af' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 2,
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#e5e7eb'
                  }
                }
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="medium">
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => setStatusFilter(e.target.value)}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="confirmed">Confirmed</MenuItem>
                <MenuItem value="processing">Processing</MenuItem>
                <MenuItem value="shipped">Shipped</MenuItem>
                <MenuItem value="delivered">Delivered</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="medium">
              <InputLabel>Date Range</InputLabel>
              <Select
                value={dateRange}
                label="Date Range"
                onChange={(e) => setDateRange(e.target.value)}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="all">All Time</MenuItem>
                <MenuItem value="today">Today</MenuItem>
                <MenuItem value="yesterday">Yesterday</MenuItem>
                <MenuItem value="week">This Week</MenuItem>
                <MenuItem value="month">This Month</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          {/* <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<RefreshIcon />}
              sx={{ borderRadius: 2, height: 56 }}
            >
              Reset
            </Button>
          </Grid>
          <Grid item xs={12} md={2}>
            <Badge badgeContent={3} color="primary">
              <Button
                fullWidth
                variant="outlined"
                startIcon={<FilterIcon />}
                sx={{ borderRadius: 2, height: 56 }}
              >
                More Filters
              </Button>
            </Badge>
          </Grid> */}
        </Grid>
      </Paper>

      {/* Orders Table */}
      <Paper elevation={0} sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        overflow: 'hidden',
        bgcolor: 'white'
      }}>
        <Box sx={{
          p: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}>
          <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
            <ShoppingBagIcon sx={{ color: '#3b82f6' }} />
            All Orders
            <Chip
              label={`${filteredOrders.length} orders`}
              size="small"
              sx={{ ml: 1, bgcolor: '#f3f4f6', borderRadius: 1 }}
            />
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Print">
              <IconButton size="small">
                <PrintIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Export">
              <IconButton size="small">
                <DownloadIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{
                bgcolor: '#f9fafb',
                '& th': {
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: '#374151',
                  py: 1.5
                }
              }}>
                <TableCell>Order Number</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Items</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredOrders
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item) => (
                  <Fade in={true} key={item.id}>
                    <TableRow
                      hover
                      sx={{
                        cursor: 'pointer',
                        '&:hover': {
                          bgcolor: '#f9fafb',
                        },
                        '& td': { py: 1.5 },
                        ...(selectedRow === item.id && {
                          bgcolor: '#eff6ff',
                          '&:hover': { bgcolor: '#eff6ff' }
                        })
                      }}
                      onClick={() => setSelectedRow(item.id)}
                    >
                      <TableCell>
                        <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600, color: '#2563eb' }}>
                          {item.order_number}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar sx={{ width: 36, height: 36, bgcolor: '#e6f0ff', color: '#2563eb' }}>
                            {item.customer_name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {item.customer_name}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              {item.customer_email}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#059669' }}>
                          ₨ {Number(item.total_amount).toFixed(2)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={item.status.toUpperCase()}
                          color={getStatusColor(item.status)}
                          // icon={getStatusIcon(order.status)}
                          sx={{
                            fontWeight: 500,
                            borderRadius: 1.5,
                            minWidth: 90,
                            '& .MuiChip-icon': { fontSize: 16 }
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={`${item.items_count} items`}
                          sx={{ bgcolor: '#f3f4f6', borderRadius: 1 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2">
                            {new Date(item.created_at).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {new Date(item.created_at).toLocaleTimeString()}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Stack direction="row" spacing={1} justifyContent="center">
                          <Tooltip title="View Details" arrow>
                            <IconButton
                              size="small"
                              sx={{
                                color: '#3b82f6',
                                '&:hover': { bgcolor: '#eff6ff' }
                              }}
                              onClick={() => handleViewDetails(item.id)}
                            >
                              <VisibilityIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Track Order" arrow>
                            <IconButton
                              size="small"
                              sx={{
                                color: '#8b5cf6',
                                '&:hover': { bgcolor: '#f5f3ff' }
                              }}
                              onClick={() => handleTrackOrder(item.id)}
                            >
                              <LocalShippingIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Update Order" arrow>
                            <span>
                              <IconButton
                                size="small"
                                sx={{
                                  color: '#4c00ff',
                                  '&:hover': item.status === 'pending' ? { bgcolor: '#f5f3ff' } : {},
                                  cursor: item.status === 'pending' ? 'pointer' : 'not-allowed',
                                }}
                                onClick={() => item.status === 'pending' && handleEditOrder(item)}
                                disabled={item.status !== 'pending'}
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </span>
                          </Tooltip>
                          <Tooltip title="Delete Order" arrow>
                            <IconButton
                              size="small"
                              sx={{
                                color: '#ae1e1e',
                                '&:hover': { bgcolor: '#f3f4f6' }
                              }}
                              onClick={() => handleDeleteClick(item.id)}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  </Fade>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredOrders.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            borderTop: '1px solid',
            borderColor: 'divider',
            '& .MuiTablePagination-select': {
              borderRadius: 1,
            }
          }}
        />
        <ConfirmationModal
          open={modal}
          handleModal={toggleModal}
          handleConfirmClick={() => handleDeleteOrder()}
        />
      </Paper>
    </Box>
  );
};

export default OrderList;