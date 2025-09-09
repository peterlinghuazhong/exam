import React from "react";

function CoursesGrid(props) {
  const { courses } = props;
  return (
    <div className="Courses-grid">
      {courses.length > 0 ? (
        courses.map((Courses) => (
          <div className="courses-card">
            <h1> Course category</h1>
            <h2>Course title</h2>
            <h3>Course difficulty</h3>
            <h4>Course price</h4>
          </div>
        ))
      ) : (
        <h1>no Courses found</h1>
      )}
    </div>
  );
}

export default CoursesGrid;
