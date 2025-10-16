export default function FilterBar({ statusFilter, onChangeStatus }) {
  return (
    <section className="card row gap">
      <div className="field">
        <label htmlFor="status">Filter</label>
        <select
          id="status"
          value={statusFilter}
          onChange={(e) => onChangeStatus(e.target.value)}
        >
          <option value="all">all</option>
          <option value="watched">watched</option>
          <option value="unwatched">unwatched</option>
        </select>
      </div>
    </section>
  );
}
