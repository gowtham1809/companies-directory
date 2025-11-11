import { useEffect, useState } from "react";
import axios from "axios";

const useCompanies = () => {
  const [raw, setRaw] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [gridData, setGridData] = useState([]);
  const [total, setTotal] = useState(0);
  const [locations, setLocations] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters and sorting
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  // Pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // View mode (grid/table)

  const savedView = localStorage.getItem("viewMode");

  const [view, setView] = useState(savedView || "table");

  useEffect(() => {
    localStorage.setItem("viewMode", view);
  }, [view]);

  // Fetch data on mount
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios
      .get("/companies.json")
      .then((res) => {
        if (mounted) {
          setTimeout(() => {
            setRaw(res.data);
            const locs = ["All", ...new Set(res.data.map((c) => c.location))];
            const inds = ["All", ...new Set(res.data.map((c) => c.industry))];
            setLocations(locs);
            setIndustries(inds);
            setLoading(false);
          }, 500); // for demo loading effect
        }
      })
      .catch((err) => setError(err.message));

    return () => {
      mounted = false;
    };
  }, []);

  //  Filter logic basically happen in backend
  useEffect(() => {
    if (!raw.length) return;

    let filtered = raw.filter((c) => {
      const matchesSearch =
        search.trim() === "" ||
        c.name.toLowerCase().includes(search.toLowerCase());
      const matchesLocation = location === "All" || c.location === location;
      const matchesIndustry = industry === "All" || c.industry === industry;
      return matchesSearch && matchesLocation && matchesIndustry;
    });

    filtered.sort((a, b) => {
      let aKey = a[sortBy];
      let bKey = b[sortBy];
      if (typeof aKey === "string") {
        aKey = aKey.toLowerCase();
        bKey = bKey.toLowerCase();
      }
      if (aKey < bKey) return sortDir === "asc" ? -1 : 1;
      if (aKey > bKey) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    setTotal(filtered.length);

    const start = (page - 1) * pageSize;
    const paged = filtered.slice(start, start + pageSize);

    setCompanies(paged);
    setGridData(filtered);
  }, [raw, search, location, industry, sortBy, sortDir, page, pageSize]);

  const pageCount = Math.max(1, Math.ceil(total / pageSize));


  return {
    loading,
    error,
    companies,
    total,
    gridData,
    locations,
    industries,
    page,
    setPage,
    pageCount,
    pageSize,
    setPageSize,
    search,
    setSearch,
    location,
    setLocation,
    industry,
    setIndustry,
    sortBy,
    setSortBy,
    sortDir,
    setSortDir,
    view,
    setView,
  };
};

export default useCompanies;