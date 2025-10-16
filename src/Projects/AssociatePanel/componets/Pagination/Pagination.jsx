// export const Pagination = ({
//   totalItems,
//   itemsPerPage,
//   currentPage,
//   onPageChange,
// }) => {
//   const totalPages = Math.ceil(totalItems / itemsPerPage);
//   const maxVisiblePages = 10;

//   if (totalPages <= 1) return null;

//   const getVisiblePages = () => {
//     const pages = [];

//     if (totalPages <= maxVisiblePages) {
//       for (let i = 1; i <= totalPages; i++) pages.push(i);
//     } else {
//       const half = Math.floor(maxVisiblePages / 2);
//       let start = Math.max(1, currentPage - half);
//       let end = Math.min(totalPages, currentPage + half);

//       if (start <= 3) {
//         start = 1;
//         end = maxVisiblePages - 2;
//       } else if (end >= totalPages - 2) {
//         start = totalPages - (maxVisiblePages - 3);
//         end = totalPages;
//       }

//       if (start > 1) pages.push(1, "...");
//       for (let i = start; i <= end; i++) pages.push(i);
//       if (end < totalPages) pages.push("...", totalPages);
//     }

//     return pages;
//   };

//   return (
//     <nav className="d-flex justify-content-center flex-wrap ">
//       <ul className="pagination ">
//         <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
//           <button
//             className="page-link"
//             onClick={() => onPageChange(currentPage - 1)}
//           >
//             Previous
//           </button>
//         </li>
//         {getVisiblePages().map((page, index) => (
//           <li
//             key={index}
//             className={`page-item ${page === currentPage ? "active" : ""} ${
//               page === "..." ? "disabled" : ""
//             }`}
//           >
//             <button
//               className="page-link"
//               onClick={() => typeof page === "number" && onPageChange(page)}
//               disabled={page === "..."}
//             >
//               {page}
//             </button>
//           </li>
//         ))}
//         <li
//           className={`page-item ${
//             currentPage === totalPages ? "disabled" : ""
//           }`}
//         >
//           <button
//             className="page-link"
//             onClick={() => onPageChange(currentPage + 1)}
//           >
//             Next
//           </button>
//         </li>
//       </ul>
//     </nav>
//   );
// };

export const Pagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const maxVisiblePages = 10;

  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const pages = [];

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      const half = Math.floor(maxVisiblePages / 2);
      let start = Math.max(1, currentPage - half);
      let end = Math.min(totalPages, currentPage + half);

      if (start <= 3) {
        start = 1;
        end = maxVisiblePages - 2;
      } else if (end >= totalPages - 2) {
        start = totalPages - (maxVisiblePages - 3);
        end = totalPages;
      }

      if (start > 1) pages.push(1, "...");
      for (let i = start; i <= end; i++) pages.push(i);
      if (end < totalPages) pages.push("...", totalPages);
    }

    return pages;
  };

  return (
    <nav className="d-flex justify-content-center flex-wrap ">
      <ul className="pagination ">
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(currentPage - 1)}
          >
            Previous
          </button>
        </li>
        {getVisiblePages().map((page, index) => (
          <li
            key={index}
            className={`page-item ${page === currentPage ? "active" : ""} ${page === "..." ? "disabled" : ""
              }`}
          >
            <button
              className="page-link headingColor"
              style={{ border: "1px solid var(--text-color)" }}
              onClick={() => typeof page === "number" && onPageChange(page)}
              disabled={page === "..."}
            >
              {page}
            </button>
          </li>
        ))}
        <li
          className={`page-item ${currentPage === totalPages ? "disabled" : ""
            }`}
        >
          <button
            className="page-link headingColor"
            style={{ border: "1px solid var(--text-color)" }}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
};
