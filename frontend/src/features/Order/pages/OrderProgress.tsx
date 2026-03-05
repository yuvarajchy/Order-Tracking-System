import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
  Stepper,
  Step,
  StepLabel,
  Avatar,
  Stack,
  useTheme,
} from '@mui/material';
import {
  LocalShipping as ShippingIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Inventory as InventoryIcon,
  Schedule as ScheduleIcon
} from '@mui/icons-material';

interface Props {
  activeStep?: any;
  order?: any;
}

const OrderProgress: React.FC<Props> = (props) => {
  const theme = useTheme();

  const statusSteps = [
    {
      label: 'Pending',
      description: 'Order has been placed and is awaiting confirmation',
      icon: <PendingIcon />,
      color: theme.palette.warning.main
    },
    {
      label: 'Confirmed',
      description: 'Order has been confirmed',
      icon: <CheckCircleIcon />,
      color: theme.palette.info.main
    },
    {
      label: 'Processing',
      description: 'Order is being processed and packed',
      icon: <InventoryIcon />,
      color: theme.palette.primary.main
    },
    {
      label: 'Shipped',
      description: 'Order has been shipped and is on its way',
      icon: <ShippingIcon />,
      color: theme.palette.secondary.main
    },
    {
      label: 'Delivered',
      description: 'Order has been delivered and payment verified successfully',
      icon: <CheckCircleIcon />,
      color: theme.palette.success.main
    },
  ];

  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          bgcolor: 'white'
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
            <ShippingIcon sx={{ color: theme.palette.primary.main }} />
            Order Progress
          </Typography>
          <Chip
            icon={<ScheduleIcon />}
            label={`Est. Delivery: ${new Date(props.order.estimated_delivery).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric'
            })}`}
            sx={{ bgcolor: '#eff6ff', color: '#2563eb', borderRadius: 1.5 }}
          />
        </Stack>

        <Stepper activeStep={props.activeStep} alternativeLabel sx={{ mb: 4 }}>
          {statusSteps.map((step, index) => (
            <Step key={step.label} completed={index <= props.activeStep}>
              <StepLabel
                StepIconComponent={() => (
                  <Avatar
                    sx={{
                      bgcolor: index <= props.activeStep ? step.color : '#e5e7eb', // active + previous colored
                      color: index <= props.activeStep ? '#fff' : '#9ca3af',
                      width: 40,
                      height: 40,
                    }}
                  >
                    {step.icon}
                  </Avatar>
                )}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 1 }}>
                  {step.label}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {step.description}
                </Typography>
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>
    </Box>
  )
}

export default OrderProgress;