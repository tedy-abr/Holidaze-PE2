import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import VenueCard from "../components/venue/VenueCard";
import { venuesApi } from "../api/api";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [meta, setMeta] = useState(null);
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchVenues = async (pageVal, searchVal) => {
    try {
      setLoading(true);
      setError("");
      const result = await venuesApi.getAll(pageVal, 28, searchVal);
      setVenues(result.data || []);
      setMeta(result.meta || null);
    } catch (err) {
      setError(err.message || "Failed to fetch venues from the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVenues(currentPage, activeSearch);
  }, [currentPage, activeSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    setActiveSearch(searchQuery);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
    setActiveSearch("");
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center bg-gradient-to-r from-brand to-rose-500 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-sans text-white mb-6 drop-shadow-lg tracking-tight">
            Find your next perfect getaway
          </h1>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow">
            Discover extraordinary homes, cabins, and apartments with Holidaze.
          </p>

          {/* Search Bar Container */}
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white p-2 rounded-full shadow-xl flex items-center max-w-3xl mx-auto transition-shadow hover:shadow-2xl"
          >
            <div className="flex-1 flex items-center px-4 sm:px-6 py-2 sm:py-3 min-w-0">
              <Search className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 mr-3 sm:mr-4 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search by destination or venue name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none focus:outline-none text-base sm:text-lg text-slate-700 w-full placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors mr-2 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="bg-brand hover:bg-brand-hover text-white px-5 sm:px-8 py-2.5 sm:py-4 rounded-full transition-colors shadow-md font-semibold text-sm sm:text-base cursor-pointer flex-shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Venues Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold font-sans text-slate-900 mb-2 tracking-tight">
              Explore Venues
            </h2>
            <p className="text-slate-500 text-lg">
              {activeSearch
                ? `Showing search results for "${activeSearch}"`
                : "Find the perfect place for your next adventure."}
            </p>
          </div>
        </div>

        {error && (
          <div className="text-center py-20 bg-red-50 rounded-3xl border border-red-100 max-w-xl mx-auto">
            <h3 className="text-2xl font-semibold text-red-700 mb-2">
              Network Error
            </h3>
            <p className="text-red-500 mb-6">{error}</p>
            <button
              onClick={() => fetchVenues(currentPage, activeSearch)}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-colors cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        )}

        {!error && loading && (
          /* Grid Skeleton Loaders */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-in fade-in duration-300">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="animate-pulse flex flex-col space-y-4"
              >
                <div className="aspect-[4/3] bg-slate-200 rounded-2xl"></div>
                <div className="h-5 bg-slate-200 rounded-lg w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded-lg w-1/2"></div>
                <div className="h-5 bg-slate-200 rounded-lg w-1/3 mt-2"></div>
              </div>
            ))}
          </div>
        )}

        {!error &&
          !loading &&
          (venues.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {venues.map((venue) => (
                  <VenueCard key={venue.id} venue={venue} />
                ))}
              </div>

              {/* Pagination Controls */}
              {meta && meta.pageCount > 1 && (
                <div className="flex justify-center items-center gap-4 mt-16 border-t border-slate-100 pt-8">
                  <button
                    onClick={() => {
                      setCurrentPage((prev) => Math.max(prev - 1, 1));
                      window.scrollTo({ top: 500, behavior: "smooth" });
                    }}
                    disabled={meta.isFirstPage}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:border-brand hover:text-brand font-semibold text-sm transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer bg-white shadow-sm flex items-center gap-1.5"
                  >
                    Previous
                  </button>

                  <div className="flex items-center gap-1">
                    <span className="text-sm font-semibold text-slate-500">
                      Page{" "}
                      <span className="text-slate-800 font-bold">
                        {meta.currentPage}
                      </span>{" "}
                      of{" "}
                      <span className="text-slate-800 font-bold">
                        {meta.pageCount}
                      </span>
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setCurrentPage((prev) =>
                        Math.min(prev + 1, meta.pageCount),
                      );
                      window.scrollTo({ top: 500, behavior: "smooth" });
                    }}
                    disabled={meta.isLastPage}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:border-brand hover:text-brand font-semibold text-sm transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer bg-white shadow-sm flex items-center gap-1.5"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100 max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold text-slate-700 mb-2">
                No venues found
              </h3>
              <p className="text-slate-500 mb-6">
                We couldn't find any venues matching "{activeSearch}". Try
                another search term or reset explorer.
              </p>
              <button
                onClick={handleClearSearch}
                className="bg-brand hover:bg-brand-hover text-white px-6 py-3 rounded-xl transition-colors font-semibold text-sm cursor-pointer shadow-md shadow-brand/10"
              >
                Clear Search
              </button>
            </div>
          ))}
      </section>
    </div>
  );
}
