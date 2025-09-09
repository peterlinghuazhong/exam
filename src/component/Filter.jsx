import React from "react";

function Filter(props) {
  const {
    searchkeyword,
    category,
    difficulty,
    price,
    onCoursesChange,
    onCategory,
    onDiffcult,
    onPrices,
  } = props;
  return (
    <div className="filters">
      <input
        className="form-control"
        placeholder="Search by title"
        value={searchkeyword}
        onChange={onCoursesChange}
      ></input>

      <select className="form-control" value={category} onChange={onCategory}>
        <option value="">All Types</option>
        {category.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select className="form-control" value={difficulty} onChange={onDiffcult}>
        <option value="">All Types</option>
        {difficulty.map((difficulty) => (
          <option key={difficulty} value={difficulty}>
            {difficulty}
          </option>
        ))}
      </select>

      <select className="form-control" value={price} onChange={onPrices}>
        <option value="">All Types</option>
        {price.map((price) => (
          <option key={price} value={price}>
            {price}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filter;
