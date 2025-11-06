import { apiInitializer } from "discourse/lib/api";

export default apiInitializer("0.8", (api) => {
  api.onPageChange(() => {
    setTimeout(() => {
      // Look for any iframe that contains 'on24.com' in the src
      // This will match various ON24 URL patterns
      const iframe = document.querySelector("iframe[src*='on24.com']");
      if (!iframe) return;

      // Log the iframe src for debugging
      console.log("ON24 iframe detected:", iframe.src);

      iframe.style.height = "660px";
      iframe.style.marginTop = "-10px";
      iframe.style.width = "100%";
      iframe.style.border = "none";
      iframe.style.display = "block";

      if (!iframe.parentElement.classList.contains("on24-wrapper")) {
        const wrapper = document.createElement("div");
        wrapper.className = "on24-wrapper";
        wrapper.style.width = "100%";
        wrapper.style.maxWidth = "540px";
        wrapper.style.height = "500px";
        wrapper.style.overflow = "hidden";
        wrapper.style.margin = "0 auto";
        wrapper.style.borderRadius = "16px";
        wrapper.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
        wrapper.style.position = "relative";
        iframe.parentNode.insertBefore(wrapper, iframe);
        wrapper.appendChild(iframe);
      }
    }, 500);
  });
});
