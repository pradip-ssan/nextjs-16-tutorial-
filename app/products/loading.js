// app/blog/loading.js
export default function Loading() {
  return (
    <div>
      <h2>Loading posts...</h2>

      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <div style={{ width: "200px", height: "20px", background: "#ccc" }} />
        </div>
      ))}
    </div>
  );
}
