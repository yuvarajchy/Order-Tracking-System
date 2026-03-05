import React from 'react';
import {
  Box,
  Paper,
  Typography,
  useTheme,
} from '@mui/material';
import {
  LocalShipping as ShippingIcon,
  DateRange as DateIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Pending as PendingIcon,
  Inventory as InventoryIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';
import { Timeline, TimelineItem, TimelineSeparator, TimelineDot, TimelineConnector, TimelineContent } from '@mui/lab';
import { useAppDispatch, useAppSelector } from 'hooks/useStore';
import { shallowEqual } from 'react-redux';

interface Props {
  activeStep?: any;
  orderTracking?: any;
}

const Tracking = (props: Props) => {
  const theme = useTheme();

  const [ordersListById] = useAppSelector(
    (state) => [
      state.ordersByIdReducers.ordersListById
    ],
    shallowEqual
  );

  const trackingData = props.orderTracking ?? ordersListById?.tracking ?? [];

  const activeStep = props.activeStep ?? trackingData.length - 1;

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
      pending: <PendingIcon />,
      confirmed: <CheckCircleIcon />,
      processing: <InventoryIcon />,
      shipped: <ShippingIcon />,
      delivered: <CheckCircleIcon />,
      cancelled: <CancelIcon />,
    };
    return icons[status] || <PendingIcon />;
  };

  return (
    <Box>
      <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <ShippingIcon sx={{ color: theme.palette.primary.main }} />
          Tracking History
        </Typography>

        <Timeline position="right" sx={{ p: 0 }}>
          {trackingData.map((track: any, index: any) => (
            <TimelineItem key={track.id}>
              <TimelineSeparator>
                <TimelineDot color={getStatusColor(track.status)} sx={{ p: 1 }}>
                  {getStatusIcon(track.status)}
                </TimelineDot>
                {index < trackingData.length - 1 && (
                  <TimelineConnector sx={{ bgcolor: index < activeStep ? theme.palette.primary.main : '#e5e7eb' }} />
                )}
              </TimelineSeparator>
              <TimelineContent sx={{ py: '12px', px: 2 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    bgcolor: index === trackingData.length - 1 ? '#eff6ff' : 'transparent',
                    border: '1px solid',
                    borderColor: index === trackingData.length - 1 ? '#bfdbfe' : 'transparent',
                    borderRadius: 2
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, textTransform: 'uppercase', mb: 0.5 }}>
                    {track.status}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    {track.description}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <LocationIcon sx={{ fontSize: 14, color: '#6b7280' }} />
                      <Typography variant="caption" color="textSecondary">
                        {track.location}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <DateIcon sx={{ fontSize: 14, color: '#6b7280' }} />
                      <Typography variant="caption" color="textSecondary">
                        {new Date(track.created_at).toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Paper>
    </Box>
  )
}

export default Tracking;