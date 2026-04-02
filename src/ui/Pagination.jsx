import PropTypes from "prop-types";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const Pagination = ({ count, pageSize, url, pageParam = "page" }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPage = !searchParams.get(pageParam)
    ? 1
    : Number(searchParams.get(pageParam));
  const pageCount = Math.ceil(count / pageSize);

  const handlePageChange = (_, page) => {
    const baseUrl = url || location.pathname;
    const newUrl = `${baseUrl}?${pageParam}=${page}`;
    navigate(newUrl);
  };

  if (pageCount <= 1) return null;

  const renderPageNumbers = () => {
    const pages = [];

    if (pageCount <= 4) {
      for (let i = 1; i <= pageCount; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 2) {
        pages.push(1, 2, "...", pageCount);
      } else if (currentPage >= pageCount - 1) {
        pages.push(1, "...", pageCount - 1, pageCount);
      } else {
        pages.push(1, "...", currentPage, "...", pageCount);
      }
    }

    return pages.map((page, index) => {
      if (page === "...") {
        return (
          <span
            key={`ellipsis-${index}`}
            className="w-3 text-center text-lg text-muted-foreground"
          >
            ...
          </span>
        );
      }

      return (
        <div
          key={page}
          className={`flex h-10 items-center justify-center whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-foreground ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 sm:px-4 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ${
            page === currentPage ? "border border-input" : ""
          }`}
          onClick={() => handlePageChange(null, page)}
        >
          {page}
        </div>
      );
    });
  };

  return (
    <div className="flex flex-row gap-2">
      <button
        className={`${
          currentPage === 1
            ? "pointer-events-none bg-background opacity-50 hover:bg-accent hover:text-accent-foreground"
            : "cursor-pointer hover:bg-accent hover:text-accent-foreground"
        } h-10 whitespace-nowrap rounded-md px-1.5 py-2 text-sm font-medium text-foreground ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 sm:px-3 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`}
        disabled={currentPage === 1}
        onClick={() => handlePageChange(null, currentPage - 1)}
      >
        <div className="flex items-center gap-1">
          <LuChevronLeft className="h-4 w-4" />
          <span>Previous</span>
        </div>
      </button>

      <div className="flex items-center gap-2">{renderPageNumbers()}</div>

      <button
        className={`${
          currentPage === pageCount
            ? "pointer-events-none bg-background opacity-50 hover:bg-accent hover:text-accent-foreground"
            : "cursor-pointer hover:bg-accent hover:text-accent-foreground"
        } h-10 whitespace-nowrap rounded-md px-1.5 py-2 text-sm font-medium text-foreground ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 sm:px-3 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`}
        disabled={currentPage === pageCount}
        onClick={() => handlePageChange(null, currentPage + 1)}
      >
        <div className="flex items-center gap-1">
          <span>Next</span>
          <LuChevronRight className="h-4 w-4" />
        </div>
      </button>
    </div>
  );
};

Pagination.propTypes = {
  count: PropTypes.number.isRequired,
  pageSize: PropTypes.number.isRequired,
  url: PropTypes.string,
  pageParam: PropTypes.string,
};

export default Pagination;
