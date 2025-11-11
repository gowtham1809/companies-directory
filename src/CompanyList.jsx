import { createContext } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import useCompanies from "./useCompanies";
import Filters from "./Filters";
import TableView from "./TableView";
import GridView from "./GridView";
import { toast } from "react-toastify";

export const AppData = createContext();

const CompanyList = () => {
  const {
    loading,
    error,
    view,
    companies,
    gridData,
    total,
    page,
    pageCount,
    pageSize,
    setPage,
    setPageSize,
    search,
    setSearch,
    locations,
    location,
    setLocation,
    industries,
    industry,
    setIndustry,
    sortBy,
    setSortBy,
    sortDir,
    setSortDir,
    setView,
  } = useCompanies();

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );

  if (error) return <Typography color="error">Error: {error}</Typography>;

  return (
    <>
      <Filters
        search={search}
        setSearch={setSearch}
        locations={locations}
        location={location}
        setLocation={setLocation}
        industries={industries}
        industry={industry}
        setIndustry={setIndustry}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortDir={sortDir}
        setSortDir={setSortDir}
        setView={setView}
      />

      {/* Views */}
      <AppData.Provider
        value={{
          companies,
          gridData,
          page,
          total,
          pageCount,
          pageSize,
          loading,
          setPage,
          setPageSize,
        }}
      >
        {view === "table" ? <TableView /> : <GridView />}
      </AppData.Provider>
    </>
  );
};

export default CompanyList;
