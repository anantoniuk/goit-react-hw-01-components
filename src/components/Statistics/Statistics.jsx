// import "./Statistics.css";
import { getRandomColor } from "../../heplers/randomColor";
const boxStyle = { padding: "20px 0" };
const titleStyle = {
  textTransform: "uppercase",
  fontWeight: 500,
  marginBottom: "20px",
};
const listStyle = {
  display: "flex",
  alignItems: "center",
};
const itemStyle = {
  flexBasis: "20%",
  display: "flex",
  gap: 5,
  justifyContent: "center",
  flexDirection: "column",
  alignItems: "center",
  maxHeight: 100,
  padding: 30,
};
const textStyle = {
  color: "white",
  fontWeight: 300,
};

export const Statistics = ({ title, stats }) => {
  return (
    <section style={boxStyle} className="statistics">
      {title && (
        <h2 style={titleStyle} className="title">
          {title}
        </h2>
      )}

      <ul style={listStyle} className="stat-list">
        {stats.map(({ id, label, percentage }) => (
          <li
            style={{ ...itemStyle, backgroundColor: getRandomColor() }}
            className="item"
            key={id}
          >
            <span style={textStyle} className="label">
              {label}
            </span>
            <span style={textStyle} className="percentage">
              {percentage}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
