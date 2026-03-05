import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import Grid from '@mui/material/Grid';
import Button from 'components/Button/Button';
import { STORAGE_KEY } from 'globalConstants/rootConstants';
import { useAppDispatch } from 'hooks/useStore';
import { useState } from 'react';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { boxStyles, containerStyles } from './styles';
import { IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import logo from '../../../assets/Order_Track_Logo.png';
import { storeLoginTimestamp } from '../../../utils/auth';
import { login } from 'store/slices/loginSlice';
interface Props {
}

const loginInitialValues = {
  email: '',
  password: '',
}
const clearBrowserCache = () => {
  localStorage.clear();
  sessionStorage.clear();

  document.cookie.split(";").forEach((cookie) => {
    const [name] = cookie.split("=");
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  });
};

const LoginPage = (props: Props) => {

  const [initialData, setInitialData] = useState<typeof loginInitialValues>({
    ...loginInitialValues,
  });

  const [isLoader, setIsLoader] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };
  const handleChange = (event: any) => {
    const { name, value } = event.target;
    setInitialData({ ...initialData, [name]: value });
  }

  const handleSubmit = async () => {
    setIsLoader(true);
    const formData = new FormData();
    formData.append("email", initialData.email);
    formData.append("password", initialData.password);

    try {
      const action = await dispatch(login(formData));
      clearBrowserCache();
      const response = action.payload;
      localStorage.setItem(STORAGE_KEY, response?.message.access || '');
      storeLoginTimestamp();
      localStorage.setItem('username', response?.message.username || '');
      localStorage.setItem('email', response?.message.email || '');
      localStorage.setItem('userID', response?.message.userID || '');
      // localStorage.setItem('access',)
      setIsLoader(false);
      console.log({response})
      if (response.message.status === 200) {
        toast.success(response.message.message);
        navigate('/orders');
      } else if (response.code === 'UNAUTHORIZED') {
        toast.error(response.message.error);
      }
    } catch (error) {
      setIsLoader(false);
      toast.error('Failed to login. Please try again.');
    }
  }

  return (
    <Container component="main" maxWidth="xs"
      sx={containerStyles} className="login-page">
      <CssBaseline />
      <Box
        sx={boxStyles}>
        <Box
          component="img"
          src={logo}
          alt="Order Tracking System Logo"
          sx={{
            width: 300,
            marginRight: 0,
          }}
        />
        <ValidatorForm onSubmit={handleSubmit} style={{ width: '100%' }} autoComplete="off">
          <TextValidator
            label="Email"
            onChange={handleChange}
            name="email"
            value={initialData.email}
            validators={['required']}
            errorMessages={['This field is required']}
            sx={{ width: '100%', mt: 3, p: 0 }}
            variant="filled"
            InputLabelProps={{
              sx: {
                padding: 0,
              },
            }}
          />
          <TextValidator
            label="Password"
            onChange={handleChange}
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={initialData.password}
            validators={['required']}
            errorMessages={['This field is required']}
            variant="filled"
            sx={{ width: '100%', mt: 2, p: 0 }}
            InputLabelProps={{
              sx: {
                padding: 0,
              },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <Grid sx={{ mt: 2 }}>
            <Button
              type="submit"
              name="LOGIN"
              variant='contained'
              fullWidth
              loading={isLoader}
              disabled={isLoader}
            />
          </Grid>
        </ValidatorForm>
        {/* <Grid container sx={{ mt: 2 }} className="intuit-account">
          <Button
            type="submit"
            name="Login with Intuit Account"
            variant='contained'
            fullWidth
            onClick={handleIntuit}
            loading={isIntuitLoader}
            disabled={isIntuitLoader}
          />
        </Grid> */}
        
      </Box>
    </Container>
  );
}

export default LoginPage;