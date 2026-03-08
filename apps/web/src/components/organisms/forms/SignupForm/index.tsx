import styled from '@emotion/styled';
import H1 from '../../../atoms/typography/h1';
import Box from '@mui/material/Box';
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

const Container = styled.section`
  padding: 2rem;
  container-type: inline-size;
  container-name: signup;

  @container signup (width <= 25rem) {
    & #lname-grid-container,
    & #fname-grid-container {
      flex-basis: 100%;
    }
  }

  @media (width <= 28rem) {
    padding: 0.5rem;
  }
`;

type SignupFormProps = {
  adasD?: string;
};

const SignupForm: React.FC<SignupFormProps> = (_props) => {
  return (
    <Container aria-labelledby="page-title">
      <H1 id="page-title" color="textPrimary" marginBottom="1rem">
        Create an account
      </H1>
      <P2 color="textSecondary" marginBottom="2rem">
        Already have an account?
        <Link href="./login" marginLeft="1rem">
          Log in
        </Link>
      </P2>
      <Box component="form" autoComplete="off">
        <div aria-live="assertive" role="alert"></div>
        <Grid container gap="1rem">
          <Grid container size={12} gap="1rem">
            <Grid id="fname-grid-container" size={6} flex={1}>
              <TextField label="First Name" autoComplete="given-name" fullWidth />
            </Grid>
            <Grid id="lname-grid-container" size={6} flex={1}>
              <TextField label="Last Name" autoComplete="family-name" fullWidth />
            </Grid>
          </Grid>
          <TextField type="email" label="Email" autoComplete="email" fullWidth />
          <TextField type="password" label="Password" placeholder="Enter your password" autoComplete="new-password" fullWidth />
          <FormControlLabel
            control={<Checkbox />}
            label={
              <P2 color="textSecondary">
                I agree to the <Link href="#">Terms & Conditions</Link>
              </P2>
            }
          />
          <Button fullWidth>Create account</Button>
          <HorizontalDivider color="textSecondary" text="Or register with" />

          <Grid container size={12} gap={1}>
            <Grid size={6} flex={1}>
              <Button variant="outlined" fullWidth sx={{ display: 'flex', gap: 1 }}>
                <SvgIcon_Google_colored />
                <P2 color="textPrimary">Google</P2>
              </Button>
            </Grid>
            <Grid size={6} flex={1}>
              <Button variant="outlined" fullWidth sx={{ display: 'flex', gap: 1 }}>
                <SvgIcon_LinkedIn_colored />
                <P2 color="textPrimary">LinkedIn</P2>
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default SignupForm;
