import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
} from "@mui/material";

const CompanyCard = ({ company }) => {
  return (
    <Card
      sx={{
        height: "100%",
        width: { xs: "320px", sm: "360px", md: "320px", lg: "260px" },
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 2,
        boxShadow: 2,
        transition: "all 0.3s ease",
        "&:hover": {
          backgroundColor: "action.hover",
          transform: "translateY(-4px)",
          boxShadow: 4,
        },
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ wordWrap: "break-word" }}>
          {company.name}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ wordWrap: "break-word" }}
        >
          <strong>Industry:</strong> {company.industry}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ wordWrap: "break-word" }}
        >
          <strong>Location:</strong> {company.location}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ wordWrap: "break-word" }}
        >
          <strong>Employees:</strong> {company.employees}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ wordWrap: "break-word" }}
        >
          <strong>Founded:</strong> {company.founded}
        </Typography>
      </CardContent>

      <CardActions>
        <Box sx={{ flexGrow: 1 }} />
        <Button
          size="small"
          href={company.website}
          target="_blank"
          rel="noreferrer"
        >
          Visit
        </Button>
      </CardActions>
    </Card>
  );
}

export default CompanyCard;