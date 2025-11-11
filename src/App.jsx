import { ErrorBoundary } from "react-error-boundary";
import { Container, Typography, Paper } from "@mui/material";
import CompanyList from "./CompanyList";

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <Box sx={{ textAlign: "center", mt: 8 }}>
      <Typography variant="h5" color="error">
        Something went wrong:
      </Typography>
      <Typography>{error.message}</Typography>
      <Button onClick={resetErrorBoundary}>Try again</Button>
    </Box>
  );
}

const App = () => {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => window.location.reload()}
    >
      <Container maxWidth="lg" sx={{ margin: "auto", py: 2 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5" gutterBottom>
            Companies Directory
          </Typography>
          <CompanyList />
        </Paper>
      </Container>
    </ErrorBoundary>
  );
};

export default App;
