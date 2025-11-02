document.addEventListener("DOMContentLoaded", () => {
  const profileBtn = document.getElementById("profile-btn");
  const profileInfo = document.getElementById("profile-info");

  if (!profileBtn || !profileInfo) {
    console.error("❌ profile-btn or profile-info not found!");
    return;
  }

  // Show/hide profile info
  profileBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    profileInfo.classList.toggle("hidden");
  });

  // Hide profile info when clicking outside
  document.addEventListener("click", (e) => {
    if (!profileInfo.contains(e.target) && !profileBtn.contains(e.target)) {
      profileInfo.classList.add("hidden");
    }
  });
});
