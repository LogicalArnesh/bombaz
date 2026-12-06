const $ = id => document.getElementById(id);
let jobs = [], cursor = 0, timer = null, clock = null, startedAt = 0, elapsed = 0;
let running = false, paused = false, total = 0, runToken = 0;

const stamp = () => new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",second:"2-digit"});
function log(title, detail = "Local simulation only") {
  const box = $("logs"), empty = box.querySelector(".empty");
  if (empty) empty.remove();
  const row = document.createElement("div");
  row.className = "log";
  const mark = document.createElement("div"); mark.className = "log-mark"; mark.textContent = "✓";
  const body = document.createElement("div"), heading = document.createElement("b"), meta = document.createElement("small");
  heading.textContent = title; meta.textContent = stamp() + " · " + detail;
  body.append(heading, meta); row.append(mark, body); box.prepend(row);
}
function render() {
  $("total").textContent = total;
  $("queue").textContent = Math.max(0, jobs.length - cursor);
  $("progress").style.width = (jobs.length ? cursor / jobs.length * 100 : 0) + "%";
  $("progressLabel").textContent = (jobs.length ? Math.round(cursor / jobs.length * 100) : 0) + "%";
  $("statusText").textContent = running ? (paused ? "Paused" : "Running") : "Idle";
  $("statusSub").textContent = running ? (paused ? "Simulation paused" : "Browser-only demo") : "Ready to simulate";
  $("statusDot").style.background = running && !paused ? "#8b7cff" : "#53d6c5";
  $("statePill").textContent = "● " + (running ? (paused ? "PAUSED" : "RUNNING") : "IDLE");
  $("startBtn").disabled = running && !paused;
  $("pauseBtn").disabled = !running;
  $("pauseBtn").textContent = paused ? "▶ Resume" : "Ⅱ Pause";
  $("stopBtn").disabled = !running;
}
function setClock() {
  const seconds = Math.floor(elapsed + (running && !paused ? (Date.now() - startedAt) / 1000 : 0));
  $("duration").textContent = String(Math.floor(seconds / 60)).padStart(2,"0") + ":" + String(seconds % 60).padStart(2,"0");
}
function clearRunner() { if (timer !== null) clearInterval(timer); timer = null; }
function finish(token) {
  if (token !== runToken) return;
  clearRunner(); running = false; paused = false; render(); setClock();
  log("Simulation completed", cursor + " demo jobs processed");
  if ($("notifications").checked && "Notification" in window && Notification.permission === "granted") new Notification("Bombaz simulation complete");
}
function tick(token) {
  if (token !== runToken || !running || paused) return;
  if (cursor >= jobs.length) return finish(token);
  const label = jobs[cursor++];
  total++;
  log("Completed: " + label, "Simulated locally · no request sent");
  render();
  if (cursor >= jobs.length) finish(token);
}
function startOrResume() {
  if (running && paused) {
    paused = false; startedAt = Date.now();
    const token = runToken; timer = setInterval(() => tick(token), Number($("interval").value));
    render(); return;
  }
  if (running) return;
  jobs = $("demoInput").value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  cursor = 0; elapsed = 0;
  if (!jobs.length) { log("Queue is empty", "Add demo labels before starting"); return; }
  running = true; paused = false; startedAt = Date.now(); runToken++;
  const token = runToken;
  log("Simulation started", jobs.length + " local demo jobs queued");
  timer = setInterval(() => tick(token), Number($("interval").value));
  render(); setClock();
}
function pauseResume() {
  if (!running) return;
  if (!paused) {
    elapsed += (Date.now() - startedAt) / 1000;
    clearRunner(); paused = true; log("Simulation paused", "No jobs are processing");
  } else {
    paused = false; startedAt = Date.now();
    const token = runToken; timer = setInterval(() => tick(token), Number($("interval").value));
    log("Simulation resumed", "Local queue continued");
  }
  render(); setClock();
}
function stopAll() {
  if (!running) return;
  runToken++; clearRunner(); running = false; paused = false;
  const remaining = Math.max(0, jobs.length - cursor);
  jobs = jobs.slice(0, cursor);
  log("STOP ALL — simulation cancelled", remaining + " queued jobs discarded");
  render(); setClock();
}
$("startBtn").addEventListener("click", startOrResume);
$("pauseBtn").addEventListener("click", pauseResume);
$("stopBtn").addEventListener("click", stopAll);
$("fileInput").addEventListener("change", async event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  $("demoInput").value = await file.text();
  $("fileName").textContent = file.name;
  log("Demo list imported", file.name + " · read locally in this browser");
});
$("clearBtn").addEventListener("click", () => {
  $("logs").innerHTML = '<div class="empty"><div>◷</div><b>No activity yet</b><span>Start a simulation to see local events.</span></div>';
});
$("notifications").addEventListener("change", async event => {
  if (event.target.checked && "Notification" in window && Notification.permission === "default") {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") log("Notifications not enabled", "Browser permission was not granted");
  }
});
clock = setInterval(setClock, 500);
render(); setClock(); log("Dashboard ready", "Offline simulation mode enabled");