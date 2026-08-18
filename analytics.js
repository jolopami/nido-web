(() => {
  const websiteId = document.querySelector('meta[name="mimbra-analytics-id"]')?.content.trim();

  if (!websiteId || websiteId === "UMAMI_WEBSITE_ID") {
    return;
  }

  const tracker = document.createElement("script");
  tracker.defer = true;
  tracker.src = "https://cloud.umami.is/script.js";
  tracker.dataset.websiteId = websiteId;
  tracker.dataset.domains = window.location.hostname;
  tracker.dataset.doNotTrack = "true";
  document.head.appendChild(tracker);

  const track = (name, data) => {
    if (window.umami?.track) {
      window.umami.track(name, data);
    }
  };

  document.querySelectorAll("video[data-analytics-video]").forEach((video) => {
    const videoName = video.dataset.analyticsVideo;
    let started = false;

    video.addEventListener("play", () => {
      if (started) return;
      started = true;
      track("demo-play", { video: videoName });
    });

    video.addEventListener("ended", () => {
      track("demo-complete", { video: videoName });
    });
  });
})();
