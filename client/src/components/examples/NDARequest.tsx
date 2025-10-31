import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '../../theme';
import NDARequest from '../NDARequest';

export default function NDARequestExample() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NDARequest opportunityName="Opportunity" />
    </ThemeProvider>
  );
}
