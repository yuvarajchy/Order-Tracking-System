import {
  Box,
  BoxProps,
  CardContent,
  Divider,
  SxProps,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import React from 'react';
import EditIcon from '@mui/icons-material/Edit';
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import Button from 'components/Button/Button';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';

interface GeneralCardPropsType {
  title?: any;
  children?: any;
  className?: string;
  componentRef?: any;
  action?: any;
  boxProps?: BoxProps;
  arrowRight?: any;
  arrowLeft?: any;
  back?: any;
  add?: any;
  addLabel?: string;
  backLabel?: string;
  sx?: SxProps<Theme>;
}

const GeneralCard = (props: GeneralCardPropsType) => {

  const componentRef = React.useRef<any>(null);

  return (

    <Box
      ref={componentRef}
      {...props.boxProps}
      sx={{
        borderRadius: '0.5rem',
        backgroundColor: '#FFFFFF',
        filter: 'drop-shadow(0px 5px 25px #f8fafd)',
        boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
        overflow: 'hidden',
        padding: '14px 16px', 
        paddingBottom: "16px !important",
        ...props.sx,
      }}
      {...props.boxProps}
    >
      {/* <CardContent sx={{ padding: '14px 16px', paddingBottom: "16px !important" }}> */}
        <Box>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0px' }}>
              {props.arrowLeft && (
                <Box role="button" onClick={props.arrowLeft}
                  sx={{
                    cursor: 'pointer',
                    marginRight: '5px',
                    background: '#fafafa',
                    padding: '4px 9.5px',
                    borderRadius: '20px',
                    '&:hover': {
                      background: '#e9eef6',
                      '& .MuiSvgIcon-root': {
                        color: '#a1a1a1',
                      },
                    }
                  }} >
                  <ArrowBackIosNewIcon
                    sx={{
                      fontSize: '13px',
                      marginTop: '5px',
                      color: "#a1a1a1",
                      transition: 'color 0.3s ease',
                    }}
                  />
                </Box>
              )}
              {props.title && (
                <Box>
                  <Typography id="transition-modal-title" variant="h6" component="h2" sx={{ fontWeight: '600', fontSize: '14px' }}>
                    {props.title}
                  </Typography>
                </Box>
              )}
            </div>
            <Typography variant="h5" component="div" sx={{ pb: 0, display: 'flex', justifyContent: 'space-between' }}>
              {props.action && (
                <Box role="button" onClick={props.action} sx={{ cursor: 'pointer' }}>
                  <EditIcon />
                </Box>
              )}
              {props.add && !props.back && (
                <Box role="button" onClick={props.add} sx={{ cursor: 'pointer' }}>
                  <Button
                    name={props.addLabel || "Add Form"}
                    variant="outlined"
                    sx={{
                      fontSize: 10
                    }}
                  />
                </Box>
              )}

              {props.back && (
                <Box role="button" onClick={props.back} sx={{ cursor: 'pointer', ml: 0 }}>
                  <Button
                    name={props.backLabel || "Back"}
                    variant="contained"
                  />
                </Box>
              )}

              {/* END BUTTON FOR FORM */}

              {props.arrowRight && !props.arrowLeft && (
                <Box role="button" onClick={props.arrowRight} sx={{ cursor: 'pointer' }}>
                  <Tooltip title="Add " placement="top" arrow>
                    <ArrowCircleRightIcon />
                  </Tooltip>
                </Box>
              )}
            </Typography>
          </div>

          <Typography sx={{ fontSize: 14, mb: 0 }} color="text.secondary" gutterBottom>
            {props.children}
          </Typography>
        </Box>
      {/* </CardContent> */}
    </Box>
  )
}

export default GeneralCard;