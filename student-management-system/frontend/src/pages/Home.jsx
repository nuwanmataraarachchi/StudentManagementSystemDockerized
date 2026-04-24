function Home() {
  const styles = {
    container: { padding: "30px", fontFamily: "Arial" },
    grid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" },
    card: {
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 2px 10px #ddd",
      textAlign: "center"
    },
    title: { fontSize: "24px", marginBottom: "20px" }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📊 Admin Dashboard</h1>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h2>Students</h2>
          <p>Manage student records</p>
        </div>

        <div style={styles.card}>
          <h2>Analytics</h2>
          <p>View system stats</p>
        </div>

        <div style={styles.card}>
          <h2>Settings</h2>
          <p>System configuration</p>
        </div>
      </div>
    </div>
  );
}

export default Home;