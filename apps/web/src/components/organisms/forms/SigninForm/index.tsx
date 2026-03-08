import styled from '@emotion/styled';
import H1 from '../../../atoms/typography/h1';
import Grid from '@mui/material/Grid';
import TextField from '../../../atoms/input/textField';
import Checkbox from '../../../atoms/input/CheckBox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Link from '@mui/material/Link';
import P2 from '../../../atoms/typography/p2';
import Button from '../../../atoms/button';
import HorizontalDivider from '../../../atoms/deviders/HorizontalDivider';
import SvgIcon_Google_colored from '../../../atoms/icons/svgs/google_colored';
import SvgIcon_LinkedIn_colored from '../../../atoms/icons/svgs/linkedIn_colored';
import { Formik, Form, FormikConfig, FormikProps } from 'formik';
import { Alert, IconButton, InputAdornment } from '@mui/material';
import { signinFormSchema } from './formSchema';
import z from 'zod';
import { useState } from 'react';
import SvgIcon_VisibilityOn from '../../../atoms/icons/svgs/visibilityOff';
import SvgIcon_VisibilityOff from '../../../atoms/icons/svgs/visibilityOn';

const Container = styled.section`
  padding: 2rem;
  container-type: inline-size;
  container-name: signin;

  @container signin (width <= 25rem) {
    & #lname-grid-container,
    & #fname-grid-container {
      flex-basis: 100%;
    }
  }

  @media (width <= 28rem) {
    padding: 0.5rem;
  }
`;

type SigninFormProps = object;

type SigninFormData = {
  email: string;
  password: string;
  rememberMe: boolean;
};
const intialValues: SigninFormData = {
  email: '',
  password: '',
  rememberMe: false, // the term condition is not accepted at initial time
};

const SigninForm: React.FC<SigninFormProps> = (_props) => {
  const [alerts] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // handle password showing
  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };
  const handleMouseDownPassword = () => {};
  const handleMouseUpPassword = () => {};

  // this validates form to make sure data are correct
  const validateForm = (values: SigninFormData): { [K in keyof SigninFormData]?: Array<string> } => {
    const result = signinFormSchema.safeParse(values);
    if (result.error) return z.flattenError(result.error).fieldErrors;
    return {};
  };

  const submitForm: FormikConfig<SigninFormData>['onSubmit'] = (values, formikHelpers) => {
    console.log(values);
    formikHelpers.setSubmitting(true);
    setTimeout(() => {
      formikHelpers.setSubmitting(false);
    }, 2000);
  };

  return (
    <Container aria-labelledby="page-title">
      <H1 id="page-title" color="textPrimary" marginBottom="1rem">
        Sign in to your account
      </H1>
      <P2 color="textSecondary" marginBottom="1.5rem">
        You dont have an account?
        <Link href="./login" marginLeft="1rem">
          Sign up
        </Link>
      </P2>
      {alerts && alerts.length && (
        <Alert severity="error" sx={{ marginBottom: 2 }}>
          {alerts}
        </Alert>
      )}
      <Formik<SigninFormData> initialValues={intialValues} onSubmit={submitForm} validate={validateForm}>
        {({ values, handleSubmit, handleChange, errors, touched, isSubmitting }: FormikProps<SigninFormData>) => {
          const errs = errors as ReturnType<typeof validateForm>;
          return (
            <Form onSubmit={handleSubmit} autoComplete="off">
              <Grid container gap="1rem">
                <TextField
                  type="email"
                  name="email"
                  size="small"
                  value={values.email}
                  onChange={handleChange}
                  label="Email"
                  autoComplete="email"
                  fullWidth
                  disabled={isSubmitting}
                  error={errs.email?.length && touched.email ? true : false}
                  helperText={
                    errs.email?.length &&
                    touched.email && (
                      <>
                        {errs.email.map((err, i) => (
                          <div key={i}>{err}</div>
                        ))}
                      </>
                    )
                  }
                />
                <TextField
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  size="small"
                  value={values.password}
                  onChange={handleChange}
                  label="Password"
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={showPassword ? 'Hide the password' : 'display the password'}
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            onMouseUp={handleMouseUpPassword}
                          >
                            {showPassword ? <SvgIcon_VisibilityOff color="disabled" /> : <SvgIcon_VisibilityOn color="disabled" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  fullWidth
                  disabled={isSubmitting}
                  error={errors.password?.length && touched.password ? true : false}
                  helperText={
                    errs.password?.length &&
                    touched.password && (
                      <>
                        {errs.password.map((err, i) => (
                          <div key={i}>{err}</div>
                        ))}
                      </>
                    )
                  }
                />
                <FormControlLabel disabled={isSubmitting} control={<Checkbox name="rememberMe" value={values.rememberMe} onChange={handleChange} />} label={<P2>Remember Me</P2>} />
                <Button type="submit" disabled={isSubmitting} fullWidth>
                  Create account
                </Button>
                <HorizontalDivider color="textSecondary" text="Or login with" />

                <Grid container size={12} gap={1}>
                  <Grid size={6} flex={1}>
                    <Button variant="outlined" disabled={isSubmitting} fullWidth sx={{ display: 'flex', gap: 1 }}>
                      <SvgIcon_Google_colored />
                      <P2 color="textPrimary">Google</P2>
                    </Button>
                  </Grid>
                  <Grid size={6} flex={1}>
                    <Button variant="outlined" disabled={isSubmitting} fullWidth sx={{ display: 'flex', gap: 1 }}>
                      <SvgIcon_LinkedIn_colored />
                      <P2 color="textPrimary">LinkedIn</P2>
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            </Form>
          );
        }}
      </Formik>
    </Container>
  );
};

export default SigninForm;
