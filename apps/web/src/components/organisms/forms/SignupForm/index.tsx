import styled from '@emotion/styled';
import H1 from '../../../atoms/typography/h1';
import { Box, Grid } from '@mui/material';
import P1 from '../../../atoms/typography/p1';
import TextField from '../../../atoms/input/textField';

const Container = styled.section``;

type SignupFormProps = {
  name: string;
  // nothing
};

const SignupForm: React.FC<SignupFormProps> = (_props) => {
  return (
    <Container aria-labelledby="page-title">
      <H1 id="page-title">Create an account</H1>
      <P1>
        Already have an account?
        <a href="./login">Log in</a>
      </P1>
      <Box component="form" autoComplete="on">
        <div aria-live="assertive" role="alert"></div>
        <Grid container>
          <TextField label="First Name" autoComplete="given-name" />
          <TextField label="Last Name" autoComplete="family-name" />
          <TextField type="email" label="Email" autoComplete="email" />
          <TextField type="password" label="Password" placeholder="Enter your password" autoComplete="new-password" />
        </Grid>
      </Box>
    </Container>
  );
};

export default SignupForm;
