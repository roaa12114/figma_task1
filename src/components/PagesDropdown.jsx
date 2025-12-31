import React, { useState } from "react";
import "./PagesDropdown.css";

function PagesDropdown() {
  const pagesList = ["Page 1", "Page 2", "Page 3", "Page 4", "Page 5",
  "Page 6"];

  const [checkedPages, setCheckedPages] = useState([]);
  const allChecked = checkedPages.length === pagesList.length;

  const toggleAllPages = () => {
    if (allChecked) {
      setCheckedPages([]);
    } else {
      setCheckedPages(pagesList);
    }
  };

  const togglePage = (page) => {
    if (checkedPages.includes(page)) {
      setCheckedPages(checkedPages.filter((p) => p !== page));
    } else {
      setCheckedPages([...checkedPages, page]);
    }
  };

  return (
    <div className="frame">
      <div className="dropDown">
        <div className="page-item all">
          <span>All pages</span>
          <input
            type="checkbox"
            className="checkbox"
            checked={allChecked}
            onChange={toggleAllPages}
          />
        </div>

        <div className="divider" />

        {/* Pages */}
        <div className="pages-scroll">
    {pagesList.map((page) => (
      <div className="page-item" key={page}>
        <span>{page}</span>
        <input
          type="checkbox"
          className="checkbox"
          checked={checkedPages.includes(page)}
          onChange={() => togglePage(page)}
        />
      </div>
    ))}
  </div>


        <div className="divider" />
        <button className="done-btn">Done</button>
      </div>
    </div>
  );
}

export default PagesDropdown;
