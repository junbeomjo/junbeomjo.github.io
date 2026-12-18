(() => {
  const labels = {
    ko: {
      subjects: {
        application: "[CReCS 연구실 지원 문의] 희망 과정 · 이름",
        research: "[CReCS] 공동연구 및 학술교류 문의",
        collaboration: "[CReCS] 연안 침수 공동연구 문의",
      },
      example: "제목 예시 · [CReCS 연구실 지원 문의] 석사과정 · 이름",
      copy: "주소 복사",
      copied: "복사 완료",
      manual: "선택한 이메일 주소를 직접 복사해 주세요.",
    },
    en: {
      subjects: {
        application: "[CReCS] Research inquiry — Program · Name",
        research: "[CReCS] Research collaboration",
        collaboration: "[CReCS] Collaboration on coastal flooding",
      },
      example: "Subject example · [CReCS] Research inquiry — Master’s · Name",
      copy: "Copy email",
      copied: "Copied",
      manual: "Please copy the selected email address manually.",
    },
  };

  // Reuse the building link and its bilingual label in the advising panel.
  const map = document.querySelector("#contact-details .map-link");
  if (map) document.querySelector("[data-advising-map]")?.append(map.cloneNode(true));

  const strings = () => labels[document.documentElement.lang] || labels.en;
  const button = document.querySelector("[data-copy-email]");
  const address = document.querySelector(".inquiry-email a");
  const status = document.querySelector(".inquiry-email [role=status]");
  const example = document.querySelector(".inquiry-subject");
  let resetTimer;

  function resetCopy() {
    clearTimeout(resetTimer);
    button.textContent = strings().copy;
    status.textContent = "";
    status.classList.add("sr-only");
  }

  function localize() {
    const text = strings();
    document.querySelectorAll("a[data-inquiry]").forEach((link) => {
      const subject = text.subjects[link.dataset.inquiry];
      if (subject) link.search = "?subject=" + encodeURIComponent(subject);
    });
    if (example) example.textContent = text.example;
    if (button) resetCopy();
  }

  if (button && address) {
    button.hidden = false;
    button.addEventListener("click", async () => {
      resetCopy();
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
      } catch {
        // Keep webmail usable if the browser blocks clipboard access.
        window.getSelection()?.selectAllChildren(address);
        status.classList.remove("sr-only");
        status.textContent = strings().manual;
        return;
      }
      status.textContent = button.textContent = strings().copied;
      button.dispatchEvent(new Event("crecs:emailcopied", { bubbles: true }));
      resetTimer = setTimeout(resetCopy, 2200);
    });
  }

  document.addEventListener("crecs:languagechange", localize);
  if (!document.documentElement.hasAttribute("data-language-pending")) localize();
})();
