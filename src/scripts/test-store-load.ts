import autocannon from "autocannon";

const instance = autocannon(
  {
    url: "http://localhost:8000/api/stores/cummerata-inc-zhcm",
    method: "GET",
    connections: 100,
    duration: 20,
    pipelining: 1,
  },
  (err, result) => {
    if (err) {
      console.error("Autocannon failed:", err);
      return;
    }

    console.log("\nLoad test finished");
    console.log("Requests/sec:", result.requests.average);
    console.log("Latency avg:", result.latency.average);
    console.log("Latency p99:", result.latency.p99);
    console.log("Throughput avg:", result.throughput.average);
  }
);

autocannon.track(instance, {
  renderProgressBar: true,
  renderLatencyTable: true,
  renderResultsTable: true,
});