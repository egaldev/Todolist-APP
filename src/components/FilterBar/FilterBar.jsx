import "./FilterBar.css";

const FilterBar = ({
  filter,
  onFilterChange,
  activeCount,
  hasCompleted,
  onClearCompleted,
}) => {
  return (
    <>
      <div className="filter-bar">
        <span className="filter-count">{activeCount} tugas tersisa</span>

        <div className="filter-buttons" role="group" aria-label="Filter tugas">
          <button
            type="button"
            className={`filter-btn ${filter === "all" ? "is-active" : ""}`}
            onClick={() => onFilterChange("all")}
          >
            All
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === "active" ? "is-active" : ""}`}
            onClick={() => onFilterChange("active")}
          >
            Active
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === "completed" ? "is-active" : ""}`}
            onClick={() => onFilterChange("completed")}
          >
            Completed
          </button>
        </div>

        {hasCompleted && (
          <button
            type="button"
            className="clear-completed-btn"
            onClick={onClearCompleted}
          >
            Clear Completed
          </button>
        )}
      </div>
    </>
  );
};

export default FilterBar;
