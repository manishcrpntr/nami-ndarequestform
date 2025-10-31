import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '../theme';
import NDARequest from '../components/NDARequest';

export default function Home() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NDARequest opportunityName="Opportunity" />
    </ThemeProvider>
  );
}
