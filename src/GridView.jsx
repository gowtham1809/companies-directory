import { Grid, Box, Typography, CircularProgress, Button } from "@mui/material";
import CompanyCard from "./CompanyCard";
import { AppData } from "./CompanyList";
import { useContext } from "react";
import { useState, useEffect } from "react";

const GridView = () => {
  const { gridData, total, loading } = useContext(AppData);

  const [companies, setCompanies] = useState(gridData?.slice(0, 8));

  const hasMore = total > companies?.length;
  const [fetchMoreLoading, setFetchMoreLoading] = useState(false);

  const fetchMore = () => {
    setFetchMoreLoading(true);
    const nextCompanies = gridData.slice(
      companies?.length,
      companies?.length + 8
    );

    setTimeout(() => {
      setCompanies((prev) => [...prev, ...nextCompanies]);
      setFetchMoreLoading(false);
    }, 500);
  };
  useEffect(() => {
    setCompanies(gridData?.slice(0, 8));
  }, [gridData]);

  return loading || fetchMoreLoading ? (
    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
      <CircularProgress />
    </Box>
  ) : (
    <div style={{ margin: "0 auto" }}>
      <Grid container spacing={2} sx={{ justifyContent: "space-evenly" }}>
        {companies?.length > 0 ? (
          companies.map((c) => {
            return (
              <Grid item xs={12} sm={6} md={4} lg={3} key={c.id}>
                <CompanyCard company={c} />
              </Grid>
            );
          })
        ) : (
          <Box sx={{ width: "100%", textAlign: "center", py: 4 }}>
            <Typography>No companies match the current filters.</Typography>
          </Box>
        )}
      </Grid>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 2,
          mb: 2,
        }}
      >
        <Button onClick={fetchMore} disabled={!hasMore} variant="contained">
          Load More
        </Button>
      </Box>
    </div>
  );
};

export default GridView;
