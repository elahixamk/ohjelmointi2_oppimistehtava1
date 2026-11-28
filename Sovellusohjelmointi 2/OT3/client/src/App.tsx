import { ThemeProvider, CssBaseline, Container, Box, Typography } from '@mui/material';
import { vsCodeTheme } from './theme';
import Henkilosto from './components/Henkilosto.tsx';



function App() {
  return (
    <ThemeProvider theme={vsCodeTheme}>
      <CssBaseline />
      <Container maxWidth="md">
        <Box sx={{ my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#ffffff', fontWeight: 600 }}>
            Henkilöstöhakemisto
          </Typography>
          <Henkilosto />
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;